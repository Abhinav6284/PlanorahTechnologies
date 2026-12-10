"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { DayAxis, DayBar } from "@/components/DayBar";
import { StatusBadge } from "@/components/StatusBadge";
import type { DayRow } from "@/lib/services/reports";
import { correctAction } from "./actions";

export function AttendanceTable({ rows, date, nowMin }: { rows: DayRow[]; date: string; nowMin: number | null }) {
  const [editing, setEditing] = useState<DayRow | null>(null);

  if (rows.length === 0) {
    return (
      <div className="px-5 py-8 text-center">
        <p className="text-ink">No employees yet.</p>
        <Link href="/admin/employees" className="mt-1 inline-block font-medium text-accent hover:underline">
          Add your first employee
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Desktop and tablet: a table with the day bar. */}
      <table className="hidden w-full md:table">
        <thead>
          <tr className="text-left text-[12px] text-muted">
            <th className="h-10 py-0 pl-5 pr-3 font-normal">Employee</th>
            <th className="hidden w-[34%] px-3 font-normal xl:table-cell">
              <DayAxis />
            </th>
            <th className="px-3 text-right font-normal">In</th>
            <th className="px-3 text-right font-normal">Out</th>
            <th className="px-3 text-right font-normal">Hours</th>
            <th className="px-3 font-normal">Status</th>
            <th className="pr-5">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.userId} className="border-t border-rule">
              <td className="h-14 py-2 pl-5 pr-3">
                <p className="font-medium">{r.name}</p>
                <p className="text-[12px] text-muted">
                  {r.username}
                  {r.workMode === "HOME" && " · from home"}
                  {!r.active && " · deactivated"}
                  {r.corrections.length > 0 && " · edited"}
                </p>
              </td>
              <td className="hidden px-3 xl:table-cell">
                <DayBar inHHMM={r.checkInHHMM} outHHMM={r.checkOutHHMM} nowMin={nowMin} home={r.workMode === "HOME"} />
              </td>
              <td className="whitespace-nowrap px-3 text-right">{r.checkIn}</td>
              <td className="whitespace-nowrap px-3 text-right">{r.checkOut}</td>
              <td className="whitespace-nowrap px-3 text-right">{r.hours || <span className="text-muted">—</span>}</td>
              <td className="px-3">
                <StatusBadge status={r.status} />
              </td>
              <td className="pr-5 text-right">
                <button
                  onClick={() => setEditing(r)}
                  className="h-8 rounded-md border border-control px-3 text-[13px] font-medium hover:bg-raised"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phone: two-line rows. */}
      <ul className="md:hidden">
        {rows.map((r) => (
          <li key={r.userId} className="border-t border-rule px-4 py-3">
            <div className="flex items-center gap-3">
              <p className="min-w-0 flex-1 truncate font-medium">
                {r.name}
                {r.workMode === "HOME" && <span className="font-normal text-muted"> · from home</span>}
              </p>
              <StatusBadge status={r.status} />
            </div>
            <div className="mt-2">
              <DayBar inHHMM={r.checkInHHMM} outHHMM={r.checkOutHHMM} nowMin={nowMin} home={r.workMode === "HOME"} />
            </div>
            <div className="mt-1 flex items-center gap-3 text-[13px] text-muted">
              <span>
                In <span className="text-ink">{r.checkIn}</span>
              </span>
              <span>
                Out <span className="text-ink">{r.checkOut}</span>
              </span>
              <span>{r.hours || "—"}</span>
              <button onClick={() => setEditing(r)} className="ml-auto h-9 rounded-md border border-control px-3 font-medium text-ink">
                Edit
              </button>
            </div>
          </li>
        ))}
      </ul>

      {editing && <EditDialog key={editing.userId} row={editing} date={date} onClose={() => setEditing(null)} />}
    </>
  );
}

const field = "mt-2 block h-10 w-full rounded-lg border border-line bg-sheet px-3 text-[14px] focus:border-ink focus:outline-none";

function EditDialog({ row, date, onClose }: { row: DayRow; date: string; onClose: () => void }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setError("");
    start(async () => {
      const res = await correctAction({
        userId: row.userId,
        date,
        checkIn: String(f.get("checkIn") ?? ""),
        checkOut: String(f.get("checkOut") ?? ""),
        reason: String(f.get("reason") ?? ""),
      });
      if (res.ok) onClose();
      else setError(res.message);
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Correct attendance for ${row.name}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        ref={formRef}
        onSubmit={submit}
        className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-sheet p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-2xl"
      >
        <h2 className="text-[16px] font-semibold">Correct attendance</h2>
        <p className="mt-0.5 text-muted">
          {row.name} · {date} · India time
        </p>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <label className="block">
            <span className="font-medium">Check-in</span>
            <input type="time" name="checkIn" defaultValue={row.checkInHHMM} className={field} />
          </label>
          <label className="block">
            <span className="font-medium">Checkout</span>
            <input type="time" name="checkOut" defaultValue={row.checkOutHHMM} className={field} />
          </label>
        </div>
        <p className="mt-2 text-[12px] text-muted">Clear a time to remove that punch.</p>

        <label className="mt-4 block">
          <span className="font-medium">Reason</span>
          <input name="reason" required minLength={3} maxLength={200} placeholder="e.g. Forgot to check out" className={`${field} placeholder:text-[#6b6b6b]`} />
        </label>

        {error && <p className="mt-4 rounded-lg bg-[#ffedea] px-3 py-2 text-[#831c1e]">{error}</p>}

        {row.corrections.length > 0 && (
          <div className="mt-5 border-t border-rule pt-4">
            <p className="font-medium">History</p>
            <ul className="mt-2 space-y-2 text-[13px] text-muted">
              {row.corrections.map((c, i) => (
                <li key={i}>
                  <span className="text-ink">
                    {c.field} {c.oldValue} → {c.newValue}
                  </span>{" "}
                  · “{c.reason}” · {c.admin}, {c.at}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="h-10 rounded-lg border border-control px-4 font-medium hover:bg-raised">
            Cancel
          </button>
          <button type="submit" disabled={pending} className="h-10 rounded-lg bg-ink px-4 font-medium text-white hover:bg-ink/90 disabled:opacity-60">
            {pending ? "Saving…" : "Save correction"}
          </button>
        </div>
      </form>
    </div>
  );
}
