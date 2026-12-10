import { beforeEach, describe, expect, it } from "vitest";
import { AuthError, type Actor } from "@/lib/authz";
import { createOfficeQrToken } from "@/lib/qr-token";
import { correctAttendance } from "@/lib/services/corrections";
import { deactivateEmployee, listPhoneAlerts, resetEmployeePhone } from "@/lib/services/employees";
import { punch as punchService, type PunchDeps, type PunchInput } from "@/lib/services/punch";
import { dayTable, myToday } from "@/lib/services/reports";
import { dateKeyToDb } from "@/lib/time";
import { db, FAR_AWAY, INSIDE, ist, makeUser, office, phone, QR_SECRET, QR_VERSION, resetDb } from "./support/fixtures";

const deps = (now: Date): PunchDeps => ({ db, office, qrSecret: QR_SECRET, qrVersion: QR_VERSION, now });
/** The printed code is fixed; `now` is kept so each call reads as "the code scanned at this time". */
const tokenAt = (_now?: Date) => createOfficeQrToken(QR_SECRET, QR_VERSION);
type In = Omit<PunchInput, "device"> & { device?: unknown };
const input = (action: string, token: string, loc = INSIDE, device?: string): In => ({ action, token, ...loc, device });
/** Punches from the employee's own phone unless the input names another one. */
const punch = (actor: Actor | null, inp: In, d: PunchDeps) =>
  punchService(actor, { ...inp, device: inp.device ?? phone(actor?.username ?? "nobody") }, d);

beforeEach(resetDb);

describe("punching in and out", () => {
  it("records check-in and checkout with server time and the location result, not coordinates", async () => {
    const asha = await makeUser("asha");
    const t1 = ist("2026-12-10", "09:30");
    const t2 = ist("2026-12-10", "18:05");
    expect(await punch(asha, input("check-in", tokenAt(t1)), deps(t1))).toMatchObject({ ok: true, at: t1 });
    expect(await punch(asha, input("check-out", tokenAt(t2)), deps(t2))).toMatchObject({ ok: true, at: t2 });

    const row = await db.attendance.findUniqueOrThrow({
      where: { userId_workDate: { userId: asha.id, workDate: dateKeyToDb("2026-12-10") } },
    });
    expect(row.checkInAt).toEqual(t1);
    expect(row.checkOutAt).toEqual(t2);
    expect(row.checkInMethod).toBe("QR");
    expect(row.checkInAccuracyM).toBe(12);
    expect(row.checkInDistanceM).toBeLessThanOrEqual(25);
    // No column anywhere holds latitude/longitude.
    expect(Object.keys(row).some((k) => /lat|lon|lng|coord/i.test(k))).toBe(false);

    const today = await myToday(db, asha, t2);
    expect(today).toMatchObject({ status: "Completed", hours: "8h 35m", hasCheckIn: true, hasCheckOut: true });
  });

  it("uses the Asia/Kolkata date: 00:30 IST belongs to that IST day", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-11", "00:30"); // still 10 Dec in UTC
    await punch(asha, input("check-in", tokenAt(t)), deps(t));
    const row = await db.attendance.findFirstOrThrow({ where: { userId: asha.id } });
    expect(row.workDate.toISOString().slice(0, 10)).toBe("2026-12-11");
  });
});

describe("office QR codes", () => {
  it("rejects an old printout after the code has been replaced, and records nothing", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    const old = createOfficeQrToken(QR_SECRET, "0");
    expect(await punch(asha, input("check-in", old), deps(t))).toMatchObject({ ok: false, code: "QR_REPLACED" });
    expect(await db.attendance.count()).toBe(0);
  });

  it("rejects a forged code", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    const forged = createOfficeQrToken("not-the-server-secret-0123456789abcdef", QR_VERSION);
    expect(await punch(asha, input("check-in", forged), deps(t))).toMatchObject({ ok: false, code: "QR_INVALID" });
  });
});

