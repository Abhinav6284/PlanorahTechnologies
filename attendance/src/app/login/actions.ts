"use server";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { clearFailures, isLocked, recordFailure } from "@/lib/services/throttle";

export type LoginState = { error?: string; username?: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const username = String(form.get("username") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const fail = (error: string): LoginState => ({ error, username });
  if (!username || !password) return fail("Enter your username and password.");

  const key = `user:${username.slice(0, 64)}`;
  if (await isLocked(db, key)) {
    return fail("Too many failed attempts. Wait 15 minutes, or ask the admin to reset your password.");
  }

  try {
    await auth.api.signInUsername({ body: { username, password }, headers: await headers() });
  } catch (e) {
    if (e instanceof APIError) {
      if (e.body?.code === "FAILED_TO_CREATE_SESSION") {
        return fail("This account has been deactivated. Please contact the admin.");
      }
      if (e.status === "UNAUTHORIZED" || e.status === "UNPROCESSABLE_ENTITY" || e.status === "BAD_REQUEST") {
        await recordFailure(db, key);
        return fail("Wrong username or password.");
      }
    }
    console.error("Sign-in failed:", e instanceof Error ? e.name : "unknown");
    return fail("Couldn't sign in right now. Please try again.");
  }
  await clearFailures(db, key);

  const user = await db.user.findUnique({ where: { username }, select: { role: true } });
  redirect(user?.role === "ADMIN" ? "/admin" : "/employee");
}
