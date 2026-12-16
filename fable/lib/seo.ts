import type { Metadata } from 'next';
import { SITE, COMPANY, EMAIL, PHONE, INSTAGRAM, LOCATION_VERIFIED, LANGUAGES } from './site';

const OG_IMAGE = '/assets/og-home.jpg';
const ORG_ID = SITE + '/#organization';

export type PageInfo = {
  path: string;            // '/services/website-development/'
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
  article?: { date: string; modified?: string; section?: string; keywords?: string; headline: string; words?: number };
  service?: { name: string; minPrice?: number };
};

export const url = (path: string) => SITE + path;

/** Title, description, canonical, robots and sharing tags for one page. */
export function pageMeta(p: PageInfo): Metadata {
  const image = p.image ?? OG_IMAGE;
  return {
    title: { absolute: p.title },
    description: p.description,
    ...(p.noindex ? {} : { alternates: { canonical: url(p.path) } }),
    robots: p.noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: {
      type: p.article ? 'article' : 'website', siteName: COMPANY, locale: 'en_IN', title: p.title, description: p.description, url: url(p.path),
      images: [{ url: image, width: 1200, height: 630, alt: 'Planorah Technologies: websites, apps and software for growing businesses' }],
      ...(p.article ? { publishedTime: p.article.date, modifiedTime: p.article.modified ?? p.article.date } : {}),
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [image] },
  };
}

/**
 * The company, on every page. An Organization by default; it becomes a LocalBusiness (with address and
 * hours) only when LOCATION_VERIFIED is true in lib/site.ts. No ratings, reviews or price claims.
 */
export function organization() {
  const base = {
    '@id': ORG_ID, name: COMPANY, alternateName: 'Planorah', url: SITE + '/', logo: SITE + '/assets/logo.png', image: SITE + OG_IMAGE,
    description: 'Planorah Technologies builds websites, custom CRM and business software, mobile apps and AI-powered automation for businesses in India.',
    email: EMAIL, telephone: PHONE, sameAs: [INSTAGRAM],
    contactPoint: [{ '@type': 'ContactPoint', telephone: PHONE, email: EMAIL, contactType: 'sales', areaServed: 'IN', availableLanguage: LANGUAGES }],
  };
  if (!LOCATION_VERIFIED) return { '@type': 'Organization', ...base };
  return {
    '@type': ['Organization', 'ProfessionalService'], ...base,
    address: { '@type': 'PostalAddress', streetAddress: '14726/L, Karamsar Colony, New Subhash Nagar', addressLocality: 'Ludhiana', addressRegion: 'Punjab', postalCode: '141007', addressCountry: 'IN' },
  };
}

export function website() {
  return { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: COMPANY, inLanguage: 'en-IN', publisher: { '@id': ORG_ID } };
}

/** The page itself, plus the service or article it describes. */
export function pageGraph(p: PageInfo) {
  const nodes: Record<string, unknown>[] = [{
    '@type': 'WebPage', '@id': url(p.path) + '#page', url: url(p.path), name: p.title, description: p.description,
    inLanguage: 'en-IN', isPartOf: { '@id': SITE + '/#website' }, about: { '@id': ORG_ID },
  }];
  if (p.service) {
    nodes.push({
      '@type': 'Service', name: p.service.name, serviceType: p.service.name, url: url(p.path), description: p.description,
      provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'India' },
      ...(p.service.minPrice ? { offers: { '@type': 'Offer', priceCurrency: 'INR', priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: p.service.minPrice } } } : {}),
    });
  }
  if (p.article) {
    nodes.push({
      '@type': 'Article', headline: p.article.headline, description: p.description, url: url(p.path),
      mainEntityOfPage: url(p.path) + '#page', image: SITE + (p.image ?? OG_IMAGE),
      datePublished: p.article.date, dateModified: p.article.modified ?? p.article.date, inLanguage: 'en-IN',
      articleSection: p.article.section, keywords: p.article.keywords, wordCount: p.article.words,
      author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID },
    });
  }
  return nodes;
}
