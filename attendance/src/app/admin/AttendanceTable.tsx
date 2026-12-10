"use client";

import { useRef, useState, useTransition } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import type { DayRow } from "@/lib/services/reports";
import { correctAction } from "./actions";

export function AttendanceTable({ rows, date }: { rows: DayRow[]; date: string }) {
  const [editing, setEditing] = useState<DayRow | null>(null);

  if (rows.length === 0) {
    return (
      <p className="mt-4 rounded-xl border border-dashed border-neutral-300 bg-white p-6 text-center text-neutral-500">
        No employees yet. Add one below.
      </p>
    );
  }

  return (
    <>
      <div className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-neutral-50 text-left text-xs uppercase tracking-wide text-neutral-500">
            <tr>
              <th className="px-2 py-2 font-medium sm:px-3">Employee</th>
              <th className="px-2 py-2 font-medium sm:px-3">Check-in</th>
              <th className="px-2 py-2 font-medium sm:px-3">Checkout</th>
              <th className="px-2 py-2 font-medium sm:px-3">Hours</th>
              <th className="px-2 py-2 font-medium sm:px-3">Status</th>
              <th className="px-2 py-2 sm:px-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {rows.map((r) => (
              <tr key={r.userId}>
                <td className="px-2 py-2.5 sm:px-3 font-medium">
                  {r.name}
                  {!r.active && <span className="ml-1 text-xs font-normal text-neutral-400">(deactivated)</span>}
                  {r.corrections.length > 0 && (
                    <span className="ml-1 text-xs font-normal text-neutral-400" title="Corrected by admin">
                      · edited
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap px-2 py-2.5 sm:px-3 tabular-nums">{r.checkIn}</td>
                <td className="whitespace-nowrap px-2 py-2.5 sm:px-3 tabular-nums">{r.checkOut}</td>
                <td className="whitespace-nowrap px-2 py-2.5 sm:px-3 tabular-nums">{r.hours || "—"}</td>
                <td className="px-2 py-2.5 sm:px-3">
                  <StatusBadge status={r.status} />
                </td>
                <td className="px-2 py-2.5 sm:px-3 text-right">
                  <button
                    onClick={() => setEditing(r)}
                    className="rounded-md border border-neutral-300 px-2.5 py-1 text-xs font-medium hover:bg-neutral-100"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && <EditDialog key={editing.userId} row={editing} date={date} onClose={() => setEditing(null)} />}
    </>
  );
}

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Edit attendance for ${row.name}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        ref={formRef}
        onSubmit={submit}
        className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 sm:rounded-2xl"
      >
        <h2 className="text-lg font-semibold">Edit attendance</h2>
        <p className="text-sm text-neutral-500">
          {row.name} · {date} · India time
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="block">
            <span className="text-sm font-medium">Check-in</span>
            <input
              type="time"
              name="checkIn"
              defaultValue={row.checkInHHMM}
              className="mt-1 block w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Checkout</span>
            <input
              type="time"
              name="checkOut"
              defaultValue={row.checkOutHHMM}
              className="mt-1 block w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
        </div>
        <p className="mt-1 text-xs text-neutral-500">Clear a field to remove that punch.</p>

        <label className="mt-4 block">
          <span className="text-sm font-medium">Reason</span>
          <input
            name="reason"
            required
            minLength={3}
            maxLength={200}
            placeholder="e.g. Forgot to check out"
            className="mt-1 block w-full rounded-lg border border-neutral-300 px-3 py-2"
          />
        </label>

        {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        {row.corrections.length > 0 && (
          <div className="mt-4 border-t border-neutral-100 pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">History</p>
            <ul className="mt-2 space-y-2 text-xs text-neutral-600">
              {row.corrections.map((c, i) => (
                <li key={i}>
                  {c.field}: {c.oldValue} → {c.newValue} — “{c.reason}” by {c.admin}, {c.at}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onClose} className="flex-1 rounded-lg border border-neutral-300 px-4 py-2.5">
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            className="flex-1 rounded-lg bg-neutral-900 px-4 py-2.5 font-semibold text-white disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
