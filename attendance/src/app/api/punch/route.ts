import type { NextResponse } from "next/server";
import { getOfficeConfig, getQrSecret, getQrVersion } from "@/lib/config";
import { DEVICE_COOKIE, DEVICE_COOKIE_MAX_AGE, isDeviceToken, newDeviceToken } from "@/lib/device";
import { db } from "@/lib/db";
import { errorResponse, isSameOrigin, json } from "@/lib/http";
import { punch } from "@/lib/services/punch";
import { getActor } from "@/lib/session";
import { formatTime } from "@/lib/time";

export const dynamic = "force-dynamic";

/**
 * POST { action: "check-in" | "check-out", mode?: "office" | "home", token, latitude, longitude, accuracy }
 * The body is never logged; coordinates are used for the check and then dropped.
 * The phone's ID comes from an httpOnly cookie; a phone without one gets a new ID.
 */
export async function POST(req: Request) {
  try {
    if (!isSameOrigin(req) || !req.headers.get("content-type")?.includes("application/json")) {
      return json({ ok: false, code: "BAD_REQUEST", message: "Bad request." }, 400);
    }
    const actor = await getActor();
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return json({ ok: false, code: "BAD_REQUEST", message: "Bad request." }, 400);
    }
    const existing = readCookie(req, DEVICE_COOKIE);
    const device = isDeviceToken(existing) ? existing : newDeviceToken();

    const result = await punch(
      actor,
      {
        action: body.action,
        token: body.token,
        latitude: body.latitude,
        longitude: body.longitude,
        accuracy: body.accuracy,
        mode: body.mode,
        device,
      },
      { db, office: getOfficeConfig(), qrSecret: getQrSecret(), qrVersion: getQrVersion() },
    );
    const res = result.ok
      ? json({ ok: true, action: result.action, mode: result.mode, time: formatTime(result.at) })
      : json({ ok: false, code: result.code, message: result.message }, result.status);
    return withDeviceCookie(res, device);
  } catch (e) {
    return errorResponse(e);
  }
}

function readCookie(req: Request, name: string): string | undefined {
  for (const part of (req.headers.get("cookie") ?? "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return undefined;
}

/** Keeps (or gives) this phone its ID, renewing the expiry on every punch. */
function withDeviceCookie(res: NextResponse, device: string): NextResponse {
  res.cookies.set(DEVICE_COOKIE, device, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DEVICE_COOKIE_MAX_AGE,
  });
  return res;
}
