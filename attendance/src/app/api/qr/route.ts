import QRCode from "qrcode";
import { assertAdmin } from "@/lib/authz";
import { getQrSecret, QR_REFRESH_SECONDS, QR_TTL_SECONDS } from "@/lib/config";
import { errorResponse, json } from "@/lib/http";
import { createQrToken } from "@/lib/qr-token";
import { getActor } from "@/lib/session";

export const dynamic = "force-dynamic";

/** Admin-only: a fresh signed office QR, valid for 30 seconds. Never cached. */
export async function GET() {
  try {
    assertAdmin(await getActor());
    const now = new Date();
    const { token, expiresAt } = createQrToken(getQrSecret(), now, QR_TTL_SECONDS);
    const svg = await QRCode.toString(token, { type: "svg", errorCorrectionLevel: "M", margin: 2 });
    return json({
      svg,
      serverTime: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      refreshInSeconds: QR_REFRESH_SECONDS,
    });
  } catch (e) {
    return errorResponse(e);
  }
}
