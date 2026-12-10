"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  createEmployeeAction,
  deactivateAction,
  reactivateAction,
  resetPasswordAction,
  resetPhoneAction,
  type ActionResult,
} from "./actions";

type Employee = { id: string; name: string; username: string | null; active: boolean; phoneLinked: string | null };

const input = "mt-2 block h-10 w-full rounded-lg border border-line bg-sheet px-3 placeholder:text-[#6b6b6b] focus:border-ink focus:outline-none";
const ghost = "h-8 rounded-md border border-control px-3 text-[13px] font-medium hover:bg-raised disabled:opacity-60";

export function EmployeeManager({ employees }: { employees: Employee[] }) {
  const [created, createAction, creating] = useActionState<ActionResult | null, FormData>(createEmployeeAction, null);
  const formRef = useRef<HTMLFormElement>(null);
  const [notice, setNotice] = useState<ActionResult | null>(null);

  useEffect(() => {
    if (created?.ok) formRef.current?.reset();
  }, [created]);

  return (
    <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <section aria-labelledby="list-h" className="overflow-hidden rounded-lg border border-line">
        <div className="flex items-center px-5 py-4">
          <h2 id="list-h" className="text-[16px] font-semibold">
            Team
          </h2>
          <span className="ml-auto text-[12px] text-muted">{employees.length} accounts</span>
        </div>
        {notice && <Notice result={notice} className="mx-5 mb-3" />}
        {employees.length === 0 ? (
          <p className="border-t border-rule px-5 py-4 text-muted">No employees yet. Add the first one with the form.</p>
        ) : (
          <ul>
            {employees.map((e) => (
              <EmployeeRow key={e.id} employee={e} onResult={setNotice} />
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="add-h" className="rounded-lg border border-line px-5 py-4">
        <h2 id="add-h" className="text-[16px] font-semibold">
          Add employee
        </h2>
        <p className="mt-0.5 text-muted">Share the username and password with them privately.</p>
        <form ref={formRef} action={createAction} className="mt-4 space-y-4">
          <label className="block">
            <span className="font-medium">Full name</span>
            <input name="name" required maxLength={80} className={input} />
          </label>
          <label className="block">
            <span className="font-medium">Username</span>
            <input name="username" required minLength={3} maxLength={32} pattern="[A-Za-z0-9_.]+" autoCapitalize="none" placeholder="e.g. asha" className={input} />
          </label>
          <label className="block">
            <span className="font-medium">Starting password</span>
            <input name="password" required minLength={8} maxLength={128} type="text" autoComplete="new-password" placeholder="8 characters or more" className={input} />
          </label>
          {created && <Notice result={created} />}
          <button disabled={creating} className="h-10 w-full rounded-lg bg-ink px-4 font-medium text-white hover:bg-ink/90 disabled:opacity-60">
            {creating ? "Adding…" : "Add employee"}
          </button>
        </form>
      </section>
    </div>
  );
}

function Notice({ result, className = "" }: { result: ActionResult; className?: string }) {
  return (
    <p role="status" className={`rounded-lg px-3 py-2 ${result.ok ? "bg-[#dcfae5] text-[#04250e]" : "bg-[#ffedea] text-[#831c1e]"} ${className}`}>
      {result.message}
    </p>
  );
}

function EmployeeRow({ employee: e, onResult }: { employee: Employee; onResult: (r: ActionResult) => void }) {
  const [pending, start] = useTransition();
  const [resetting, setResetting] = useState(false);
  const [password, setPassword] = useState("");

  return (
    <li className="border-t border-rule px-5 py-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className={`grid size-9 flex-none place-items-center rounded-full text-[13px] font-semibold ${e.active ? "bg-accent-soft text-accent" : "bg-active text-muted"}`}>
          {e.name.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className={`font-medium ${e.active ? "" : "text-muted"}`}>
            {e.name}
            {!e.active && <span className="ml-2 font-normal">· deactivated</span>}
          </p>
          <p className="text-[12px] text-muted">
            {e.username} ·{" "}
            {e.phoneLinked ? (
              <span>
                phone linked {e.phoneLinked}
              </span>
            ) : (
              <span>no phone linked yet</span>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {e.active ? (
            <>
              {e.phoneLinked && (
                <button
                  disabled={pending}
                  onClick={() => {
                    if (!confirm(`Reset ${e.name}'s phone? Their next check-in will link whichever phone they use.`)) return;
                    start(async () => onResult(await resetPhoneAction(e.id)));
                  }}
                  className={ghost}
                >
                  Reset phone
                </button>
              )}
              <button disabled={pending} onClick={() => setResetting((v) => !v)} className={ghost} aria-expanded={resetting}>
                Reset password
              </button>
              <button
                disabled={pending}
                onClick={() => {
                  if (!confirm(`Deactivate ${e.name}? They won't be able to sign in. Their history is kept.`)) return;
                  start(async () => onResult(await deactivateAction(e.id)));
                }}
                className="h-8 rounded-md px-2 text-[13px] font-medium text-negative hover:bg-[#ffedea] disabled:opacity-60"
              >
                Deactivate
              </button>
            </>
          ) : (
            <button disabled={pending} onClick={() => start(async () => onResult(await reactivateAction(e.id)))} className={ghost}>
              Reactivate
            </button>
          )}
        </div>
      </div>
      {resetting && (
        <form
          className="mt-3 flex gap-2 sm:pl-13"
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
            placeholder="New password (8 or more)"
            aria-label={`New password for ${e.name}`}
            className="h-9 min-w-0 flex-1 rounded-md border border-line px-3 placeholder:text-[#6b6b6b] focus:border-ink focus:outline-none"
          />
          <button disabled={pending} className="h-9 rounded-md bg-ink px-3.5 font-medium text-white disabled:opacity-60">
            Save
          </button>
        </form>
      )}
    </li>
  );
}
