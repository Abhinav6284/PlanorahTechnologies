import type { Db } from "../db";
import { assertAdmin, type Actor } from "../authz";
import { dateKeyToDb, istDateKey, istToUtc, isDateKey } from "../time";
import { InputError } from "./employees";

export type CorrectionInput = {
  userId: unknown;
  date: unknown; // "YYYY-MM-DD" working date (Asia/Kolkata)
  checkIn: unknown; // "HH:MM" (Asia/Kolkata) or "" for none
  checkOut: unknown; // "HH:MM" (Asia/Kolkata) or "" for none
  reason: unknown;
};

function parseTime(date: string, v: unknown, label: string): Date | null {
  if (v === "" || v === null || v === undefined) return null;
  if (typeof v !== "string") throw new InputError(`Invalid ${label} time.`);
  try {
    return istToUtc(date, v);
  } catch {
    throw new InputError(`Invalid ${label} time.`);
  }
}

const same = (a: Date | null, b: Date | null) => (a?.getTime() ?? null) === (b?.getTime() ?? null);

/**
 * Admin correction of a missed or wrong punch. Each changed field gets an audit
 * row with the original value, new value, reason, admin and time of correction.
 */
export async function correctAttendance(db: Db, actor: Actor | null, input: CorrectionInput, now = new Date()) {
  assertAdmin(actor);

  const reason = typeof input.reason === "string" ? input.reason.trim() : "";
  if (reason.length < 3) throw new InputError("Give a short reason for the correction.");
  if (reason.length > 200) throw new InputError("Keep the reason under 200 characters.");

  if (typeof input.date !== "string" || !isDateKey(input.date)) throw new InputError("Invalid date.");
  const date = input.date;
  if (date > istDateKey(now)) throw new InputError("You can't enter attendance for a future date.");

  if (typeof input.userId !== "string") throw new InputError("Unknown employee.");
  const employee = await db.user.findUnique({ where: { id: input.userId }, select: { id: true, role: true } });
  if (!employee || employee.role !== "EMPLOYEE") throw new InputError("Unknown employee.");

  const checkIn = parseTime(date, input.checkIn, "check-in");
  const checkOut = parseTime(date, input.checkOut, "checkout");
  if (checkOut && !checkIn) throw new InputError("A checkout needs a check-in time too.");
  if (checkIn && checkOut && checkOut <= checkIn) throw new InputError("Checkout must be after check-in.");
  if ((checkIn && checkIn > now) || (checkOut && checkOut > now)) {
    throw new InputError("Times can't be in the future.");
  }

  const workDate = dateKeyToDb(date);
  return db.$transaction(async (tx) => {
    const existing = await tx.attendance.findUnique({
      where: { userId_workDate: { userId: employee.id, workDate } },
    });
    const oldIn = existing?.checkInAt ?? null;
    const oldOut = existing?.checkOutAt ?? null;
    const inChanged = !same(oldIn, checkIn);
    const outChanged = !same(oldOut, checkOut);
    if (!inChanged && !outChanged) throw new InputError("Nothing changed.");

    const data = {
      ...(inChanged && {
        checkInAt: checkIn,
        checkInMethod: checkIn ? "CORRECTION" : null,
        checkInDistanceM: null,
        checkInAccuracyM: null,
      }),
      ...(outChanged && {
        checkOutAt: checkOut,
        checkOutMethod: checkOut ? "CORRECTION" : null,
        checkOutDistanceM: null,
        checkOutAccuracyM: null,
      }),
    };
    const row = existing
      ? await tx.attendance.update({ where: { id: existing.id }, data })
      : await tx.attendance.create({ data: { userId: employee.id, workDate, ...data } });

    const audit = [];
    if (inChanged) audit.push({ field: "CHECK_IN", oldValue: oldIn, newValue: checkIn });
    if (outChanged) audit.push({ field: "CHECK_OUT", oldValue: oldOut, newValue: checkOut });
    await tx.correction.createMany({
      data: audit.map((a) => ({ ...a, attendanceId: row.id, reason, adminId: actor.id, createdAt: now })),
    });
    return row;
  });
}