describe("geofence on punches", () => {
  it("rejects a check-in from outside the office radius", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    const r = await punch(asha, input("check-in", tokenAt(t), FAR_AWAY), deps(t));
    expect(r).toMatchObject({ ok: false, code: "OUTSIDE_OFFICE" });
    expect(await db.attendance.count()).toBe(0);
  });

  it("rejects an imprecise location and invalid coordinates", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    expect(await punch(asha, input("check-in", tokenAt(t), { ...INSIDE, accuracy: 300 }), deps(t))).toMatchObject({
      ok: false,
      code: "LOCATION_INACCURATE",
    });
    expect(
      await punch(asha, input("check-in", tokenAt(t), { latitude: 999, longitude: 0, accuracy: 5 }), deps(t)),
    ).toMatchObject({ ok: false, code: "LOCATION_INVALID" });
  });

  it("rejects a checkout from outside the office radius and keeps the day open", async () => {
    const asha = await makeUser("asha");
    const t1 = ist("2026-12-10", "09:30");
    const t2 = ist("2026-12-10", "18:00");
    await punch(asha, input("check-in", tokenAt(t1)), deps(t1));
    expect(await punch(asha, input("check-out", tokenAt(t2), FAR_AWAY), deps(t2))).toMatchObject({
      ok: false,
      code: "OUTSIDE_OFFICE",
    });
    expect((await db.attendance.findFirstOrThrow()).checkOutAt).toBeNull();
  });
});

describe("duplicate punches", () => {
  it("a repeated check-in is rejected and never becomes a checkout", async () => {
    const asha = await makeUser("asha");
    const t1 = ist("2026-12-10", "09:30");
    const t2 = new Date(t1.getTime() + 2000);
    await punch(asha, input("check-in", tokenAt(t1)), deps(t1));
    const again = await punch(asha, input("check-in", tokenAt(t1)), deps(t2));
    expect(again).toMatchObject({ ok: false, code: "ALREADY_CHECKED_IN" });
    const row = await db.attendance.findFirstOrThrow();
    expect(row.checkInAt).toEqual(t1);
    expect(row.checkOutAt).toBeNull();
  });

  it("two simultaneous check-ins (double tap) produce exactly one record", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    const token = tokenAt(t);
    const results = await Promise.all([1, 2, 3].map(() => punch(asha, input("check-in", token), deps(t))));
    expect(results.filter((r) => r.ok)).toHaveLength(1);
    expect(await db.attendance.count()).toBe(1);
  });

  it("a repeated checkout is rejected and keeps the first checkout time", async () => {
    const asha = await makeUser("asha");
    const t1 = ist("2026-12-10", "09:30");
    const t2 = ist("2026-12-10", "18:00");
    const t3 = ist("2026-12-10", "18:01");
    await punch(asha, input("check-in", tokenAt(t1)), deps(t1));
    const results = await Promise.all([1, 2].map(() => punch(asha, input("check-out", tokenAt(t2)), deps(t2))));
    expect(results.filter((r) => r.ok)).toHaveLength(1);
    expect(await punch(asha, input("check-out", tokenAt(t3)), deps(t3))).toMatchObject({
      ok: false,
      code: "ALREADY_CHECKED_OUT",
    });
    expect((await db.attendance.findFirstOrThrow()).checkOutAt).toEqual(t2);
  });

  it("checkout without a check-in is rejected", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "18:00");
    expect(await punch(asha, input("check-out", tokenAt(t)), deps(t))).toMatchObject({
      ok: false,
      code: "NOT_CHECKED_IN",
    });
    expect(await db.attendance.count()).toBe(0);
  });

  it("the database itself enforces one row per employee per date", async () => {
    const asha = await makeUser("asha");
    const workDate = dateKeyToDb("2026-12-10");
    await db.attendance.create({ data: { userId: asha.id, workDate } });
    await expect(db.attendance.create({ data: { userId: asha.id, workDate } })).rejects.toThrow();
  });
});

