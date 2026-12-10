import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { QR_PREFIX } from "./qr-format";

/**
 * Office QR tokens: PLA1.<expiry, unix seconds base36>.<nonce>.<signature>
 *
 * Stateless and signed with HMAC-SHA256 on the server. A token is valid for
 * every employee until it expires: scanning never consumes it, so one person's
 * scan cannot invalidate the code for anyone else. The geofence check stops a
 * photographed code from being used away from the office.
 */
const PREFIX = QR_PREFIX;

function sign(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body).digest("base64url").slice(0, 22);
}

export function createQrToken(secret: string, now: Date, ttlSeconds: number) {
  const expSec = Math.floor(now.getTime() / 1000) + ttlSeconds;
  const nonce = randomBytes(6).toString("base64url");
  const body = `${PREFIX}.${expSec.toString(36)}.${nonce}`;
  return { token: `${body}.${sign(body, secret)}`, expiresAt: new Date(expSec * 1000) };
}

export type QrCheck = { ok: true; expiresAt: Date } | { ok: false; reason: "INVALID" | "EXPIRED" };

export function verifyQrToken(token: unknown, secret: string, now: Date): QrCheck {
  if (typeof token !== "string" || token.length > 100) return { ok: false, reason: "INVALID" };
  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== PREFIX) return { ok: false, reason: "INVALID" };
  const body = parts.slice(0, 3).join(".");
  const expected = Buffer.from(sign(body, secret));
  const given = Buffer.from(parts[3]);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return { ok: false, reason: "INVALID" };
  }
  const expSec = parseInt(parts[1], 36);
  if (!Number.isFinite(expSec)) return { ok: false, reason: "INVALID" };
  if (now.getTime() > expSec * 1000) return { ok: false, reason: "EXPIRED" };
  return { ok: true, expiresAt: new Date(expSec * 1000) };
}
