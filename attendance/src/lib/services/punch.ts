import type { Db } from "../db";
import { assertEmployee, type Actor } from "../authz";
import type { OfficeConfig } from "../config";
import { hashDevice, isDeviceToken } from "../device";
import { checkLocation } from "../geo";
import { verifyQrToken } from "../qr-token";
import { workDateFor } from "../time";

export type PunchAction = "check-in" | "check-out";
export type WorkMode = "OFFICE" | "HOME";

export type PunchInput = {
  action: unknown;
  token: unknown;
  latitude: unknown;
  longitude: unknown;
  accuracy: unknown;
  /** "office" (default: QR + location) or "home" (work from home). Only read on check-in. */
  mode?: unknown;
  /** This phone's ID from its httpOnly cookie (set by the route, not the page). */
  device: unknown;
};

export type PunchErrorCode =
  | "BAD_REQUEST"
  | "QR_INVALID"
  | "QR_REPLACED"
  | "LOCATION_INVALID"
  | "LOCATION_INACCURATE"
  | "OUTSIDE_OFFICE"
  | "PHONE_MISMATCH"
  | "PHONE_TAKEN"
  | "ALREADY_CHECKED_IN"
  | "ALREADY_CHECKED_OUT"
  | "NOT_CHECKED_IN";

export type PunchResult =
  | { ok: true; action: PunchAction; at: Date; mode: WorkMode }
  | { ok: false; code: PunchErrorCode; message: string; status: number };

type PunchFailure = Extract<PunchResult, { ok: false }>;

function fail(code: PunchErrorCode, message: string, status = 400): PunchFailure {
  return { ok: false, code, message, status };
}

export type PunchDeps = { db: Db; office: OfficeConfig; qrSecret: string; qrVersion: string; now?: Date };

/**
 * Records a check-in or check-out for the signed-in employee.
 *
 * Order of checks: session/role → action → (office days only) QR signature and
 * coordinates, accuracy and distance → this employee's linked phone → the punch.
 * Work-from-home days take no QR and no location, but still need the linked phone. The time is always the server's.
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

  if (input.mode !== undefined && input.mode !== "office" && input.mode !== "home") {
    return fail("BAD_REQUEST", "Unknown work place.");
  }
  const workDate = workDateFor(now);
  const where = { userId_workDate: { userId: actor.id, workDate } };

  // Office days need the QR and the location; a work-from-home day needs neither.
  // A checkout follows the way the day was started.
  let mode: WorkMode;
  if (action === "check-in") {
    mode = input.mode === "home" ? "HOME" : "OFFICE";
  } else {
    const today = await deps.db.attendance.findUnique({ where, select: { workMode: true } });
    mode = today?.workMode === "HOME" ? "HOME" : "OFFICE";
  }

  let place: { method: string; distanceM: number | null; accuracyM: number | null };
  if (mode === "HOME") {
    place = { method: "HOME", distanceM: null, accuracyM: null };
  } else {
    const qr = verifyQrToken(input.token, deps.qrSecret, deps.qrVersion);
    if (!qr.ok) {
      return qr.reason === "REPLACED"
        ? fail("QR_REPLACED", "That QR code has been replaced. Scan the new code posted in the office.")
        : fail("QR_INVALID", "That isn't the office attendance QR code. Scan the code posted in the office.");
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
    place = { method: "QR", distanceM: loc.distanceM, accuracyM: loc.accuracyM };
  }

  const phone = await checkPhone(deps.db, actor.id, input.device, now);
  if (!phone.ok) return phone;

  const checkInData = {
    checkInAt: now,
    checkInMethod: place.method,
    checkInDistanceM: place.distanceM,
    checkInAccuracyM: place.accuracyM,
    workMode: mode,
  };

  if (action === "check-in") {
    try {
      await deps.db.attendance.create({ data: { userId: actor.id, workDate, ...checkInData } });
      return { ok: true, action, at: now, mode };
    } catch (e) {
      if (!isUniqueViolation(e)) throw e;
    }
    // A row for today already exists. Fill the check-in only if it is still empty
    // (e.g. an admin cleared it); never touch the checkout here.
    const filled = await deps.db.attendance.updateMany({
      where: { userId: actor.id, workDate, checkInAt: null, checkOutAt: null },
      data: checkInData,
    });
    if (filled.count === 1) return { ok: true, action, at: now, mode };
    return fail("ALREADY_CHECKED_IN", "You have already checked in today.", 409);
  }

  // check-out: only today's row, only once, and only after a check-in. Done as one
  // conditional update so two simultaneous requests cannot both succeed.
  const updated = await deps.db.attendance.updateMany({
    where: { userId: actor.id, workDate, workMode: mode, checkInAt: { not: null }, checkOutAt: null },
    data: { checkOutAt: now, checkOutMethod: place.method, checkOutDistanceM: place.distanceM, checkOutAccuracyM: place.accuracyM },
  });
  if (updated.count === 1) return { ok: true, action, at: now, mode };

  const row = await deps.db.attendance.findUnique({ where, select: { checkInAt: true, checkOutAt: true } });
  if (row?.checkOutAt) return fail("ALREADY_CHECKED_OUT", "You have already checked out today.", 409);
  return fail("NOT_CHECKED_IN", "You haven't checked in today, so you can't check out.", 409);
}

/**
 * One phone per employee. The first successful scan links the phone to the account;
 * afterwards only that phone is accepted, and a phone linked to one employee cannot
 * be used for another. Refusals are recorded as alerts for the admin.
 */
async function checkPhone(db: Db, userId: string, device: unknown, now: Date): Promise<{ ok: true } | PunchFailure> {
  if (!isDeviceToken(device)) {
    return fail("BAD_REQUEST", "This browser couldn't be identified. Turn off private/incognito mode and try again.");
  }
  const deviceHash = hashDevice(device);
  const mismatch = async () => {
    await db.phoneAlert.create({ data: { userId, kind: "OTHER_PHONE" } });
    return fail(
      "PHONE_MISMATCH",
      "Your account is linked to a different phone. Check in from your own phone, or ask the admin to reset your phone if you changed it.",
      403,
    );
  };

  const user = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { deviceHash: true } });
  if (user.deviceHash === deviceHash) return { ok: true };
  if (user.deviceHash) return mismatch();

  // No phone linked yet: link this one, unless it already belongs to someone else.
  try {
    const linked = await db.user.updateMany({
      where: { id: userId, deviceHash: null },
      data: { deviceHash, deviceLinkedAt: now },
    });
    if (linked.count === 1) return { ok: true };
  } catch (e) {
    if (!isUniqueViolation(e)) throw e;
    const owner = await db.user.findUnique({ where: { deviceHash }, select: { id: true } });
    await db.phoneAlert.create({ data: { userId, kind: "PHONE_OF_OTHER_EMPLOYEE", phoneOwnerId: owner?.id ?? null } });
    return fail(
      "PHONE_TAKEN",
      "This phone is already linked to another employee. Everyone must check in on their own phone.",
      403,
    );
  }
  // Another request linked a phone at the same moment: accept only if it was this one.
  const again = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { deviceHash: true } });
  return again.deviceHash === deviceHash ? { ok: true } : mismatch();
}

function isUniqueViolation(e: unknown): boolean {
  return typeof e === "object" && e !== null && "code" in e && (e as { code: unknown }).code === "P2002";
}
