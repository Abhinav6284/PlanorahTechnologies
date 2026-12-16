/**
 * The road. It runs round the middle of the Planorah mark: a square turned 45 degrees with rounded corners.
 * u goes from 0 to 1 round the whole town, starting at the bottom corner and heading for the right one.
 * One unit is about the length of a stride; the mark is drawn at K units per SVG unit, centred on (256, 261).
 */
export const K = 0.45;
export const H = 61.7, R = 24.8;      // half side and corner radius of the road's centre line
export const EDGE = 22.9;             // from the road to the outer shore
const ARC = (Math.PI / 2) * R, STR = 2 * (H - R), QUARTER = ARC + STR;
export const LEN = 4 * QUARTER;

/** Position and outward heading on the road at u, `out` units towards the outer shore (negative: towards the middle). */
export function at(u: number, out = 0) {
  let s = (((u % 1) + 1) % 1) * LEN + ARC / 2; if (s >= LEN) s -= LEN;
  const q = Math.floor(s / QUARTER), r = s - q * QUARTER, corner = (q * Math.PI) / 2, k = (H - R) * Math.SQRT2;
  const a = r < ARC ? corner - Math.PI / 4 + r / R : corner + Math.PI / 4;
  const t = Math.max(0, r - ARC), rr = R + out;
  return { x: k * Math.sin(corner) + rr * Math.sin(a) + t * Math.cos(a), z: k * Math.cos(corner) + rr * Math.cos(a) - t * Math.sin(a), a };
}

/** Where each chapter happens, in the order the day passes. Two on each side of the mark. */
export const STOPS = { web: 0.085, software: 0.165, automation: 0.335, cloud: 0.415, security: 0.585, ai: 0.665, growth: 0.835, consulting: 0.915 } as const;
export type Stop = keyof typeof STOPS;

/** Colour runs a little ahead of the bicycle, and spreads over the whole street where it stops. Never runs backwards as u grows. */
export function inkAt(u: number) {
  let f = u + 4 / LEN;
  for (const s of [0, ...Object.values(STOPS)]) { const k = Math.min(1, Math.max(0, (u * LEN - (s * LEN - 9)) / 9)); if (k > 0) f = Math.max(f, s + (-5 + (s ? 25 : 13) * k * k * (3 - 2 * k)) / LEN); }
  return f;
}
