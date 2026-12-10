/**
 * Time helpers. Punches are stored in UTC; dates and times are shown in
 * Asia/Kolkata (UTC+05:30, no daylight saving), which also decides the working date.
 */
export const TIME_ZONE = "Asia/Kolkata";
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;

/** "YYYY-MM-DD" of the Asia/Kolkata calendar date at instant `d`. */
export function istDateKey(d: Date): string {
  return new Date(d.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** The value stored in Attendance.workDate (a DATE column) for a "YYYY-MM-DD" key. */
export function dateKeyToDb(key: string): Date {
  return new Date(`${key}T00:00:00.000Z`);
}

/** Inverse of dateKeyToDb. */
export function dbDateToKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function workDateFor(now: Date): Date {
  return dateKeyToDb(istDateKey(now));
}

export function isDateKey(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00.000Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export function isMonthKey(s: string): boolean {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
}

/** First day and first day of the next month, as DB dates, for "YYYY-MM". */
export function monthRange(month: string): { start: Date; end: Date } {
  const [y, m] = month.split("-").map(Number);
  return {
    start: new Date(Date.UTC(y, m - 1, 1)),
    end: new Date(Date.UTC(y, m, 1)),
  };
}

/** Converts an Asia/Kolkata wall-clock time on a given date to a UTC instant. */
export function istToUtc(dateKey: string, hhmm: string): Date {
  if (!isDateKey(dateKey) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hhmm)) {
    throw new Error("Invalid date or time");
  }
  return new Date(new Date(`${dateKey}T${hhmm}:00.000Z`).getTime() - IST_OFFSET_MS);
}

/** "HH:MM" (24h) in Asia/Kolkata, for time inputs. */
export function utcToIstHHMM(d: Date): string {
  return new Date(d.getTime() + IST_OFFSET_MS).toISOString().slice(11, 16);
}

const timeFmt = new Intl.DateTimeFormat("en-IN", {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function formatTime(d: Date | null | undefined): string {
  return d ? timeFmt.format(d).toUpperCase() : "—";
}

export function formatDateKey(key: string, opts?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    ...opts,
  }).format(dateKeyToDb(key));
}

export function formatMonthKey(month: string): string {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", month: "long", year: "numeric" }).format(
    monthRange(month).start,
  );
}

export function addDays(key: string, days: number): string {
  const d = dateKeyToDb(key);
  d.setUTCDate(d.getUTCDate() + days);
  return dbDateToKey(d);
}
