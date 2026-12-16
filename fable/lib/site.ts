/* ══════════════════════════════════════════════════════════════
   BUSINESS DETAILS: edit here (or override with NEXT_PUBLIC_* env vars).
   Every contact detail below was already published on the previous site.
   Do not add a detail here that the business has not confirmed.
   ══════════════════════════════════════════════════════════════ */
// Each variable is read with a literal process.env.NEXT_PUBLIC_* expression: Next only inlines those into
// client bundles, so a dynamic process.env[key] lookup would silently fall back in the browser.
const env = (v: string | undefined, fallback: string) => (v && v.trim() ? v.trim() : fallback);

export const SITE = env(process.env.NEXT_PUBLIC_SITE_URL, 'https://www.planorahtechnologies.com').replace(/\/$/, '');
export const COMPANY = 'Planorah Technologies';
export const EMAIL = env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, 'planorahtechnologies@gmail.com');
export const WHATSAPP = env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, '917710223342'); // country code + number, digits only
export const PHONE = env(process.env.NEXT_PUBLIC_PHONE, '+91-77102-23342');
export const PHONE_HREF = 'tel:' + PHONE.replace(/[^+\d]/g, '');
export const PHONE_PRETTY = '+' + WHATSAPP.replace(/^(\d{2})(\d{5})(\d{5})$/, '$1 $2 $3');
export const INSTAGRAM = 'https://www.instagram.com/planorahtechnologies/';
export const ADDRESS = '14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007';
export const GA_ID = env(process.env.NEXT_PUBLIC_GA_ID, 'G-6SPV5MMPMT');
export const GTM_ID = env(process.env.NEXT_PUBLIC_GTM_ID, '');
export const SEARCH_CONSOLE_TOKEN = env(process.env.NEXT_PUBLIC_GSC_VERIFICATION, '');

/**
 * Set to true only once the address and opening hours above are confirmed for public
 * listing (for example, they match a verified Google Business Profile). While false, the
 * structured data describes an Organization and leaves out LocalBusiness, address and hours.
 */
export const LOCATION_VERIFIED = env(process.env.NEXT_PUBLIC_LOCATION_VERIFIED, 'false') === 'true';

const MAPQ = '14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007';
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPQ}`;

/** A WhatsApp link that opens a chat with Planorah, optionally with a message written. */
export function waLink(text?: string) {
  return 'https://wa.me/' + WHATSAPP + (text ? '?text=' + encodeURIComponent(text) : '');
}
export const WA_DISCUSS = waLink(`Hello ${COMPANY}, I would like to discuss a project.`);

/* ── Pricing: indicative starting points supplied by the business. Nothing else is priced. ── */
export const PRICING = {
  website: 15000,          // professional websites
  software: 50000,         // CRM, custom software and mobile applications
  googleBusiness: 10000,   // Google Business Profile services
} as const;
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/industries/', label: 'Industries' },
  { href: '/work/', label: 'Work' },
  { href: '/insights/', label: 'Insights' },
  { href: '/about/', label: 'About' },
];

/** Languages the team works in, and where it meets clients in person (from the previous About page). */
export const LANGUAGES = ['English', 'Hindi', 'Punjabi'];
export const IN_PERSON = ['Ludhiana', 'Jalandhar', 'Amritsar'];

/** "A, B and C" */
export const listOf = (a: string[]) => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

/** Lower-cases the first letter for use mid-sentence, leaving acronyms (AI, CRM, SEO) intact. */
export const lcFirst = (t: string) => (/^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