describe("shared office QR", () => {
  it("two different employees can use the same valid code", async () => {
    const asha = await makeUser("asha");
    const ravi = await makeUser("ravi");
    const shown = ist("2026-12-10", "09:30");
    const token = tokenAt(shown);
    const a = await punch(asha, input("check-in", token), deps(new Date(shown.getTime() + 3000)));
    const b = await punch(ravi, input("check-in", token), deps(new Date(shown.getTime() + 9000)));
    expect(a.ok).toBe(true);
    expect(b.ok).toBe(true);
    // ...and at the same moment, too.
    const priya = await makeUser("priya");
    const t = new Date(shown.getTime() + 20_000);
    await punch(priya, input("check-in", token), deps(t));
    const [x, y] = await Promise.all([
      punch(asha, input("check-out", token), deps(t)),
      punch(ravi, input("check-out", token), deps(t)),
    ]);
    expect(x.ok && y.ok).toBe(true);
    expect(await db.attendance.count()).toBe(3);
  });
});

describe("one phone per employee", () => {
  it("links the first phone, then refuses the account on any other phone and alerts the admin", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const ravi = await makeUser("ravi");
    const t1 = ist("2026-12-10", "09:30");
    expect(await punch(asha, input("check-in", tokenAt(t1)), deps(t1))).toMatchObject({ ok: true });
    expect((await db.user.findUniqueOrThrow({ where: { id: asha.id } })).deviceLinkedAt).toEqual(t1);

    // Ravi knows Asha's password and checks her out from his phone: refused.
    const t2 = ist("2026-12-10", "17:00");
    const r = await punch(asha, input("check-out", tokenAt(t2), INSIDE, phone("ravi")), deps(t2));
    expect(r).toMatchObject({ ok: false, code: "PHONE_MISMATCH", status: 403 });
    expect((await db.attendance.findFirstOrThrow()).checkOutAt).toBeNull();

    // Her own phone still works.
    expect(await punch(asha, input("check-out", tokenAt(t2)), deps(t2))).toMatchObject({ ok: true });

    const alerts = await listPhoneAlerts(db, admin, ist("2026-12-01", "00:00"));
    expect(alerts).toMatchObject([{ account: "Asha", kind: "OTHER_PHONE" }]);
    void ravi;
  });

  it("a phone linked to one employee cannot be used to check in another", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const priya = await makeUser("priya");
    const t = ist("2026-12-10", "09:30");
    await punch(priya, input("check-in", tokenAt(t)), deps(t)); // links Priya's phone

    // Priya signs in as Asha (who has no phone linked yet) on her own phone.
    const r = await punch(asha, input("check-in", tokenAt(t), INSIDE, phone("priya")), deps(t));
    expect(r).toMatchObject({ ok: false, code: "PHONE_TAKEN", status: 403 });
    expect(await db.attendance.count()).toBe(1);
    expect((await db.user.findUniqueOrThrow({ where: { id: asha.id } })).deviceHash).toBeNull();
    expect(await listPhoneAlerts(db, admin, ist("2026-12-01", "00:00"))).toMatchObject([
      { account: "Asha", kind: "PHONE_OF_OTHER_EMPLOYEE", phoneOwner: "Priya" },
    ]);
  });

  it("a failed scan (outside the office) does not link the phone", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    await punch(asha, input("check-in", tokenAt(t), FAR_AWAY, phone("someone-at-home")), deps(t));
    expect((await db.user.findUniqueOrThrow({ where: { id: asha.id } })).deviceHash).toBeNull();
    expect(await punch(asha, input("check-in", tokenAt(t)), deps(t))).toMatchObject({ ok: true });
  });

  it("two phones racing to be first: exactly one is linked", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    const results = await Promise.all(
      ["a", "b"].map((p) => punch(asha, input("check-in", tokenAt(t), INSIDE, phone(p)), deps(t))),
    );
    expect(results.filter((r) => r.ok)).toHaveLength(1);
    expect(results.filter((r) => !r.ok)).toMatchObject([{ code: "PHONE_MISMATCH" }]);
  });

  it("the admin can reset a phone; deactivating frees it too", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const t1 = ist("2026-12-10", "09:30");
    await punch(asha, input("check-in", tokenAt(t1)), deps(t1));

    const t2 = ist("2026-12-10", "18:00");
    expect(await punch(asha, input("check-out", tokenAt(t2), INSIDE, phone("new")), deps(t2))).toMatchObject({ ok: false });
    await expect(resetEmployeePhone(db, asha, asha.id)).rejects.toMatchObject({ status: 403 });
    await resetEmployeePhone(db, admin, asha.id);
    expect(await punch(asha, input("check-out", tokenAt(t2), INSIDE, phone("new")), deps(t2))).toMatchObject({ ok: true });

    await deactivateEmployee(db, admin, asha.id);
    expect((await db.user.findUniqueOrThrow({ where: { id: asha.id } })).deviceHash).toBeNull();
  });

  it("refuses a request with no usable phone ID", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    expect(await punch(asha, input("check-in", tokenAt(t), INSIDE, "short"), deps(t))).toMatchObject({
      ok: false,
      code: "BAD_REQUEST",
    });
  });
});

