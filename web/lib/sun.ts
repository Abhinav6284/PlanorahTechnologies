/**
 * The site's light follows the real sun over Ludhiana: gold in the morning, deep orange at dusk, a dim teal glow at night.
 * Solar position from the NOAA approximation (good to well under a degree, plenty for a colour).
 * `?sun=HH` on any page previews that hour in Ludhiana (IST), for checking the look.
 */
const LAT = 30.901, LON = 75.857;
const RAD = Math.PI / 180;

type RGB = [number, number, number];
export type Sun = { el: number; phase: string; c1: RGB; c2: RGB; glow: number; lift: number };

/** Elevation of the sun above the horizon in degrees, and whether it is before solar noon. */
export function sunElevation(d: Date) {
  const doy = Math.floor((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5);
  const g = (2 * Math.PI / 365) * (doy - 1 + (d.getUTCHours() - 12) / 24);
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g)
    - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const tst = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60 + eqt + 4 * LON; // true solar time, minutes
  const ha = (tst / 4 - 180) * RAD;
  const cosZ = Math.sin(LAT * RAD) * Math.sin(decl) + Math.cos(LAT * RAD) * Math.cos(decl) * Math.cos(ha);
  const noon = (((tst % 1440) + 1440) % 1440) - 720; // minutes from solar noon
  return { el: 90 - Math.acos(Math.min(1, Math.max(-1, cosZ))) / RAD, noon };
}

const NIGHT: [RGB, RGB] = [[0.2, 0.6, 0.58], [1, 0.42, 0.075]];
const LOW: [RGB, RGB] = [[1, 0.32, 0.05], [1, 0.58, 0.15]];
const DAY: [RGB, RGB] = [[1, 0.42, 0.075], [1, 0.76, 0.2]];
const NOON: [RGB, RGB] = [[1, 0.46, 0.1], [1, 0.72, 0.24]];
const c01 = (t: number) => Math.min(1, Math.max(0, t));
const mix = (a: RGB, b: RGB, t: number) => a.map((v, i) => v + (b[i] - v) * t) as RGB;
const pair = (a: [RGB, RGB], b: [RGB, RGB], t: number): [RGB, RGB] => [mix(a[0], b[0], t), mix(a[1], b[1], t)];

export function sunLight(d: Date): Sun {
  const { el, noon } = sunElevation(d);
  let c: [RGB, RGB], glow = 1;
  if (el < -6) { c = NIGHT; glow = 0.55; }
  else if (el < 4) { const t = (el + 6) / 10; c = pair(NIGHT, LOW, t); glow = 0.55 + 0.45 * t; }
  else if (el < 20) c = pair(LOW, DAY, (el - 4) / 16);
  else c = pair(DAY, NOON, c01((el - 20) / 30));
  const am = noon < 0;
  const phase = el < -6 ? 'night' : el < 6 ? (am ? 'dawn' : 'evening') : Math.abs(noon) < 60 ? 'midday' : am ? 'morning' : el < 15 ? 'evening' : 'afternoon';
  return { el, phase, c1: c[0], c2: c[1], glow, lift: Math.max(-0.2, Math.min(0.1, el / 300)) };
}

/** The sun now, or at ?sun=HH (IST) when the address asks for it. Browser only. */
export function sunNow(): Sun {
  const q = /[?&]sun=(\d{1,2})/.exec(location.search);
  if (!q) return sunLight(new Date());
  const d = new Date(); // that hour today in Ludhiana, which is UTC+5:30
  d.setUTCHours(Number(q[1]) - 5, -30, 0, 0);
  return sunLight(d);
}
