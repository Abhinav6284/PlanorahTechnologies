import { createHmac, timingSafeEqual } from "node:crypto";
import { QR_PREFIX } from "./qr-format";

/**
 * The printed office QR: PLA2.<code version>.<signature>
 *
 * A fixed code, meant to be printed and stuck up in the office. It is signed with
 * HMAC-SHA256 so nobody can make their own, and it never expires. Because a photo
 * of it keeps working, what stops check-ins from home is the location check and
 * the one-phone-per-employee rule. If a photo of the code leaks, change
 * QR_CODE_VERSION: every older printout stops working at once.
 */
function sign(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body).digest("base64url").slice(0, 22);
}

export function createOfficeQrToken(secret: string, version: string): string {
  const body = `${QR_PREFIX}.${version}`;
  return `${body}.${sign(body, secret)}`;
}

export type QrCheck = { ok: true } | { ok: false; reason: "INVALID" | "REPLACED" };

export function verifyQrToken(token: unknown, secret: string, currentVersion: string): QrCheck {
  if (typeof token !== "string" || token.length > 100) return { ok: false, reason: "INVALID" };
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== QR_PREFIX || !/^[A-Za-z0-9_-]{1,20}$/.test(parts[1])) {
    return { ok: false, reason: "INVALID" };
  }
  const expected = Buffer.from(sign(`${parts[0]}.${parts[1]}`, secret));
  const given = Buffer.from(parts[2]);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return { ok: false, reason: "INVALID" };
  }
  // Genuine, but an older printout that has since been replaced.
  if (parts[1] !== currentVersion) return { ok: false, reason: "REPLACED" };
  return { ok: true };
}
