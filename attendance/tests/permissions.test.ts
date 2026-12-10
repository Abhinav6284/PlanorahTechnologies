import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Actor } from "@/lib/authz";
import { correctAttendance } from "@/lib/services/corrections";
import {
  createEmployee,
  deactivateEmployee,
  listEmployees,
  reactivateEmployee,
  resetEmployeePassword,
} from "@/lib/services/employees";
import { punch } from "@/lib/services/punch";
import { dayTable, monthCsv, myMonth, myToday } from "@/lib/services/reports";
import { createQrToken } from "@/lib/qr-token";
import { db, INSIDE, ist, makeUser, office, QR_SECRET, resetDb } from "./support/fixtures";

// Route handlers read the session through getActor(); tests choose who is "signed in".
let currentActor: Actor | null = null;
vi.mock("@/lib/session", () => ({ getActor: async () => currentActor }));

beforeEach(async () => {
  await resetDb();
  currentActor = null;
});

describe("admin-only services refuse employees and anonymous users", () => {
  it.each([
    ["create employee", (a: Actor | null, id: string) => createEmployee(db, a, { name: "X", username: "xyz", password: "password123" })],
    ["reset password", (a: Actor | null, id: string) => resetEmployeePassword(db, a, id, "newpassword1")],
    ["deactivate", (a: Actor | null, id: string) => deactivateEmployee(db, a, id)],
    ["reactivate", (a: Actor | null, id: string) => reactivateEmployee(db, a, id)],
    ["list employees", (a: Actor | null) => listEmployees(db, a)],
    ["correct attendance", (a: Actor | null, id: string) =>
      correctAttendance(db, a, { userId: id, date: "2026-12-01", checkIn: "09:00", checkOut: "17:00", reason: "x fix" })],
    ["team day table", (a: Actor | null) => dayTable(db, a, "2026-12-01")],
    ["team CSV export", (a: Actor | null) => monthCsv(db, a, "2026-12")],
  ])("%s", async (_name, call) => {
    const asha = await makeUser("asha");
    const ravi = await makeUser("ravi");
    await expect(call(asha, ravi.id)).rejects.toMatchObject({ status: 403 });
    await expect(call(null, ravi.id)).rejects.toMatchObject({ status: 401 });
  });

  it("the admin cannot use employee-only views", async () => {
    const admin = await makeUser("boss", "ADMIN");
    await expect(myToday(db, admin)).rejects.toMatchObject({ status: 403 });
    await expect(myMonth(db, admin)).rejects.toMatchObject({ status: 403 });
  });
});

describe("employees see only their own records", () => {
  it("myMonth returns only the signed-in employee's rows", async () => {
    const asha = await makeUser("asha");
    const ravi = await makeUser("ravi");
    const t = ist("2026-12-10", "09:30");
    const token = createQrToken(QR_SECRET, t, 30).token;
    const deps = { db, office, qrSecret: QR_SECRET, now: t };
    await punch(asha, { action: "check-in", token, ...INSIDE }, deps);
    await punch(ravi, { action: "check-in", token, ...INSIDE }, deps);
    const mine = await myMonth(db, asha, ist("2026-12-10", "12:00"));
    expect(mine).toHaveLength(1);
    expect(await db.attendance.count()).toBe(2);
  });
});

describe("admin account management", () => {
  it("creates, resets, deactivates (keeping history) and ends sessions", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const emp = await createEmployee(db, admin, { name: "Asha Rani", username: "Asha.R", password: "password123" });
    expect(emp.username).toBe("asha.r");
    await expect(createEmployee(db, admin, { name: "Other", username: "asha.r", password: "password123" })).rejects.toThrow(/taken/);
    const acct = await db.account.findFirstOrThrow({ where: { userId: emp.id } });
    expect(acct.password).not.toContain("password123"); // stored as a hash

    await db.attendance.create({ data: { userId: emp.id, workDate: new Date("2026-12-01T00:00:00Z"), checkInAt: new Date() } });
    await db.session.create({ data: { id: "s1", token: "tok1", userId: emp.id, expiresAt: new Date(Date.now() + 1e7) } });

    await resetEmployeePassword(db, admin, emp.id, "brandnewpass");
    expect(await db.session.count({ where: { userId: emp.id } })).toBe(0);

    await db.session.create({ data: { id: "s2", token: "tok2", userId: emp.id, expiresAt: new Date(Date.now() + 1e7) } });
    await deactivateEmployee(db, admin, emp.id);
    expect((await db.user.findUniqueOrThrow({ where: { id: emp.id } })).active).toBe(false);
    expect(await db.session.count({ where: { userId: emp.id } })).toBe(0);
    expect(await db.attendance.count({ where: { userId: emp.id } })).toBe(1);

    // The admin's own account cannot be changed through the employee tools.
    await expect(deactivateEmployee(db, admin, admin.id)).rejects.toThrow(/Unknown employee/);
  });
});

