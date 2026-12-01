import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

const ROUTES: [string, number][] = [
  ["/", 1.0],
  ["/services/", 0.9],
  ["/services/crm/", 0.9],
  ["/services/google/", 0.9],
  ["/services/integrations/", 0.9],
  ["/services/mobile/", 0.9],
  ["/services/tv/", 0.9],
  ["/services/websites/", 0.9],
  ["/about/", 0.7],
  ["/blog/", 0.8],
  ["/blog/excel-tally-to-crm-guide/", 0.8],
  ["/blog/google-maps-business-profile-punjab/", 0.8],
  ["/blog/website-cost-ludhiana-punjab/", 0.8],
  ["/blog/website-or-mobile-app/", 0.8],
  ["/contact/", 0.8],
  ["/faq/", 0.7],
  ["/privacy/", 0.3],
  ["/process/", 0.7],
  ["/punjab/", 0.9],
  ["/terms/", 0.3],
  ["/work/", 0.8],
  // Planorah Security (built from ../security, served under /security/)
  ["/security/", 0.9],
  ["/security/solutions/", 0.8],
  ["/security/dpdp/", 0.8],
  ["/security/industries/", 0.7],
  ["/security/about/", 0.6],
  ["/security/contact/", 0.7],
  ["/security/readiness-check/", 0.7],
  ["/security/privacy/", 0.3],
  ["/security/terms/", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(([path, priority]) => ({ url: SITE + path, lastModified, priority }));
}
