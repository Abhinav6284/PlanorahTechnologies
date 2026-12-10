import { getOfficeConfig, getQrSecret } from "@/lib/config";
import { db } from "@/lib/db";
import { errorResponse, isSameOrigin, json } from "@/lib/http";
import { punch } from "@/lib/services/punch";
import { getActor } from "@/lib/session";
import { formatTime } from "@/lib/time";

export const dynamic = "force-dynamic";

/**
 * POST { action: "check-in" | "check-out", token, latitude, longitude, accuracy }
 * The body is never logged; coordinates are used for the check and then dropped.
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
    const result = await punch(
      actor,
      { action: body.action, token: body.token, latitude: body.latitude, longitude: body.longitude, accuracy: body.accuracy },
      { db, office: getOfficeConfig(), qrSecret: getQrSecret() },
    );
    if (!result.ok) return json({ ok: false, code: result.code, message: result.message }, result.status);
    return json({ ok: true, action: result.action, time: formatTime(result.at) });
  } catch (e) {
    return errorResponse(e);
  }
}
