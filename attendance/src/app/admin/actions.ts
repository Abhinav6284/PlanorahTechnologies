"use server";

import { revalidatePath } from "next/cache";
import { AuthError } from "@/lib/authz";
import { db } from "@/lib/db";
import { correctAttendance } from "@/lib/services/corrections";
import {
  createEmployee,
  deactivateEmployee,
  InputError,
  reactivateEmployee,
  resetEmployeePassword,
  resetEmployeePhone,
} from "@/lib/services/employees";
import { getActor } from "@/lib/session";

export type ActionResult = { ok: boolean; message: string };

async function run(fn: () => Promise<string>): Promise<ActionResult> {
  try {
    const message = await fn();
    revalidatePath("/admin", "layout");
    return { ok: true, message };
  } catch (e) {
    if (e instanceof InputError || e instanceof AuthError) return { ok: false, message: e.message };
    console.error("Admin action failed:", e instanceof Error ? e.name : "unknown");
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}

export async function createEmployeeAction(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  return run(async () => {
    const u = await createEmployee(db, await getActor(), {
      name: form.get("name"),
      username: form.get("username"),
      password: form.get("password"),
    });
    return `Created ${u.name}. They can sign in as “${u.username}”.`;
  });
}

export async function resetPasswordAction(userId: string, password: string): Promise<ActionResult> {
  return run(async () => {
    await resetEmployeePassword(db, await getActor(), userId, password);
    return "Password reset. They have been signed out on all devices.";
  });
}

export async function deactivateAction(userId: string): Promise<ActionResult> {
  return run(async () => {
    await deactivateEmployee(db, await getActor(), userId);
    return "Account deactivated. Their attendance history is kept.";
  });
}

export async function resetPhoneAction(userId: string): Promise<ActionResult> {
  return run(async () => {
    await resetEmployeePhone(db, await getActor(), userId);
    return "Phone reset. The next phone they check in from will be linked to their account.";
  });
}

export async function reactivateAction(userId: string): Promise<ActionResult> {
  return run(async () => {
    await reactivateEmployee(db, await getActor(), userId);
    return "Account reactivated.";
  });
}

export async function correctAction(input: {
  userId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  reason: string;
}): Promise<ActionResult> {
  return run(async () => {
    await correctAttendance(db, await getActor(), input);
    return "Attendance corrected.";
  });
}
