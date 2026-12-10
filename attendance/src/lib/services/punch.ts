import type { Db } from "../db";
import { assertEmployee, type Actor } from "../authz";
import type { OfficeConfig } from "../config";
import { checkLocation } from "../geo";
import { verifyQrToken } from "../qr-token";
import { workDateFor } from "../time";

export type PunchAction = "check-in" | "check-out";

export type PunchInput = {
  action: unknown;
  token: unknown;
  latitude: unknown;
  longitude: unknown;
  accuracy: unknown;
};

export type PunchErrorCode =
  | "BAD_REQUEST"
  | "QR_INVALID"
  | "QR_EXPIRED"
  | "LOCATION_INVALID"
  | "LOCATION_INACCURATE"
  | "OUTSIDE_OFFICE"
  | "ALREADY_CHECKED_IN"
  | "ALREADY_CHECKED_OUT"
  | "NOT_CHECKED_IN";

export type PunchResult =
  | { ok: true; action: PunchAction; at: Date }
  | { ok: false; code: PunchErrorCode; message: string; status: number };

function fail(code: PunchErrorCode, message: string, status = 400): PunchResult {
  return { ok: false, code, message, status };
}

export type PunchDeps = { db: Db; office: OfficeConfig; qrSecret: string; now?: Date };

/**
 * Records a check-in or check-out for the signed-in employee.
 *
 * Order of checks: session/role → action → QR signature and expiry → coordinates,
 * accuracy and distance → the punch itself. The time is always the server's.
 * Check-in and check-out are separate actions: repeating a check-in (double tap,
 * network retry) is rejected and never becomes a check-out.
 */
export async function punch(actor: Actor | null, input: PunchInput, deps: PunchDeps): Promise<PunchResult> {
  assertEmployee(actor);
  const now = deps.now ?? new Date();

  if (input.action !== "check-in" && input.action !== "check-out") {
    return fail("BAD_REQUEST", "Unknown action.");
  }
  const action: PunchAction = input.action;

  const qr = verifyQrToken(input.token, deps.qrSecret, now);
  if (!qr.ok) {
    return qr.reason === "EXPIRED"
      ? fail("QR_EXPIRED", "That office QR code has expired. Scan the code on the office screen again.")
      : fail("QR_INVALID", "That isn't the office attendance QR code. Scan the code on the office screen.");
  }

  const loc = checkLocation(input, deps.office);
  if (!loc.ok) {
    switch (loc.reason) {
      case "INVALID_LOCATION":
        return fail("LOCATION_INVALID", "Your phone didn't give a usable location. Try again.");
      case "INACCURATE":
        return fail(
          "LOCATION_INACCURATE",
          `Your location is too imprecise (about ±${loc.accuracyM} m; must be within ±${loc.maxAccuracyM} m). ` +
            "Turn on precise location / GPS, step near a window, and try again.",
        );
      case "OUTSIDE":
        return fail(
          "OUTSIDE_OFFICE",
          `You appear to be ${loc.distanceM} m from the office. You need to be within ${loc.radiusM} m to mark attendance.`,
          403,
        );
    }
  }

  const workDate = workDateFor(now);
  const where = { userId_workDate: { userId: actor.id, workDate } };

  if (action === "check-in") {
    try {
      await deps.db.attendance.create({
        data: {
          userId: actor.id,
          workDate,
          checkInAt: now,
          checkInMethod: "QR",
          checkInDistanceM: loc.distanceM,
          checkInAccuracyM: loc.accuracyM,
        },
      });
      return { ok: true, action, at: now };
    } catch (e) {
      if (!isUniqueViolation(e)) throw e;
    }
    // A row for today already exists. Fill the check-in only if it is still empty
    // (e.g. an admin cleared it); never touch the checkout here.
    const filled = await deps.db.attendance.updateMany({
      where: { userId: actor.id, workDate, checkInAt: null, checkOutAt: null },
      data: { checkInAt: now, checkInMethod: "QR", checkInDistanceM: loc.distanceM, checkInAccuracyM: loc.accuracyM },
    });
    if (filled.count === 1) return { ok: true, action, at: now };
    return fail("ALREADY_CHECKED_IN", "You have already checked in today.", 409);
  }

  // check-out: only today's row, only once, and only after a check-in. Done as one
  // conditional update so two simultaneous requests cannot both succeed.
  const updated = await deps.db.attendance.updateMany({
    where: { userId: actor.id, workDate, checkInAt: { not: null }, checkOutAt: null },
    data: { checkOutAt: now, checkOutMethod: "QR", checkOutDistanceM: loc.distanceM, checkOutAccuracyM: loc.accuracyM },
  });
  if (updated.count === 1) return { ok: true, action, at: now };

  const row = await deps.db.attendance.findUnique({ where, select: { checkInAt: true, checkOutAt: true } });
  if (row?.checkOutAt) return fail("ALREADY_CHECKED_OUT", "You have already checked out today.", 409);
  return fail("NOT_CHECKED_IN", "You haven't checked in today, so you can't check out.", 409);
}

function isUniqueViolation(e: unknown): boolean {
  return typeof e === "object" && e !== null && "code" in e && (e as { code: unknown }).code === "P2002";
}
