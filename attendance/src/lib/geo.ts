import type { OfficeConfig } from "./config";

export type LocationInput = { latitude: unknown; longitude: unknown; accuracy: unknown };

export type LocationCheck =
  | { ok: true; distanceM: number; accuracyM: number }
  | { ok: false; reason: "INVALID_LOCATION" }
  | { ok: false; reason: "INACCURATE"; accuracyM: number; maxAccuracyM: number }
  | { ok: false; reason: "OUTSIDE"; distanceM: number; radiusM: number };

/** Great-circle distance in metres (haversine). */
export function distanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371008.8;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}

/**
 * Validates the reported position and decides whether it is inside the office radius.
 * Only the result (rounded distance and accuracy) is kept; the coordinates are not.
 */
export function checkLocation(input: LocationInput, office: OfficeConfig): LocationCheck {
  const { latitude, longitude, accuracy } = input;
  if (
    typeof latitude !== "number" || typeof longitude !== "number" || typeof accuracy !== "number" ||
    !Number.isFinite(latitude) || !Number.isFinite(longitude) || !Number.isFinite(accuracy) ||
    latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180 ||
    accuracy <= 0 || accuracy > 100000
  ) {
    return { ok: false, reason: "INVALID_LOCATION" };
  }
  if (accuracy > office.maxAccuracyM) {
    return { ok: false, reason: "INACCURATE", accuracyM: Math.round(accuracy), maxAccuracyM: office.maxAccuracyM };
  }
  const d = distanceMeters(office.latitude, office.longitude, latitude, longitude);
  if (d > office.radiusM) {
    return { ok: false, reason: "OUTSIDE", distanceM: Math.round(d), radiusM: office.radiusM };
  }
  return { ok: true, distanceM: Math.round(d), accuracyM: Math.round(accuracy) };
}
