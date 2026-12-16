/* ══════════════════════════════════════════════════════════════
   WORK. These six summaries were published on the previous site, with client names withheld.
   They are carried over word for word and marked `verified: false` until the business confirms
   each one (and, ideally, supplies approved screenshots). Set SHOW_UNVERIFIED_WORK to false to
   hide every unconfirmed project from the site, sitemap and home page in one change.
   ══════════════════════════════════════════════════════════════ */
export const SHOW_UNVERIFIED_WORK = true;

export type CaseStudy = {
  slug: string;
  sector: string;
  weeks: number;
  title: string;
  context: string;
  before: string;
  after: string;
  body: string;
  figures: { value: string; label: string }[];
  technology: string[];
  services: string[];
  industry?: string;
  image?: { src: string; alt: string; w: number; h: number; caption: string };
  verified: boolean;
};

const ALL: CaseStudy[] = [
  {
    slug: 'retail-catalogue-three-screens', sector: 'Retail', weeks: 6, title: 'One catalogue, three screens',
    context: 'A 40-store retail chain.',
    before: 'Website, POS and a spreadsheet, all disagreeing', after: 'One catalogue, live on 3 screens in under a minute',
    body: 'A 40-store retail chain kept its products in three places (the website, the POS and a shared spreadsheet) and all three disagreed. We rebuilt the catalogue as a single source and pushed it to the website, an Android app for floor staff and the in-store kiosks. A price or stock change is now made once and reaches every screen within a minute, so nobody quotes last week’s price at the counter.',
    figures: [{ value: '3', label: 'screens, one catalogue' }, { value: '40', label: 'stores live' }],
    technology: ['Web catalogue', 'Android staff app', 'Kiosk display'], services: ['ecommerce-development', 'mobile-app-development', 'custom-software-development'], industry: 'retail',
    image: { src: '/assets/img/cashier-handing-receipt', alt: 'A cashier handing a receipt to a customer across a shop counter', w: 1600, h: 1126, caption: 'Checkout at a shop counter. Illustrative photograph, not the client’s store.' },
    verified: false,
  },
  {
    slug: 'clinic-booking-crm', sector: 'Healthcare', weeks: 5, title: 'Bookings that stopped double-booking',
    context: 'A group of six clinics.',
    before: 'Paper diary shared between 3 receptionists', after: 'Role-based CRM with WhatsApp reminders',
    body: 'Six clinics shared a paper diary and three receptionists who phoned each other to check whether a slot was free. We built a booking CRM with a calendar per clinic, role-based access for doctors and reception, and WhatsApp reminders that go out the evening before. Reception now sees every chair in the group on one screen, and the monthly report the owners used to assemble by hand writes itself.',
    figures: [{ value: '6', label: 'clinics on one system' }, { value: '0', label: 'double bookings since launch' }],
    technology: ['Booking CRM', 'WhatsApp reminders', 'Role-based access'], services: ['crm-development', 'whatsapp-automation'], industry: 'healthcare',
    image: { src: '/assets/img/doctor-reviews-patient-information-on-tablet-in', alt: 'A doctor reviewing patient information on a tablet', w: 1600, h: 1067, caption: 'Illustrative photograph, not the client’s clinic.' },
    verified: false,
  },
  {
    slug: 'streaming-tv-apps', sector: 'Streaming', weeks: 9, title: 'One player, every living room',
    context: 'A regional streaming service.',
    before: 'Phone-only, no presence on the television', after: 'Apple TV, Android TV and webOS from one player core',
    body: 'A regional streaming service could only be watched on a phone, while most of its audience wanted it on the television. We shipped apps for Apple TV, Android TV and LG webOS from a shared player core, designed for a remote rather than a thumb: five-way navigation, large focus states, and resume-where-you-left-off carried across devices. All three store submissions were approved on the first round.',
    figures: [{ value: '3', label: 'TV platforms live' }, { value: '1', label: 'shared player core' }],
    technology: ['tvOS', 'Android TV', 'LG webOS'], services: ['tv-app-development'],
    image: { src: '/assets/img/lg-smart-tv-web-browser', alt: 'An LG smart TV running an app with its on-screen keyboard open', w: 1600, h: 1005, caption: 'An app on an LG webOS television. Illustrative photograph.' },
    verified: false,
  },
  {
    slug: 'logistics-driver-app', sector: 'Logistics', weeks: 7, title: 'The delivery run, off paper',
    context: 'A logistics operator.',
    before: 'Dispatch by phone, status unknown until arrival', after: 'Driver app with live status on one dashboard',
    body: 'A logistics operator ran its day on printed manifests and phone calls to drivers. We built an Android app for the drivers (job list, navigation handoff, photo proof of delivery, and a queue that keeps working through dead patches with no signal) plus a dispatcher dashboard showing every vehicle and its status live. Proof of delivery now reaches the office the moment a driver taps done, not the next morning.',
    figures: [{ value: '120', label: 'drivers using it daily' }, { value: '18', label: 'vehicles tracked live' }],
    technology: ['Android app', 'Offline queue', 'Dispatcher dashboard'], services: ['mobile-app-development', 'custom-software-development'],
    image: { src: '/assets/img/delivery-driver-delivering-takeout', alt: 'Illustration of an order placed on a phone and a rider out for delivery', w: 1600, h: 1067, caption: 'Illustrative image.' },
    verified: false,
  },
  {
    slug: 'admissions-crm', sector: 'Education', weeks: 6, title: 'Admissions, from enquiry to enrolled',
    context: 'An education institute.',
    before: 'Enquiries split across a site, WhatsApp and 4 notebooks', after: 'One tagged pipeline with callbacks due',
    body: 'An education institute was losing applicants between a static website, a WhatsApp number and four counsellors’ notebooks. We built the admissions site and the CRM behind it as one system, so every enquiry arrives in a pipeline already tagged with the course, where it came from and when the next callback is due. Counsellors open one list in the morning instead of comparing three, and the office can see which courses are actually filling.',
    figures: [{ value: '1,800', label: 'applications in one intake' }, { value: '4', label: 'courses on one pipeline' }],
    technology: ['Admissions website', 'CRM pipeline', 'Source tagging'], services: ['website-development', 'crm-development'], industry: 'education',
    verified: false,
  },
  {
    slug: 'restaurant-direct-ordering', sector: 'Hospitality', weeks: 4, title: 'Ordering direct, and found on Maps',
    context: 'A five-outlet restaurant group.',
    before: 'Three listings, two numbers, aggregator commission', after: 'One profile, direct ordering, one number',
    body: 'A five-outlet restaurant group paid a commission on every order it took, and two of its Google listings still pointed at an address it had moved out of. We built direct online ordering on the group’s own site, wired to the kitchen screens and to UPI payments, then rebuilt all five Business Profiles with correct hours, menus and photos. A menu change is now one edit that reaches the site and the listings together.',
    figures: [{ value: '5', label: 'outlets on one menu' }, { value: '20 min', label: 'from edit to live everywhere' }],
    technology: ['Direct ordering', 'UPI payments', 'Google Business Profile'], services: ['ecommerce-development', 'google-business-profile'], industry: 'retail',
    verified: false,
  },
];

export const WORK = ALL.filter((c) => c.verified || SHOW_UNVERIFIED_WORK);
export const caseBySlug = (slug: string) => WORK.find((c) => c.slug === slug);
export const UNVERIFIED_NOTE = 'Client names are withheld. These summaries were supplied by Planorah; the figures are as reported to each client at handover and are rounded.';
