import { createHash, randomBytes } from "node:crypto";

/**
 * Phone identity for the one-phone-per-employee rule.
 *
 * The server gives each phone a random 256-bit ID in an httpOnly cookie (page
 * scripts cannot read or copy it) and stores only its SHA-256 hash on the
 * employee's account. Signing out does not remove it.
 */
export const DEVICE_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-planorah-att-device" : "planorah-att-device";

/** Browsers cap cookie lifetime at 400 days; it is renewed on every punch. */
export const DEVICE_COOKIE_MAX_AGE = 400 * 24 * 60 * 60;

const TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;

export function newDeviceToken(): string {
  return randomBytes(32).toString("base64url");
}

export function isDeviceToken(v: unknown): v is string {
  return typeof v === "string" && TOKEN_RE.test(v);
}

export function hashDevice(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
