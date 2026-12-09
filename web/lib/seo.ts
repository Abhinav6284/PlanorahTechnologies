import type { Metadata } from 'next';
import { SITE, COMPANY, EMAIL, PHONE, INSTAGRAM, CITIES, SERVICES } from './site';

const OG_IMAGE = '/assets/og.jpg';
const BUSINESS_ID = SITE + '/#business';

export type PageInfo = {
  path: string;            // '/services/websites/'
  title: string;
  description: string;
  image?: string;          // '/assets/img/x.jpg' — articles use their own picture
  noindex?: boolean;
  article?: { date: string; modified?: string; section?: string; keywords?: string; headline: string; words?: number };
  service?: { name: string; minPrice?: number; maxPrice?: number };
};

export const url = (path: string) => SITE + path;

/** Title, description, canonical, robots and sharing tags for one page. */
export function pageMeta(p: PageInfo): Metadata {
  const image = p.image ?? OG_IMAGE;
  return {
    title: { absolute: p.title },
    description: p.description,
    ...(p.noindex ? {} : { alternates: { canonical: url(p.path) } }),
    robots: p.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: {
      type: p.article ? 'article' : 'website',
      siteName: COMPANY,
      locale: 'en_IN',
      title: p.title,
      description: p.description,
      url: url(p.path),
      images: [{ url: image, alt: 'Planorah Technologies — websites, apps and software from Ludhiana, Punjab' }],
      ...(p.article ? { publishedTime: p.article.date, modifiedTime: p.article.modified ?? p.article.date } : {}),
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [image] },
    other: { 'geo.region': 'IN-PB', 'geo.placename': 'Ludhiana, Punjab' },
  };
}

/** The business: on every page. */
export function business() {
  return {
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: COMPANY,
    alternateName: 'Planorah',
    description: 'Software studio in Ludhiana, Punjab building websites, Android and iOS apps, TV apps, CRM and custom software for businesses across Punjab and India.',
    url: SITE + '/',
    logo: SITE + '/assets/logo.png',
    image: SITE + OG_IMAGE,
    email: EMAIL,
    telephone: PHONE,
    priceRange: '₹40,000+',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Bank transfer, UPI',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14726/L, Karamsar Colony, New Subhash Nagar',
      addressLocality: 'Ludhiana',
      addressRegion: 'Punjab',
      postalCode: '141007',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'State', name: 'Punjab' },
      ...CITIES.map((c) => ({ '@type': 'City', name: c })),
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00', closes: '19:00',
    }],
    contactPoint: [{
      '@type': 'ContactPoint', telephone: PHONE, email: EMAIL, contactType: 'sales',
      areaServed: 'IN', availableLanguage: ['English', 'Hindi', 'Punjabi'],
    }],
    knowsLanguage: ['en', 'hi', 'pa'],
    sameAs: [INSTAGRAM],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software development services',
      itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: url(s.path) } })),
    },
  };
}

/** The page itself, plus the service or article it describes. */
export function pageGraph(p: PageInfo) {
  const nodes: Record<string, unknown>[] = [];
  if (p.path === '/') {
    nodes.push({ '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: COMPANY, inLanguage: 'en-IN', publisher: { '@id': BUSINESS_ID } });
  }
  nodes.push({
    '@type': 'WebPage', '@id': url(p.path) + '#page', url: url(p.path), name: p.title, description: p.description,
    inLanguage: 'en-IN', isPartOf: { '@id': SITE + '/#website' }, about: { '@id': BUSINESS_ID },
    primaryImageOfPage: SITE + (p.image ?? OG_IMAGE),
  });
  if (p.service) {
    nodes.push({
      '@type': 'Service', name: p.service.name, serviceType: p.service.name, url: url(p.path), description: p.description,
      provider: { '@id': BUSINESS_ID },
      areaServed: [{ '@type': 'State', name: 'Punjab' }, { '@type': 'Country', name: 'India' }],
      ...(p.service.minPrice ? { offers: { '@type': 'Offer', priceCurrency: 'INR', priceSpecification: {
        '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: p.service.minPrice, maxPrice: p.service.maxPrice } } } : {}),
    });
  }
  if (p.article) {
    nodes.push({
      '@type': 'BlogPosting', headline: p.article.headline, description: p.description, url: url(p.path),
      mainEntityOfPage: url(p.path) + '#page', image: SITE + (p.image ?? OG_IMAGE),
      datePublished: p.article.date, dateModified: p.article.modified ?? p.article.date, inLanguage: 'en-IN',
      articleSection: p.article.section, keywords: p.article.keywords, wordCount: p.article.words,
      author: { '@id': BUSINESS_ID }, publisher: { '@id': BUSINESS_ID },
    });
  }
  return nodes;
}
