import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { SERVICES } from '@/lib/content/services';
import { INDUSTRIES } from '@/lib/content/industries';
import { WORK } from '@/lib/content/work';
import { INSIGHTS } from '@/lib/content/insights';

export const dynamic = 'force-static';

/** Built from the content files, so a new service, industry, project or article is listed automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const e = (path: string, priority: number, lastModified: Date = now) => ({ url: SITE + path, lastModified, priority });
  return [
    e('/', 1.0),
    e('/services/', 0.9),
    ...SERVICES.map((s) => e(`/services/${s.slug}/`, 0.9)),
    e('/industries/', 0.7),
    ...INDUSTRIES.filter((i) => i.page).map((i) => e(`/industries/${i.slug}/`, 0.8)),
    e('/work/', 0.7),
    ...WORK.map((c) => e(`/work/${c.slug}/`, 0.6)),
    e('/insights/', 0.7),
    ...INSIGHTS.map((a) => e(`/insights/${a.slug}/`, 0.7, new Date(a.date))),
    e('/about/', 0.6),
    e('/contact/', 0.8),
    e('/privacy-policy/', 0.2),
    e('/terms/', 0.2),
  ];
}
