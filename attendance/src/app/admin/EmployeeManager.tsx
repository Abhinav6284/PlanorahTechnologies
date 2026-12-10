"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  createEmployeeAction,
  deactivateAction,
  reactivateAction,
  resetPasswordAction,
  type ActionResult,
} from "./actions";

type Employee = { id: string; name: string; username: string | null; active: boolean };

const input = "block w-full rounded-lg border border-neutral-300 px-3 py-2 text-base sm:text-sm";

export function EmployeeManager({ employees }: { employees: Employee[] }) {
  const [created, createAction, creating] = useActionState<ActionResult | null, FormData>(createEmployeeAction, null);
  const formRef = useRef<HTMLFormElement>(null);
  const [notice, setNotice] = useState<ActionResult | null>(null);

  useEffect(() => {
    if (created?.ok) formRef.current?.reset();
  }, [created]);

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4">
      <h2 className="font-semibold">Employees</h2>

      <form ref={formRef} action={createAction} className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <input name="name" required maxLength={80} placeholder="Full name" aria-label="Full name" className={input} />
        <input
          name="username"
          required
          minLength={3}
          maxLength={32}
          pattern="[A-Za-z0-9_.]+"
          autoCapitalize="none"
          placeholder="Username"
          aria-label="Username"
          className={input}
        />
        <input
          name="password"
          required
          minLength={8}
          maxLength={128}
          type="text"
          autoComplete="new-password"
          placeholder="Initial password (8+)"
          aria-label="Initial password"
          className={input}
        />
        <button
          disabled={creating}
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          {creating ? "Adding…" : "Add employee"}
        </button>
      </form>
      {created && <Notice result={created} />}
      {notice && <Notice result={notice} />}

      <ul className="mt-4 divide-y divide-neutral-100 border-t border-neutral-100">
        {employees.map((e) => (
          <EmployeeRow key={e.id} employee={e} onResult={setNotice} />
        ))}
        {employees.length === 0 && <li className="py-3 text-sm text-neutral-500">No employees yet.</li>}
      </ul>
    </section>
  );
}

function Notice({ result }: { result: ActionResult }) {
  return (
    <p
      role="status"
      className={`mt-3 rounded-lg px-3 py-2 text-sm ${result.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}
    >
      {result.message}
    </p>
  );
}

function EmployeeRow({ employee: e, onResult }: { employee: Employee; onResult: (r: ActionResult) => void }) {
  const [pending, start] = useTransition();
  const [resetting, setResetting] = useState(false);
  const [password, setPassword] = useState("");

  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="mr-auto min-w-0">
          <p className={`font-medium ${e.active ? "" : "text-neutral-400"}`}>
            {e.name} {!e.active && <span className="text-xs font-normal">(deactivated)</span>}
          </p>
          <p className="text-sm text-neutral-500">{e.username}</p>
        </div>
        {e.active ? (
          <>
            <button
              disabled={pending}
              onClick={() => setResetting((v) => !v)}
              className="rounded-md border border-neutral-300 px-2.5 py-1.5 text-xs font-medium hover:bg-neutral-100"
            >
              Reset password
            </button>
            <button
              disabled={pending}
              onClick={() => {
                if (!confirm(`Deactivate ${e.name}? They won't be able to sign in. Their history is kept.`)) return;
                start(async () => onResult(await deactivateAction(e.id)));
              }}
              className="rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
            >
              Deactivate
            </button>
          </>
        ) : (
          <button
            disabled={pending}
            onClick={() => start(async () => onResult(await reactivateAction(e.id)))}
            className="rounded-md border border-neutral-300 px-2.5 py-1.5 text-xs font-medium hover:bg-neutral-100"
          >
            Reactivate
          </button>
        )}
      </div>
      {resetting && (
        <form
          className="mt-2 flex gap-2"
          onSubmit={(ev) => {
            ev.preventDefault();
            start(async () => {
              const r = await resetPasswordAction(e.id, password);
              onResult(r);
              if (r.ok) {
                setResetting(false);
                setPassword("");
              }
            });
          }}
        >
          <input
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
            required
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            placeholder="New password (8+)"
            aria-label={`New password for ${e.name}`}
            className={`${input} flex-1`}
          />
          <button
            disabled={pending}
            className="rounded-lg bg-neutral-900 px-3 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            Save
          </button>
        </form>
      )}
    </li>
  );
}
