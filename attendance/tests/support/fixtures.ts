import { createHash } from "node:crypto";
import { createDb } from "@/lib/db";
import type { Actor } from "@/lib/authz";
import type { OfficeConfig } from "@/lib/config";
import { createAccount } from "@/lib/services/employees";

export const db = createDb(process.env.DATABASE_URL);

export const office: OfficeConfig = { latitude: 30.9, longitude: 75.85, radiusM: 100, maxAccuracyM: 50 };
export const QR_SECRET = process.env.QR_SIGNING_SECRET!;
export const QR_VERSION = "1";

/** A stable phone ID (same shape as the real cookie value) for a named phone. */
export function phone(name: string): string {
  return createHash("sha256").update(`phone:${name}`).digest("base64url");
}

/** About 20 m north of the office point. */
export const INSIDE = { latitude: 30.90018, longitude: 75.85, accuracy: 12 };
/** About 1.1 km north. */
export const FAR_AWAY = { latitude: 30.91, longitude: 75.85, accuracy: 10 };

export async function resetDb() {
  await db.$executeRawUnsafe(
    'TRUNCATE "phone_alert", "correction", "attendance", "session", "account", "verification", "login_throttle", "user" CASCADE',
  );
}

export async function makeUser(username: string, role: Actor["role"] = "EMPLOYEE", password = "password123"): Promise<Actor> {
  const u = await createAccount(db, { name: username[0].toUpperCase() + username.slice(1), username, password }, role);
  return { id: u.id, name: u.name, username: u.username, role };
}

/** An instant given as Asia/Kolkata wall-clock time. */
export function ist(date: string, hhmm: string): Date {
  return new Date(`${date}T${hhmm}:00+05:30`);
}
