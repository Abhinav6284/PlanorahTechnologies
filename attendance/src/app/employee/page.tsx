import { Header } from "@/components/Header";
import { StatusBadge } from "@/components/StatusBadge";
import { db } from "@/lib/db";
import { myMonth, myToday } from "@/lib/services/reports";
import { requirePageActor } from "@/lib/session";
import { formatDateKey, formatMonthKey } from "@/lib/time";
import { PunchPanel } from "./PunchPanel";

export const dynamic = "force-dynamic";

export default async function EmployeePage() {
  const actor = await requirePageActor("EMPLOYEE");
  const [today, month] = await Promise.all([myToday(db, actor), myMonth(db, actor)]);

  return (
    <>
      <Header name={actor.name} />
      <main className="mx-auto max-w-md space-y-6 px-4 py-6">
        <section className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold">Today</h1>
            <span className="text-sm text-neutral-500">{formatDateKey(today.date)}</span>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-neutral-50 p-3">
              <dt className="text-xs text-neutral-500">Check-in</dt>
              <dd className="mt-1 font-semibold tabular-nums">{today.checkIn}</dd>
            </div>
            <div className="rounded-xl bg-neutral-50 p-3">
              <dt className="text-xs text-neutral-500">Checkout</dt>
              <dd className="mt-1 font-semibold tabular-nums">{today.checkOut}</dd>
            </div>
            <div className="rounded-xl bg-neutral-50 p-3">
              <dt className="text-xs text-neutral-500">Total</dt>
              <dd className="mt-1 font-semibold tabular-nums">{today.hours || "—"}</dd>
            </div>
          </dl>

          <div className="mt-5">
            {today.hasCheckOut ? (
              <p className="rounded-xl bg-green-50 px-4 py-4 text-center font-medium text-green-800">
                Done for today · {today.hours}
              </p>
            ) : (
              <PunchPanel action={today.hasCheckIn ? "check-out" : "check-in"} />
            )}
          </div>
        </section>

        <section>
          <h2 className="font-semibold">{formatMonthKey(today.date.slice(0, 7))}</h2>
          {month.length === 0 ? (
            <p className="mt-2 text-sm text-neutral-500">No attendance yet this month.</p>
          ) : (
            <div className="mt-2 overflow-hidden rounded-xl border border-neutral-200 bg-white">
              <table className="w-full text-sm">
                <thead className="bg-neutral-50 text-left text-xs text-neutral-500">
                  <tr>
                    <th className="px-3 py-2 font-medium">Date</th>
                    <th className="px-2 py-2 font-medium">In</th>
                    <th className="px-2 py-2 font-medium">Out</th>
                    <th className="px-2 py-2 font-medium">Hours</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {month.map((d) => (
                    <tr key={d.date}>
                      <td className="whitespace-nowrap px-3 py-2">{formatDateKey(d.date, { weekday: undefined })}</td>
                      <td className="whitespace-nowrap px-2 py-2 tabular-nums">{d.checkIn}</td>
                      <td className="whitespace-nowrap px-2 py-2 tabular-nums">{d.checkOut}</td>
                      <td className="whitespace-nowrap px-2 py-2 tabular-nums">{d.hours || "—"}</td>
                      <td className="px-3 py-2">
                        <StatusBadge status={d.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
