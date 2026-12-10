import type { Db } from "../db";
import { assertAdmin, assertEmployee, type Actor } from "../authz";
import { decimalHours, formatHours, statusOf, totalMinutes, type AttendanceStatus } from "../status";
import { dateKeyToDb, dbDateToKey, formatTime, istDateKey, monthRange, utcToIstHHMM } from "../time";

export type DayRow = {
  userId: string;
  name: string;
  username: string;
  active: boolean;
  checkIn: string;
  checkOut: string;
  /** "HH:MM" values for the Edit form ("" when empty). */
  checkInHHMM: string;
  checkOutHHMM: string;
  hours: string;
  status: AttendanceStatus;
  /** Where the day was worked, when there is a record. */
  workMode: "OFFICE" | "HOME" | null;
  corrections: { field: string; oldValue: string; newValue: string; reason: string; admin: string; at: string }[];
};

const fmtStamp = (d: Date) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }).format(d);

/**
 * Admin's daily table: every active employee (whether or not they have a record),
 * plus any deactivated employee who has a record that day.
 */
export async function dayTable(db: Db, actor: Actor | null, dateKey: string, now = new Date()): Promise<DayRow[]> {
  assertAdmin(actor);
  const workDate = dateKeyToDb(dateKey);
  const isToday = dateKey === istDateKey(now);

  const users = await db.user.findMany({
    where: { role: "EMPLOYEE", OR: [{ active: true }, { attendance: { some: { workDate } } }] },
    select: {
      id: true,
      name: true,
      username: true,
      active: true,
      attendance: {
        where: { workDate },
        include: {
          corrections: { orderBy: { createdAt: "asc" }, include: { admin: { select: { name: true } } } },
        },
      },
    },
    orderBy: { name: "asc" },
  });

  return users.map((u) => {
    const rec = u.attendance[0] ?? null;
    return {
      userId: u.id,
      name: u.name,
      username: u.username ?? "",
      active: u.active,
      checkIn: formatTime(rec?.checkInAt),
      checkOut: formatTime(rec?.checkOutAt),
      checkInHHMM: rec?.checkInAt ? utcToIstHHMM(rec.checkInAt) : "",
      checkOutHHMM: rec?.checkOutAt ? utcToIstHHMM(rec.checkOutAt) : "",
      hours: formatHours(totalMinutes(rec)),
      status: statusOf(rec, isToday),
      workMode: rec ? asMode(rec.workMode) : null,
      corrections: (rec?.corrections ?? []).map((c) => ({
        field: c.field === "CHECK_IN" ? "Check-in" : "Checkout",
        oldValue: formatTime(c.oldValue),
        newValue: formatTime(c.newValue),
        reason: c.reason,
        admin: c.admin.name,
        at: fmtStamp(c.createdAt),
      })),
    };
  });
}

export type MyDay = {
  date: string;
  workMode: "OFFICE" | "HOME";
  checkIn: string;
  checkOut: string;
  hours: string;
  status: AttendanceStatus;
};

/** The signed-in employee's own records only. */
export async function myToday(db: Db, actor: Actor | null, now = new Date()) {
  assertEmployee(actor);
  const key = istDateKey(now);
  const rec = await db.attendance.findUnique({
    where: { userId_workDate: { userId: actor.id, workDate: dateKeyToDb(key) } },
    select: { checkInAt: true, checkOutAt: true, workMode: true },
  });
  return {
    date: key,
    workMode: rec ? asMode(rec.workMode) : null,
    hasCheckIn: !!rec?.checkInAt,
    hasCheckOut: !!rec?.checkOutAt,
    checkIn: formatTime(rec?.checkInAt),
    checkOut: formatTime(rec?.checkOutAt),
    hours: formatHours(totalMinutes(rec)),
    status: statusOf(rec, true),
  };
}

export async function myMonth(db: Db, actor: Actor | null, now = new Date()): Promise<MyDay[]> {
  assertEmployee(actor);
  const todayKey = istDateKey(now);
  const { start, end } = monthRange(todayKey.slice(0, 7));
  const recs = await db.attendance.findMany({
    where: { userId: actor.id, workDate: { gte: start, lt: end } },
    orderBy: { workDate: "desc" },
  });
  return recs.map((r) => {
    const key = dbDateToKey(r.workDate);
    return {
      date: key,
      workMode: asMode(r.workMode),
      checkIn: formatTime(r.checkInAt),
      checkOut: formatTime(r.checkOutAt),
      hours: formatHours(totalMinutes(r)),
      status: statusOf(r, key === todayKey),
    };
  });
}

const weekday = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", weekday: "long" });

function asMode(v: string): "OFFICE" | "HOME" {
  return v === "HOME" ? "HOME" : "OFFICE";
}

/** A cell for Excel: quoted, and protected against formula injection. */
function csvCell(v: string): string {
  let s = v;
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** Excel-compatible CSV (UTF-8 with BOM, CRLF) of every record in a month. */
export async function monthCsv(db: Db, actor: Actor | null, month: string, now = new Date()): Promise<string> {
  assertAdmin(actor);
  const { start, end } = monthRange(month);
  const todayKey = istDateKey(now);
  const recs = await db.attendance.findMany({
    where: { workDate: { gte: start, lt: end }, user: { role: "EMPLOYEE" } },
    include: { user: { select: { name: true, username: true } }, _count: { select: { corrections: true } } },
    orderBy: [{ workDate: "asc" }, { user: { name: "asc" } }],
  });
  const header = ["Date", "Day", "Employee", "Username", "Worked from", "Check-in", "Checkout", "Total hours", "Status", "Corrected"];
  const lines = [header.map(csvCell).join(",")];
  for (const r of recs) {
    const key = dbDateToKey(r.workDate);
    lines.push(
      [
        key,
        weekday.format(r.workDate),
        r.user.name,
        r.user.username ?? "",
        asMode(r.workMode) === "HOME" ? "Home" : "Office",
        r.checkInAt ? utcToIstHHMM(r.checkInAt) : "",
        r.checkOutAt ? utcToIstHHMM(r.checkOutAt) : "",
        decimalHours(totalMinutes(r)),
        statusOf(r, key === todayKey),
        r._count.corrections > 0 ? "Yes" : "No",
      ]
        .map(csvCell)
        .join(","),
    );
  }
  return "﻿" + lines.join("\r\n") + "\r\n";
}
