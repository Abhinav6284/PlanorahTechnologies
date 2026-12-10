import { NextResponse } from "next/server";
import { AuthError } from "./authz";

export const NO_STORE = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
};

export function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

/** Rejects cross-site requests to state-changing endpoints (in addition to SameSite cookies). */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Turns permission errors into 401/403 responses; anything else is a 500 with no details. */
export function errorResponse(e: unknown) {
  if (e instanceof AuthError) {
    return json({ ok: false, code: e.status === 401 ? "UNAUTHENTICATED" : "FORBIDDEN", message: e.message }, e.status);
  }
  // Log only the error type and message: never request bodies (coordinates, tokens, passwords).
  console.error("Unhandled error:", e instanceof Error ? `${e.name}: ${e.message}` : "unknown");
  return json({ ok: false, code: "SERVER_ERROR", message: "Something went wrong. Please try again." }, 500);
}
