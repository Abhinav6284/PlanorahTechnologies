/* Which part of town each page looks at. Moving between pages is a ride from one to the other.
   Built on the server and handed to <Town>, so the page copy it reads stays out of the browser bundle. */
import { CAPABILITIES } from '@/lib/content/services';
import { INSIGHTS } from '@/lib/content/insights';
import { WORK } from '@/lib/content/work';
import type { Aim } from './scene';
import { STOPS, type Stop } from './path';

const near = (stop: Stop, by = 0, shot?: Aim['shot']): Aim => ({ u: STOPS[stop] + by, shot });

export const VIEWS: Record<string, Aim> = {
  '/services/': { u: 0.245, shot: { dist: 46, high: 25, look: 1, side: 0.62 } },
  '/industries/': near('software', 0.004, { dist: 36, high: 8, side: -0.3 }),
  '/industries/manufacturing/': near('software', 0.002),
  '/industries/retail/': near('web', 0.002),
  '/industries/healthcare/': near('ai', 0.006),
  '/industries/education/': near('consulting', 0.002),
  '/work/': near('cloud', 0.02, { dist: 34, high: 5, look: 9 }),
  '/about/': { u: 0.008, shot: { dist: 23, high: 3.2, look: 4.8, side: 0.14 } },
  '/insights/': { u: 0.5, shot: { dist: 40, high: 12, look: 4, side: 0.3 } },
  '/contact/': { u: 0.03, shot: { dist: 26, high: 4, look: 5, side: 0.3 } },
  '/privacy-policy/': { u: 0.25 }, '/terms/': { u: 0.25 },
  ...Object.fromEntries(CAPABILITIES.flatMap((c) => c.services.map((s, i) => [`/services/${s}/`, near(c.id as Stop, i * 0.006)]))),
  ...Object.fromEntries(WORK.map((w, i) => [`/work/${w.slug}/`, { u: [0.09, 0.67, 0.84, 0.45, 0.92, 0.2][i % 6] }])),
  ...Object.fromEntries(INSIGHTS.map((a, i) => [`/insights/${a.slug}/`, { u: [0.12, 0.3, 0.55, 0.75][i % 4], shot: { dist: 34, high: 7 } }])),
};
