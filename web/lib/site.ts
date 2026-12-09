/* ══════════════════════════════════════════════
   EDIT THIS — the business details used across the site
   ══════════════════════════════════════════════ */
export const SITE = 'https://www.planorahtechnologies.com';
export const COMPANY = 'Planorah Technologies';
export const EMAIL = 'planorahtechnologies@gmail.com';
export const WHATSAPP = '917710223342'; // country code + number, digits only
export const PHONE = '+91-77102-23342';
export const PHONE_PRETTY = '+' + WHATSAPP.replace(/^(\d{2})(\d{5})(\d{5})$/, '$1 $2 $3');
export const INSTAGRAM = 'https://www.instagram.com/planorahtechnologies/';
export const ADDRESS = '14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007';
export const GA_ID = 'G-6SPV5MMPMT';

const MAPQ = '14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007';
export const MAP_EMBED = `https://maps.google.com/maps?q=${MAPQ}&z=16&output=embed`;
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAPQ}`;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPQ}`;

/** A WhatsApp link that opens a chat with Planorah, optionally with a message written. */
export function waLink(text?: string) {
  return 'https://wa.me/' + WHATSAPP + (text ? '?text=' + encodeURIComponent(text) : '');
}
export const WA_DISCUSS = waLink(`Hello ${COMPANY}, I would like to discuss a project.`);
export const WA_ENQUIRY = waLink(`Hello ${COMPANY}, I have an enquiry.`);

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/process/', label: 'Process' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];

export const FOOTER_SERVICES = [
  { href: '/services/websites/', label: 'Websites' },
  { href: '/services/crm/', label: 'CRM' },
  { href: '/services/mobile/', label: 'Mobile apps' },
  { href: '/services/tv/', label: 'TV apps' },
  { href: '/services/google/', label: 'Google' },
  { href: '/services/integrations/', label: 'Integrations' },
  // A separate app (../security) served under /security/, so the footer links it with a plain <a>.
  { href: '/security/', label: 'Security & DPDP' },
];

export const FOOTER_STUDIO = [
  { href: '/work/', label: 'Work' },
  { href: '/process/', label: 'Process' },
  { href: '/about/', label: 'About' },
  { href: '/punjab/', label: 'Across Punjab' },
  { href: '/blog/', label: 'Blog' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];

/** Cities served from the Ludhiana studio (used in the structured data). */
export const CITIES = ['Ludhiana', 'Jalandhar', 'Amritsar', 'Patiala', 'Mohali', 'Chandigarh', 'Bathinda', 'Khanna',
  'Phagwara', 'Hoshiarpur', 'Moga', 'Kapurthala', 'Firozpur', 'Pathankot', 'Sangrur', 'Barnala'];

export const SERVICES = [
  { name: 'Website design & development', path: '/services/websites/' },
  { name: 'CRM & custom software development', path: '/services/crm/' },
  { name: 'Android & iOS app development', path: '/services/mobile/' },
  { name: 'TV app development', path: '/services/tv/' },
  { name: 'Google Business Profile & local SEO', path: '/services/google/' },
  { name: 'Software integrations & automation', path: '/services/integrations/' },
];
