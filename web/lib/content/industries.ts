/* ══════════════════════════════════════════════════════════════
   INDUSTRIES. Four have their own page (/industries/<slug>/); two are covered on the index
   only, to avoid thin doorway pages. Add `page: true` once there is real depth to write.
   ══════════════════════════════════════════════════════════════ */
export type Industry = {
  slug: string;
  name: string;
  short: string;
  page: boolean;
  meta?: { title: string; description: string };
  h1?: string;
  lead: string;
  image?: { src: string; alt: string; w: number; h: number };
  problems: { title: string; text: string }[];
  solutions: { service: string; text: string }[];
  questions?: { q: string; a: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'manufacturing', name: 'Manufacturers and exporters', short: 'Manufacturing', page: true,
    meta: {
      title: 'Software Development for Manufacturers & Exporters | Planorah Technologies',
      description: 'Websites that win export enquiries, CRMs for dealer and buyer follow-up, and custom software for inventory, production and dispatch. Built in Ludhiana for manufacturers.',
    },
    h1: 'Technology for businesses that make things.',
    lead: 'Ludhiana is a manufacturing city, and manufacturers have specific problems: buyers who research suppliers online, dealers who reorder by phone, and production data that lives in registers.',
    problems: [
      { title: 'Buyers cannot evaluate you online', text: 'International and domestic buyers shortlist suppliers from their websites. A site without clear product ranges, specifications and capabilities loses the enquiry before it starts.' },
      { title: 'Dealer and buyer follow-ups slip', text: 'Quotations, samples and repeat orders are tracked in email threads and phone calls, so opportunities go cold.' },
      { title: 'Production and stock in registers', text: 'Raw material, work in progress and finished goods are counted by hand, and the owner finds out about a shortage when it is already a problem.' },
    ],
    solutions: [
      { service: 'website-development', text: 'A product-led website with specifications, certifications and an enquiry flow designed for buyers.' },
      { service: 'crm-development', text: 'A CRM for enquiries, quotations, samples and dealer follow-ups.' },
      { service: 'custom-software-development', text: 'Inventory, production and dispatch modules that replace the registers.' },
      { service: 'ai-automation', text: 'Automated entry of purchase orders and documents, with a person confirming.' },
    ],
    questions: [
      { q: 'Can the website support export buyers?', a: 'Yes. We structure product pages the way buyers compare suppliers, and can add multiple languages or currencies where you need them.' },
      { q: 'Do we need a full ERP?', a: 'Often not at first. Most manufacturers get more value from one or two well-built modules (usually inventory or dispatch) than from a large system nobody adopts.' },
    ],
  },
  {
    slug: 'retail', name: 'Local businesses and retailers', short: 'Retail', page: true,
    meta: {
      title: 'Websites, E-commerce & Software for Retailers | Planorah Technologies',
      description: 'Google Business Profile, online stores, WhatsApp ordering and stock software for shops and retail chains. Technology for local businesses from Planorah, Ludhiana.',
    },
    h1: 'Bring local customers in, and keep them coming back.',
    lead: 'For a shop or showroom, being found nearby, answering quickly and keeping stock accurate matter more than anything else on the internet.',
    image: { src: '/assets/img/cashier-handing-receipt', alt: 'A cashier handing a receipt to a customer across a shop counter', w: 1600, h: 1126 },
    problems: [
      { title: 'Not found on Maps', text: 'Customers search “near me” and choose whoever has the complete, accurate listing.' },
      { title: 'Orders by WhatsApp, tracked nowhere', text: 'Repeat customers message their orders, and some messages are missed in a busy day.' },
      { title: 'Stock that does not match', text: 'The website, the counter and the godown each have a different number.' },
    ],
    solutions: [
      { service: 'google-business-profile', text: 'A complete, accurate profile linked to your website and WhatsApp.' },
      { service: 'ecommerce-development', text: 'An online store that shares stock and prices with the shop.' },
      { service: 'whatsapp-automation', text: 'Order confirmations, updates and first replies sent automatically.' },
      { service: 'custom-software-development', text: 'Stock and billing tools that keep every channel in agreement.' },
    ],
  },
  {
    slug: 'healthcare', name: 'Healthcare and wellness', short: 'Healthcare', page: true,
    meta: {
      title: 'Clinic Software, Booking & WhatsApp Reminders | Planorah Technologies',
      description: 'Appointment booking, patient CRM, WhatsApp reminders and AI call answering for clinics, diagnostic centres and wellness businesses. Built by Planorah Technologies.',
    },
    h1: 'Less time on the phone, more time with patients.',
    lead: 'Clinics and wellness businesses lose time to booking calls, reminders and paperwork. Most of it can be handled by systems that patients find easier too.',
    image: { src: '/assets/img/doctor-reviews-patient-information-on-tablet-in', alt: 'A doctor reviewing patient information on a tablet', w: 1600, h: 1067 },
    problems: [
      { title: 'Reception overloaded with calls', text: 'Booking and timing questions take up reception time, and calls are missed in busy hours.' },
      { title: 'No-shows', text: 'Appointments are forgotten, and slots go empty.' },
      { title: 'Records in several places', text: 'Patient history, bookings and billing do not connect.' },
    ],
    solutions: [
      { service: 'crm-development', text: 'Bookings and patient history in one system, with role-based access.' },
      { service: 'whatsapp-automation', text: 'Confirmations and reminders on WhatsApp, with rescheduling in the chat.' },
      { service: 'ai-voice-agents', text: 'Routine calls and after-hours bookings answered, with handover to staff.' },
      { service: 'website-development', text: 'A clear website with services, doctors, timings and online booking.' },
    ],
    questions: [
      { q: 'How is patient data protected?', a: 'Access is role-based, data is encrypted in transit, and systems are hosted in accounts you control. We design for India’s Digital Personal Data Protection Act requirements with you during scoping.' },
    ],
  },
  {
    slug: 'education', name: 'Educational institutions', short: 'Education', page: true,
    meta: {
      title: 'Admissions CRM, Websites & Automation for Institutes | Planorah',
      description: 'Admissions websites, enquiry CRMs, WhatsApp follow-ups and fee and attendance software for schools, colleges and coaching institutes. Planorah Technologies, Ludhiana.',
    },
    h1: 'From enquiry to enrolment, without losing anyone.',
    lead: 'Admissions are a sales process with a deadline. Institutes that respond quickly and follow up consistently fill their seats; those that rely on notebooks lose applicants.',
    image: { src: '/assets/img/student-with-computer', alt: 'A student working on a laptop in a classroom', w: 1600, h: 1200 },
    problems: [
      { title: 'Enquiries scattered everywhere', text: 'Website forms, WhatsApp, walk-ins and calls end up in different notebooks.' },
      { title: 'Follow-ups forgotten', text: 'Counsellors cannot keep track of who needs a callback and when.' },
      { title: 'Manual fee and attendance work', text: 'Staff spend hours on records that software could keep.' },
    ],
    solutions: [
      { service: 'crm-development', text: 'An admissions pipeline by course and counsellor, with callbacks due.' },
      { service: 'website-development', text: 'A course-led website that answers parents’ and students’ questions.' },
      { service: 'whatsapp-automation', text: 'Instant replies, reminders and updates to applicants.' },
      { service: 'custom-software-development', text: 'Fee, attendance and student records in one place.' },
    ],
  },
  {
    slug: 'professional-services', name: 'Professional service businesses', short: 'Professional services', page: false,
    lead: 'Consultancies, CA firms, agencies and legal practices sell expertise. Their technology should make it easy to book a conversation and keep client work organised.',
    problems: [
      { title: 'Credibility online', text: 'Prospects check the website before they call; a thin site undermines the expertise.' },
      { title: 'Client work in email threads', text: 'Documents, deadlines and approvals are scattered across inboxes.' },
    ],
    solutions: [
      { service: 'website-development', text: 'A website that explains your expertise and books consultations.' },
      { service: 'ai-automation', text: 'Document intake and client reminders automated.' },
    ],
  },
  {
    slug: 'startups', name: 'Startups and growing companies', short: 'Startups', page: false,
    lead: 'Early-stage companies need to ship a first version quickly, learn from real users and avoid rebuilding everything a year later.',
    problems: [
      { title: 'Shipping the first version', text: 'Founders need something real in users’ hands, not a long specification.' },
      { title: 'Systems that do not scale', text: 'Quick tools chosen early become the bottleneck as the team grows.' },
    ],
    solutions: [
      { service: 'custom-software-development', text: 'A focused first version on a stack that can grow.' },
      { service: 'mobile-app-development', text: 'Android and iOS from one codebase.' },
    ],
  },
];

export const industryBySlug = (slug: string) => INDUSTRIES.find((i) => i.slug === slug && i.page);
