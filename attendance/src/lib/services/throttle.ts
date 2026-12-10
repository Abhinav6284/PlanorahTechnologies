import type { Db } from "../db";

/** After 5 failed sign-ins for a username within 15 minutes, lock it for 15 minutes. */
const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const LOCK_MS = 15 * 60 * 1000;

export async function isLocked(db: Db, key: string, now = new Date()): Promise<boolean> {
  const row = await db.loginThrottle.findUnique({ where: { key } });
  return !!row?.lockedUntil && row.lockedUntil > now;
}

export async function recordFailure(db: Db, key: string, now = new Date()) {
  const row = await db.loginThrottle.findUnique({ where: { key } });
  const fresh = !row || now.getTime() - row.windowStart.getTime() > WINDOW_MS;
  const failures = fresh ? 1 : row.failures + 1;
  const lockedUntil = failures >= MAX_FAILURES ? new Date(now.getTime() + LOCK_MS) : null;
  await db.loginThrottle.upsert({
    where: { key },
    create: { key, failures, windowStart: now, lockedUntil },
    update: { failures, windowStart: fresh ? now : row.windowStart, lockedUntil },
  });
}

export async function clearFailures(db: Db, key: string) {
  await db.loginThrottle.deleteMany({ where: { key } });
}
