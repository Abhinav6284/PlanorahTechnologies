export type AttendanceStatus = "Not checked in" | "Checked in" | "Completed" | "Needs review";

type Punches = { checkInAt: Date | null; checkOutAt: Date | null } | null | undefined;

/** Status of one employee on one working date. `isToday` = the date is today in Asia/Kolkata. */
export function statusOf(rec: Punches, isToday: boolean): AttendanceStatus {
  if (!rec || !rec.checkInAt) return "Not checked in";
  if (rec.checkOutAt) return "Completed";
  // A missing checkout on any earlier day needs an admin to correct it.
  return isToday ? "Checked in" : "Needs review";
}

/** Total worked minutes, or null when the day is not complete. */
export function totalMinutes(rec: Punches): number | null {
  if (!rec?.checkInAt || !rec.checkOutAt) return null;
  return Math.max(0, Math.round((rec.checkOutAt.getTime() - rec.checkInAt.getTime()) / 60000));
}

export function formatHours(mins: number | null): string {
  if (mins === null) return "";
  return `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, "0")}m`;
}

/** Decimal hours for spreadsheets, e.g. 8.25. */
export function decimalHours(mins: number | null): string {
  return mins === null ? "" : (mins / 60).toFixed(2);
}
