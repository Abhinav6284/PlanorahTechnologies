/* ══════════════════════════════════════════════════════════════
   INSIGHTS. The list behind /insights/, the sitemap and related links. The four guides below have their own
   page in app/insights/<slug>/page.tsx; newer ones are written in articles.ts and added here by themselves.
   ══════════════════════════════════════════════════════════════ */
import { ARTICLES, wordsIn } from './articles';

export type Insight = { slug: string; title: string; summary: string; date: string; section: string; minutes: number; image: { src: string; alt: string; w: number; h: number }; services: string[] };

export const INSIGHTS: Insight[] = [
  {
    slug: 'website-cost-ludhiana-punjab', title: 'How much does a website cost in Ludhiana and Punjab?',
    summary: 'What goes into a business website, an online store and a landing page, what moves the price, and what you keep paying after launch.',
    date: '2026-11-19', section: 'Websites', minutes: 7,
    image: { src: '/assets/img/programmer-writing-code-with-unit-tests', alt: 'A developer writing and testing code at a desktop computer', w: 1404, h: 936 },
    services: ['website-development', 'ecommerce-development'],
  },
  {
    slug: 'website-or-mobile-app', title: 'Website or mobile app: what does your business need first?',
    summary: 'An app sounds bigger, but for most businesses a website comes first. How to tell which one yours needs, with a five-question checklist.',
    date: '2026-11-19', section: 'Apps', minutes: 6,
    image: { src: '/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini', alt: 'A hand holding a phone showing a folder of apps', w: 1600, h: 1067 },
    services: ['mobile-app-development', 'website-development'],
  },
  {
    slug: 'excel-tally-to-crm-guide', title: 'From Excel and Tally to a CRM: a practical guide',
    summary: 'When to move the business off spreadsheets and registers, how a CRM works alongside Tally, and how old data is moved across safely.',
    date: '2026-11-19', section: 'Business software', minutes: 7,
    image: { src: '/assets/img/cashier-handing-receipt', alt: 'A cashier handing a receipt to a customer across a shop counter', w: 1600, h: 1126 },
    services: ['crm-development', 'custom-software-development'],
  },
  {
    slug: 'google-maps-business-profile-punjab', title: 'How to get your business on Google Maps in Punjab',
    summary: 'Create and verify your Google Business Profile, put the pin on your real door, and show up when nearby customers search.',
    date: '2026-11-19', section: 'Google presence', minutes: 6,
    image: { src: '/assets/img/smartphone-with-navigation-map-app', alt: 'A smartphone showing a navigation map', w: 1600, h: 1200 },
    services: ['google-business-profile'],
  },
  ...ARTICLES.map((a) => ({ slug: a.slug, title: a.title, summary: a.summary, date: a.date, section: a.section, minutes: Math.ceil(wordsIn(a) / 190), image: a.image, services: a.services })),
];
