import type { Metadata } from "next";
import Link from "next/link";
import { getOfficeConfig, getQrVersion } from "@/lib/config";
import { db } from "@/lib/db";
import { listPhoneAlerts } from "@/lib/services/employees";
import { dayTable, type DayRow } from "@/lib/services/reports";
import { requirePageActor } from "@/lib/session";
import { addDays, formatDateKey, istDateKey, isDateKey, utcToIstHHMM } from "@/lib/time";
import { DayLegend, toMinutes } from "@/components/DayBar";
import { AttendanceTable } from "./AttendanceTable";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Attendance" };

const fullDate = (key: string) => formatDateKey(key, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const stamp = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });

export default async function AttendancePage({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const actor = await requirePageActor("ADMIN");
  const now = new Date();
  const today = istDateKey(now);
  const { date: requested } = await searchParams;
  const date = requested && isDateKey(requested) && requested <= today ? requested : today;
  const isToday = date === today;

  const [rows, alerts] = await Promise.all([
    dayTable(db, actor, date, now),
    listPhoneAlerts(db, actor, new Date(now.getTime() - 30 * 86_400_000)),
  ]);
  const office = getOfficeConfig();
  const counts = countBy(rows);
  const home = rows.filter((r) => r.status === "Checked in" && r.workMode === "HOME").length;
  const nowMin = isToday ? toMinutes(utcToIstHHMM(now)) : null;

  return (
    <main className="px-4 py-5 sm:px-6 lg:py-6">
      {/* Title row: the date is the page's subject. */}
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] text-muted">{isToday ? "Today" : "Attendance"}</p>
          <h1 className="text-[22px] font-semibold leading-8 tracking-[-0.01em]">{fullDate(date)}</h1>
          <p className="mt-0.5 text-muted">{finding(rows, counts, isToday)}</p>
        </div>
        <DateNav date={date} today={today} />
      </div>

      {/* Counts for the day, one divided strip. */}
      <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-lg border border-line sm:grid-cols-4">
        {(
          [
            ["Working now", counts["Checked in"], isToday ? (home ? `${home} from home` : "checked in, not out yet") : "still open"],
            ["Completed", counts.Completed, "checked in and out"],
            ["Not checked in", counts["Not checked in"], isToday ? "so far today" : "absent"],
            ["Needs review", counts["Needs review"], "missed checkout"],
          ] as const
        ).map(([label, value, note], i) => (
          <div key={label} className={`px-4 py-3 ${i % 2 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}>
            <dt className="text-[13px] text-muted">{label}</dt>
            <dd className="mt-1 text-[28px] leading-8">
              {value}
              <span className="ml-1 text-[14px] text-muted">/ {rows.length}</span>
            </dd>
            <dd className="text-[12px] text-muted">{note}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className="overflow-hidden rounded-lg border border-line" aria-labelledby="day-h">
          <div className="flex items-center gap-3 px-5 py-4">
            <h2 id="day-h" className="text-[16px] font-semibold">
              Employees
            </h2>
            <span className="text-muted">{formatDateKey(date, { year: "numeric" })}</span>
            <span className="ml-auto hidden sm:block">
              <DayLegend />
            </span>
          </div>
          <AttendanceTable rows={rows} date={date} nowMin={nowMin} />
        </section>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
          <section aria-labelledby="alerts-h" className="rounded-lg border border-line">
            <div className="flex items-baseline gap-2 px-5 pt-4">
              <h2 id="alerts-h" className="text-[16px] font-semibold">
                Phone alerts
              </h2>
              <span className="ml-auto text-[12px] text-muted">Last 30 days</span>
            </div>
            {alerts.length === 0 ? (
              <p className="px-5 pb-4 pt-2 text-muted">No one has tried to check in from someone else’s phone.</p>
            ) : (
              <ul className="mt-2 pb-1">
                {alerts.slice(0, 5).map((a) => (
                  <li key={a.id} className="border-t border-rule px-5 py-2.5">
                    <p>
                      <span className="font-medium">{a.account}</span>{" "}
                      {a.kind === "PHONE_OF_OTHER_EMPLOYEE"
                        ? `· tried from ${a.phoneOwner ?? "another employee"}’s phone`
                        : "· tried from a phone that isn’t theirs"}
                    </p>
                    <p className="text-[12px] text-muted">{stamp.format(a.at)} · refused</p>
                  </li>
                ))}
                {alerts.length > 5 && <li className="border-t border-rule px-5 py-2.5 text-muted">and {alerts.length - 5} more</li>}
              </ul>
            )}
          </section>

          <section aria-labelledby="office-h" className="rounded-lg border border-line">
            <div className="flex items-baseline px-5 pt-4">
              <h2 id="office-h" className="text-[16px] font-semibold">
                Office rules
              </h2>
              <Link href="/admin/qr" className="ml-auto text-[13px] font-medium text-accent hover:underline">
                Print QR
              </Link>
            </div>
            <dl className="mt-2 px-5 pb-4">
              {(
                [
                  ["Check-in radius", `${office.radiusM} m`],
                  ["Location must be within", `±${office.maxAccuracyM} m`],
                  ["Phones", "One per employee"],
                  ["Office QR", `Code ${getQrVersion()}`],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="flex h-8 items-center justify-between">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="export-h" className="rounded-lg border border-line px-5 py-4 sm:col-span-2 xl:col-span-1">
            <h2 id="export-h" className="text-[16px] font-semibold">
              Monthly report
            </h2>
            <p className="mt-0.5 text-muted">Every check-in and checkout as a spreadsheet (opens in Excel).</p>
            <form action="/admin/export" method="get" className="mt-3 flex gap-2">
              <input
                type="month"
                name="month"
                defaultValue={date.slice(0, 7)}
                max={today.slice(0, 7)}
                required
                aria-label="Month"
                className="h-9 min-w-0 flex-1 rounded-md border border-control bg-sheet px-2.5"
              />
              <button className="h-9 rounded-md bg-ink px-3.5 font-medium text-white hover:bg-ink/90">Download CSV</button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

function countBy(rows: DayRow[]) {
  const c = { "Checked in": 0, Completed: 0, "Not checked in": 0, "Needs review": 0 };
  for (const r of rows) c[r.status]++;
  return c;
}

function finding(rows: DayRow[], c: ReturnType<typeof countBy>, isToday: boolean): string {
  if (rows.length === 0) return "Add your employees to start taking attendance.";
  const missing = rows.filter((r) => r.status === "Not checked in").map((r) => r.name.split(" ")[0]);
  if (isToday) {
    const homeNow = rows.filter((r) => r.status === "Checked in" && r.workMode === "HOME").length;
    const here = `${c["Checked in"]} of ${rows.length} working${homeNow ? ` (${homeNow} from home)` : ""}`;
    if (missing.length === 0) return c.Completed === rows.length ? "Everyone has checked in and out." : `${here}. Everyone has checked in.`;
    return `${here}. Not checked in yet: ${missing.join(", ")}.`;
  }
  const parts = [`${c.Completed} of ${rows.length} completed`];
  if (c["Needs review"]) parts.push(`${c["Needs review"]} missed checkout${c["Needs review"] > 1 ? "s" : ""} to correct`);
  if (missing.length) parts.push(`absent: ${missing.join(", ")}`);
  return parts.join(" · ") + ".";
}

function DateNav({ date, today }: { date: string; today: string }) {
  const btn = "grid h-9 place-items-center rounded-md border border-control bg-sheet px-2.5 font-medium hover:bg-raised";
  return (
    <div className="flex items-center gap-2">
      <Link href={`/admin?date=${addDays(date, -1)}`} className={btn} aria-label="Previous day">
        <Chevron dir="left" />
      </Link>
      <form action="/admin" className="flex items-center gap-2">
        <input type="date" name="date" defaultValue={date} max={today} aria-label="Date" className="h-9 rounded-md border border-control bg-sheet px-2.5" />
        <button className={btn}>Go</button>
      </form>
      {date < today ? (
        <Link href={`/admin?date=${addDays(date, 1)}`} className={btn} aria-label="Next day">
          <Chevron dir="right" />
        </Link>
      ) : (
        <span className={`${btn} cursor-not-allowed text-muted opacity-50`} aria-hidden>
          <Chevron dir="right" />
        </span>
      )}
      {date !== today && (
        <Link href="/admin" className={btn}>
          Today
        </Link>
      )}
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={dir === "left" ? "M12 5l-5 5 5 5" : "M8 5l5 5-5 5"} />
    </svg>
  );
}
