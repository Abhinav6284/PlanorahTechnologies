/* The dropdown menus, built from the same content as the pages. Used by the layout (server side only). */
import type { Menu } from '@/components/Header';
import { CAPABILITIES, serviceBySlug } from './services';
import { INDUSTRIES } from './industries';
import { INSIGHTS } from './insights';
import { inr } from '@/lib/site';

const SHORT: Record<string, string> = {
  'website-development': 'Business websites that bring enquiries',
  'ecommerce-development': 'Online stores with payments and orders',
  'crm-development': 'Leads, follow-ups and customers in one place',
  'custom-software-development': 'Orders, stock, billing and operations',
  'mobile-app-development': 'Android and iOS apps',
  'tv-app-development': 'Android TV, Apple TV and LG webOS',
  'ai-automation': 'Data entry, documents and reports',
  'ai-voice-agents': 'Answer calls and take bookings',
  'whatsapp-automation': 'Replies, order updates and reminders',
  'google-business-profile': 'Be found on Google Maps and Search',
  'ai-agents': 'Agents and chatbots that know your business',
  'cloud-devops': 'Hosting, releases, monitoring and backups',
  'digital-marketing': 'SEO, social media, ads and reels',
  'technology-consulting': 'AI strategy, MVPs and modernisation',
};
export const shortLine = (slug: string) => SHORT[slug];

/** A few guides for the menu; the rest are one click away on /insights/. */
const MENU_GUIDES = ['website-cost-ludhiana-punjab', 'how-to-choose-website-company-ludhiana', 'custom-crm-cost-india', 'mobile-app-cost-india', 'seo-or-google-ads-local-business'];

export const MENUS: Menu[] = [
  {
    label: 'Services', match: '/services/', all: { href: '/services/', label: 'All services and prices' },
    groups: CAPABILITIES.map((c) => ({
      title: c.short,
      items: [...c.services.map((slug) => {
        const s = serviceBySlug(slug)!;
        return { href: `/services/${slug}/`, label: s.name, text: SHORT[slug] + (s.priceFrom ? `. From ${inr(s.priceFrom)}` : '') };
      }), ...(c.link ? [c.link] : [])],
    })),
  },
  {
    label: 'Industries', match: '/industries/', all: { href: '/industries/', label: 'All industries' },
    groups: [{ title: 'Who we work with', items: INDUSTRIES.map((i) => ({ href: i.page ? `/industries/${i.slug}/` : `/industries/#${i.slug}`, label: i.name })) }],
  },
  {
    label: 'Products', match: '/work/', all: { href: '/work/', label: 'All work' },
    groups: [{ title: 'Built by Planorah', items: [
      { href: '/#product-attendance', label: 'Planorah Attendance', text: 'Staff check-in with an office QR code' },
      { href: '/#product-review-qr', label: 'Review QR', text: 'Helps shop customers write a Google review' },
      { href: '/#product-security', label: 'Planorah Security', text: 'Privacy and DPDP readiness' },
    ] }],
  },
  {
    label: 'Resources', match: '/insights/', all: { href: '/insights/', label: 'All guides' },
    groups: [
      { title: 'Guides', items: INSIGHTS.filter((a) => MENU_GUIDES.includes(a.slug)).map((a) => ({ href: `/insights/${a.slug}/`, label: a.title })) },
      { title: 'Company', items: [
        { href: '/about/', label: 'About' }, { href: '/#process', label: 'How a project runs' },
        { href: '/contact/#faq', label: 'Questions and answers' }, { href: '/contact/', label: 'Contact' },
      ] },
    ],
  },
];