describe("route handlers enforce permissions", () => {
  const punchReq = (body: unknown) =>
    new Request("http://localhost:3000/api/punch", {
      method: "POST",
      headers: { "content-type": "application/json", origin: "http://localhost:3000", host: "localhost:3000" },
      body: JSON.stringify(body),
    });

  it("POST /api/punch: 401 when signed out, 403 for the admin, cross-site requests refused", async () => {
    const { POST } = await import("@/app/api/punch/route");
    const token = createQrToken(QR_SECRET, new Date(), 30).token;
    const body = { action: "check-in", token, ...INSIDE };

    currentActor = null;
    expect((await POST(punchReq(body))).status).toBe(401);

    currentActor = await makeUser("boss", "ADMIN");
    expect((await POST(punchReq(body))).status).toBe(403);

    currentActor = await makeUser("asha");
    const crossSite = new Request("http://localhost:3000/api/punch", {
      method: "POST",
      headers: { "content-type": "application/json", origin: "https://evil.example", host: "localhost:3000" },
      body: JSON.stringify(body),
    });
    expect((await POST(crossSite)).status).toBe(400);
    expect(await db.attendance.count()).toBe(0);
  });

  it("POST /api/punch: an employee in range succeeds; the response is not cacheable", async () => {
    const { POST } = await import("@/app/api/punch/route");
    process.env.OFFICE_LATITUDE = String(office.latitude);
    process.env.OFFICE_LONGITUDE = String(office.longitude);
    currentActor = await makeUser("asha");
    const token = createQrToken(QR_SECRET, new Date(), 30).token;
    const res = await POST(punchReq({ action: "check-in", token, ...INSIDE }));
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(await db.attendance.count()).toBe(1);
  });

  it("GET /api/qr: admin only, and never cached", async () => {
    const { GET } = await import("@/app/api/qr/route");
    currentActor = null;
    expect((await GET()).status).toBe(401);
    currentActor = await makeUser("asha");
    expect((await GET()).status).toBe(403);
    currentActor = await makeUser("boss", "ADMIN");
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toContain("no-store");
    const data = await res.json();
    expect(data.svg).toContain("<svg");
    expect(new Date(data.expiresAt).getTime() - new Date(data.serverTime).getTime()).toBeLessThanOrEqual(30_000);
    expect(JSON.stringify(data)).not.toContain(QR_SECRET);
  });

  it("GET /admin/export: admin only; Excel-friendly CSV", async () => {
    const { GET } = await import("@/app/admin/export/route");
    const req = () => new Request("http://localhost:3000/admin/export?month=2026-12");
    currentActor = await makeUser("asha");
    expect((await GET(req())).status).toBe(403);

    const admin = await makeUser("boss", "ADMIN");
    currentActor = admin;
    const emp = await makeUser("ravi");
    await db.user.update({ where: { id: emp.id }, data: { name: "=HYPERLINK(1)" } });
    await db.attendance.create({
      data: {
        userId: emp.id,
        workDate: new Date("2026-12-01T00:00:00Z"),
        checkInAt: ist("2026-12-01", "09:00"),
        checkOutAt: ist("2026-12-01", "17:30"),
      },
    });
    const res = await GET(req());
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/csv");
    const bytes = new Uint8Array(await res.arrayBuffer());
    expect([...bytes.slice(0, 3)]).toEqual([0xef, 0xbb, 0xbf]); // BOM so Excel reads UTF-8
    const text = new TextDecoder().decode(bytes);
    expect(text).toContain('"2026-12-01","\'=HYPERLINK(1)","ravi","09:00","17:30","8.50","Completed","No"');
  });
});