describe("work from home", () => {
  const homeIn = (action: string, device?: string): In => ({ action, mode: "home", token: undefined, latitude: undefined, longitude: undefined, accuracy: undefined, device });

  it("checks in and out from home with no QR and no location, and records the day as a home day", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const t1 = ist("2026-12-10", "09:45");
    const t2 = ist("2026-12-10", "18:00");
    expect(await punch(asha, homeIn("check-in"), deps(t1))).toMatchObject({ ok: true, mode: "HOME" });
    expect(await punch(asha, homeIn("check-out"), deps(t2))).toMatchObject({ ok: true, mode: "HOME" });

    const row = await db.attendance.findFirstOrThrow();
    expect(row).toMatchObject({ workMode: "HOME", checkInMethod: "HOME", checkOutMethod: "HOME", checkInDistanceM: null });
    expect((await dayTable(db, admin, "2026-12-10", t2))[0]).toMatchObject({ workMode: "HOME", status: "Completed", hours: "8h 15m" });
  });

  it("a home day can't be started twice, and an office day still needs the QR to check out", async () => {
    const asha = await makeUser("asha");
    const t1 = ist("2026-12-10", "09:30");
    await punch(asha, input("check-in", tokenAt(t1)), deps(t1));
    expect(await punch(asha, homeIn("check-in"), deps(t1))).toMatchObject({ ok: false, code: "ALREADY_CHECKED_IN" });
    // Claiming "home" for the checkout of an office day doesn't skip the QR.
    const t2 = ist("2026-12-10", "18:00");
    expect(await punch(asha, homeIn("check-out"), deps(t2))).toMatchObject({ ok: false, code: "QR_INVALID" });
    expect((await db.attendance.findFirstOrThrow()).checkOutAt).toBeNull();
  });

  it("still needs the employee's own phone", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    await punch(asha, homeIn("check-in"), deps(t)); // links Asha's phone
    const other = await punch(asha, homeIn("check-out", phone("ravi")), deps(ist("2026-12-10", "17:00")));
    expect(other).toMatchObject({ ok: false, code: "PHONE_MISMATCH" });
  });

  it("rejects an unknown work place", async () => {
    const asha = await makeUser("asha");
    const t = ist("2026-12-10", "09:30");
    expect(await punch(asha, { ...homeIn("check-in"), mode: "beach" }, deps(t))).toMatchObject({ ok: false, code: "BAD_REQUEST" });
  });
});

