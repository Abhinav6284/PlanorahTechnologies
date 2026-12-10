import type { Metadata } from "next";
import { signOut } from "@/app/sign-out-action";
import { Mark } from "@/components/Mark";
import { StatusBadge } from "@/components/StatusBadge";
import { db } from "@/lib/db";
import { myMonth, myToday } from "@/lib/services/reports";
import { requirePageActor } from "@/lib/session";
import { formatDateKey, formatMonthKey } from "@/lib/time";
import { PunchPanel } from "./PunchPanel";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Today" };

export default async function EmployeePage() {
  const actor = await requirePageActor("EMPLOYEE");
  const [today, month] = await Promise.all([myToday(db, actor), myMonth(db, actor)]);
  const home = today.workMode === "HOME";

  const headline = today.hasCheckOut
    ? `Done for today · ${today.hours}`
    : today.hasCheckIn
      ? `Checked in ${home ? "from home" : "at the office"} at ${today.checkIn}`
      : "You haven’t checked in yet";

  return (
    <div className="mx-auto min-h-dvh max-w-md bg-frame">
      <header className="sticky top-0 z-30 flex h-12 items-center gap-2 bg-frame px-4 pt-[env(safe-area-inset-top)]">
        <Mark className="size-6" />
        <p className="font-semibold">Planorah</p>
        <form action={signOut} className="ml-auto">
          <button type="submit" className="h-9 rounded-md px-2.5 text-[13px] font-medium text-muted hover:bg-active hover:text-ink">
            Sign out
          </button>
        </form>
      </header>

      <main className="space-y-4 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2">
        <section aria-labelledby="today-h" className="rounded-2xl border border-line bg-sheet p-5">
          <p className="text-[13px] text-muted">Hi {actor.name.split(" ")[0]} · today</p>
          <h1 id="today-h" className="text-[22px] font-semibold leading-8 tracking-[-0.01em]">
            {formatDateKey(today.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </h1>
          <p className="mt-1 text-[15px]">{headline}</p>

          <dl className="mt-4 grid grid-cols-3 overflow-hidden rounded-lg border border-line">
            {(
              [
                ["Check-in", today.checkIn],
                ["Checkout", today.checkOut],
                ["Total", today.hours || "—"],
              ] as const
            ).map(([label, value], i) => (
              <div key={label} className={`px-3 py-2.5 ${i ? "border-l border-line" : ""}`}>
                <dt className="text-[12px] text-muted">{label}</dt>
                <dd className={`mt-0.5 text-[17px] font-medium ${value === "—" ? "text-muted" : ""}`}>{value}</dd>
              </div>
            ))}
          </dl>

          {!today.hasCheckOut && (
            <div className="mt-5">
              <PunchPanel action={today.hasCheckIn ? "check-out" : "check-in"} home={home} />
            </div>
          )}
          {!today.hasCheckIn && (
            <p className="mt-3 text-[13px] text-muted">
              At the office, scan the QR posted near the entrance. Working from home is recorded as a home day.
            </p>
          )}
        </section>

        <section aria-labelledby="month-h" className="rounded-2xl border border-line bg-sheet">
          <div className="flex items-baseline px-5 pt-4">
            <h2 id="month-h" className="text-[16px] font-semibold">
              {formatMonthKey(today.date.slice(0, 7))}
            </h2>
            <span className="ml-auto text-[12px] text-muted">
              {month.length} {month.length === 1 ? "day" : "days"}
            </span>
          </div>
          {month.length === 0 ? (
            <p className="px-5 pb-4 pt-2 text-muted">No attendance yet this month.</p>
          ) : (
            <ul className="mt-2">
              {month.map((d) => (
                <li key={d.date} className="flex items-center gap-3 border-t border-rule px-5 py-3">
                  <div className="w-14 flex-none leading-tight">
                    <p className="text-[12px] text-muted">{formatDateKey(d.date, { weekday: "short", day: undefined, month: undefined })}</p>
                    <p className="text-[16px] font-medium">{formatDateKey(d.date, { weekday: undefined, month: undefined })}</p>
                  </div>
                  <div className="min-w-0 flex-1 leading-tight">
                    <p>{d.checkOut === "—" ? `${d.checkIn} · no checkout` : `${d.checkIn} – ${d.checkOut}`}</p>
                    <p className="text-[12px] text-muted">
                      {formatDateKey(d.date, { weekday: undefined, year: "numeric" })} · {d.workMode === "HOME" ? "From home" : "Office"}
                      {d.hours && ` · ${d.hours}`}
                    </p>
                  </div>
                  <StatusBadge status={d.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
