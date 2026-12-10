/**
 * Server-only settings read from environment variables.
 * Office location and limits are read on each call so they are easy to change
 * (edit the variable, redeploy) and easy to override in tests.
 */
export type OfficeConfig = {
  latitude: number;
  longitude: number;
  /** Allowed distance from the office point, in metres. */
  radiusM: number;
  /** Largest reported GPS uncertainty we accept, in metres. */
  maxAccuracyM: number;
};

function num(name: string, fallback?: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === "") {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing environment variable ${name}`);
  }
  const n = Number(raw);
  if (!Number.isFinite(n)) throw new Error(`Environment variable ${name} must be a number`);
  return n;
}

export function getOfficeConfig(): OfficeConfig {
  const latitude = num("OFFICE_LATITUDE");
  const longitude = num("OFFICE_LONGITUDE");
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    throw new Error("OFFICE_LATITUDE / OFFICE_LONGITUDE are out of range");
  }
  return {
    latitude,
    longitude,
    radiusM: num("OFFICE_RADIUS_METERS", 100),
    maxAccuracyM: num("MAX_LOCATION_ACCURACY_METERS", 50),
  };
}

export function getQrSecret(): string {
  const secret = process.env.QR_SIGNING_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("QR_SIGNING_SECRET must be set to at least 32 characters");
  }
  return secret;
}

/** How long a displayed office QR stays valid. */
export const QR_TTL_SECONDS = 30;
/** The office screen swaps to a new code this often, so a scanned code always has time left. */
export const QR_REFRESH_SECONDS = 20;