describe("missed checkouts", () => {
  it("an earlier day without checkout needs review with blank hours, and does not block today's check-in", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const mon = ist("2026-12-07", "09:30");
    await punch(asha, input("check-in", tokenAt(mon)), deps(mon));

    // Same day, still checked in.
    const monEvening = ist("2026-12-07", "17:00");
    expect((await dayTable(db, admin, "2026-12-07", monEvening))[0]).toMatchObject({ status: "Checked in", hours: "" });

    // Next day: Monday needs review, and Tuesday's check-in works normally.
    const tue = ist("2026-12-08", "09:40");
    expect((await dayTable(db, admin, "2026-12-07", tue))[0]).toMatchObject({ status: "Needs review", hours: "" });
    expect(await punch(asha, input("check-in", tokenAt(tue)), deps(tue))).toMatchObject({ ok: true });

    // A checkout on Tuesday closes Tuesday, never Monday.
    const tueEvening = ist("2026-12-08", "18:00");
    await punch(asha, input("check-out", tokenAt(tueEvening)), deps(tueEvening));
    expect((await dayTable(db, admin, "2026-12-07", tueEvening))[0].status).toBe("Needs review");
    expect((await dayTable(db, admin, "2026-12-08", tueEvening))[0].status).toBe("Completed");
  });

  it("an admin correction completes the day and keeps the audit trail", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const mon = ist("2026-12-07", "09:30");
    await punch(asha, input("check-in", tokenAt(mon)), deps(mon));

    const fixAt = ist("2026-12-08", "10:00");
    await expect(
      correctAttendance(db, admin, { userId: asha.id, date: "2026-12-07", checkIn: "09:30", checkOut: "18:00", reason: "" }, fixAt),
    ).rejects.toThrow(/reason/);
    await correctAttendance(
      db,
      admin,
      { userId: asha.id, date: "2026-12-07", checkIn: "09:30", checkOut: "18:00", reason: "Forgot to check out" },
      fixAt,
    );

    const row = (await dayTable(db, admin, "2026-12-07", fixAt))[0];
    expect(row).toMatchObject({ status: "Completed", hours: "8h 30m", checkOut: "6:00 PM" });
    const audit = await db.correction.findMany();
    expect(audit).toHaveLength(1); // check-in was unchanged
    expect(audit[0]).toMatchObject({
      field: "CHECK_OUT",
      oldValue: null,
      newValue: ist("2026-12-07", "18:00"),
      reason: "Forgot to check out",
      adminId: admin.id,
      createdAt: fixAt,
    });
  });

  it("a correction can fix a wrong check-in and records old and new values", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const t = ist("2026-12-07", "09:30");
    await punch(asha, input("check-in", tokenAt(t)), deps(t));
    await correctAttendance(
      db,
      admin,
      { userId: asha.id, date: "2026-12-07", checkIn: "09:00", checkOut: "", reason: "Phone died at the door" },
      ist("2026-12-07", "11:00"),
    );
    const [c] = await db.correction.findMany();
    expect(c).toMatchObject({ field: "CHECK_IN", oldValue: t, newValue: ist("2026-12-07", "09:00") });
  });

  it("rejects corrections with checkout before check-in, or for the future", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha");
    const now = ist("2026-12-08", "10:00");
    const base = { userId: asha.id, reason: "Fix" };
    await expect(correctAttendance(db, admin, { ...base, date: "2026-12-07", checkIn: "18:00", checkOut: "09:00" }, now)).rejects.toThrow(/after/);
    await expect(correctAttendance(db, admin, { ...base, date: "2026-12-09", checkIn: "09:00", checkOut: "" }, now)).rejects.toThrow(/future/);
    await expect(correctAttendance(db, admin, { ...base, date: "2026-12-07", checkIn: "", checkOut: "18:00" }, now)).rejects.toThrow(/check-in/);
  });
});

describe("who may punch", () => {
  it("requires a signed-in employee", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const t = ist("2026-12-10", "09:30");
    await expect(punch(null, input("check-in", tokenAt(t)), deps(t))).rejects.toBeInstanceOf(AuthError);
    await expect(punch(admin, input("check-in", tokenAt(t)), deps(t))).rejects.toMatchObject({ status: 403 });
  });
});
