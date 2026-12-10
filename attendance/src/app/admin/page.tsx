import Link from "next/link";
import { Header } from "@/components/Header";
import { db } from "@/lib/db";
import { listEmployees } from "@/lib/services/employees";
import { dayTable } from "@/lib/services/reports";
import { requirePageActor } from "@/lib/session";
import { addDays, formatDateKey, istDateKey, isDateKey } from "@/lib/time";
import { AttendanceTable } from "./AttendanceTable";
import { EmployeeManager } from "./EmployeeManager";

export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const actor = await requirePageActor("ADMIN");
  const today = istDateKey(new Date());
  const { date: requested } = await searchParams;
  const date = requested && isDateKey(requested) && requested <= today ? requested : today;

  const [rows, employees] = await Promise.all([dayTable(db, actor, date), listEmployees(db, actor)]);
  const isToday = date === today;

  return (
    <>
      <Header name={`${actor.name} · Admin`}>
        <Link
          href="/admin/qr"
          target="_blank"
          className="rounded-lg bg-neutral-900 px-3 py-2 text-sm font-semibold text-white hover:bg-neutral-700"
        >
          Open office QR
        </Link>
      </Header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-6">
        <section>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="mr-auto text-xl font-semibold tracking-tight">
              {isToday ? "Today" : formatDateKey(date, { year: "numeric" })}
              {isToday && <span className="ml-2 text-base font-normal text-neutral-500">{formatDateKey(date)}</span>}
            </h1>
            <Link
              href={`/admin?date=${addDays(date, -1)}`}
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
              aria-label="Previous day"
            >
              ←
            </Link>
            <form className="flex items-center gap-2" action="/admin">
              <input
                type="date"
                name="date"
                defaultValue={date}
                max={today}
                aria-label="Date"
                className="rounded-lg border border-neutral-300 bg-white px-2 py-1.5 text-sm"
              />
              <button className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm">Go</button>
            </form>
            {!isToday && (
              <>
                <Link
                  href={`/admin?date=${addDays(date, 1)}`}
                  className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
                  aria-label="Next day"
                >
                  →
                </Link>
                <Link href="/admin" className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm">
                  Today
                </Link>
              </>
            )}
          </div>

          <AttendanceTable rows={rows} date={date} />
        </section>

        <section className="rounded-xl border border-neutral-200 bg-white p-4">
          <h2 className="font-semibold">Monthly export</h2>
          <form action="/admin/export" method="get" className="mt-3 flex flex-wrap items-center gap-2">
            <input
              type="month"
              name="month"
              defaultValue={today.slice(0, 7)}
              max={today.slice(0, 7)}
              required
              aria-label="Month"
              className="rounded-lg border border-neutral-300 px-2 py-1.5 text-sm"
            />
            <button className="rounded-lg bg-neutral-900 px-3 py-2 text-sm font-semibold text-white">
              Download CSV
            </button>
            <span className="text-sm text-neutral-500">Opens in Excel. Times are India time (IST).</span>
          </form>
        </section>

        <EmployeeManager employees={employees} />
      </main>
    </>
  );
}
