"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="font-medium">Username</span>
        <input
          name="username"
          defaultValue={state.username}
          required
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="mt-2 block h-11 w-full rounded-lg border border-line bg-sheet px-3 text-[16px] focus:border-ink focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="font-medium">Password</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-2 block h-11 w-full rounded-lg border border-line bg-sheet px-3 text-[16px] focus:border-ink focus:outline-none"
        />
      </label>
      {state.error && (
        <p role="alert" className="rounded-lg bg-[#ffedea] px-3 py-2 text-[#831c1e]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="h-11 w-full rounded-lg bg-ink px-4 text-[15px] font-semibold text-white hover:bg-ink/90 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
