/* Software Planorah built for itself. Every fact here comes from the product's own repository (README, code)
   or was checked live. Screenshots are of the real apps, run locally with sample data (no customer data).
   Status must stay true: update it when a product launches or changes. */

export type Shot = { src: string; widths: number[]; w: number; h: number; alt: string };

export type Product = {
  slug: string;
  name: string;
  line: string;
  /** Plain status, shown as written. */
  status: string;
  href?: string;
  hrefLabel?: string;
  points: string[];
  stack: string;
  shots: Shot[];
};

export const PRODUCTS_NOTE = 'Screens are from the real apps, shown with sample data.';

export const PRODUCTS: Product[] = [
  {
    slug: 'attendance',
    name: 'Planorah Attendance',
    line: 'Office attendance for our own team: people check in by scanning a printed QR code with their own phone.',
    status: 'Live, built for our office',
    href: 'https://employee.planorahtechnologies.com',
    hrefLabel: 'employee.planorahtechnologies.com',
    points: [
      'The server checks the QR signature, the phone and the location before it saves a check-in.',
      'One phone per employee, work-from-home days, and corrections that record a reason.',
      'A day view for the admin and a monthly spreadsheet export; installs on a phone like an app.',
    ],
    stack: 'Next.js, PostgreSQL, Prisma',
    shots: [
      { src: '/assets/work/att-admin', widths: [800, 1400, 2000], w: 2880, h: 1360, alt: 'Planorah Attendance admin view: today’s check-ins for six employees, with times, status and office rules' },
      { src: '/assets/work/att-employee', widths: [400, 780], w: 780, h: 960, alt: 'Planorah Attendance on a phone: an employee checked in at 9:12 AM, with a button to check out by scanning the office QR' },
    ],
  },
  {
    slug: 'review-qr',
    name: 'Review QR',
    line: 'A customer scans a shop’s QR code, rates the visit and picks what they liked, then posts a review on Google in their own words.',
    status: 'Built, not public yet',
    points: [
      'Draft suggestions in English, Hinglish, Hindi or Punjabi, written from the customer’s own choices.',
      'The review is posted on Google by the customer; the app stores no reviews.',
      'A printable QR poster for each business, made from the admin.',
    ],
    stack: 'Next.js, Claude API',
    shots: [
      { src: '/assets/work/rq-start', widths: [400, 780], w: 780, h: 1440, alt: 'Review QR on a phone: a five-star rating, “Friendly staff” selected and Hinglish chosen as the language, for a demo bakery' },
    ],
  },
  {
    slug: 'security',
    name: 'Planorah Security',
    line: 'The website of our privacy and security practice, with a free DPDP readiness check.',
    status: 'Live',
    href: '/security/',
    hrefLabel: 'Visit Planorah Security',
    points: [
      'Interactive interface fragments that show what a readiness review looks like.',
      'A readiness check that scores answers in the browser, with no sign-up.',
      'Every page prerendered as static HTML.',
    ],
    stack: 'Next.js, TypeScript, Tailwind CSS',
    shots: [
      { src: '/assets/work/sec-home', widths: [800, 1400, 2000], w: 2880, h: 1720, alt: 'Planorah Security home page: “Move fast. Stay protected.” on a wall of green fluted glass, with days left until the DPDP deadline' },
    ],
  },
];

/** The founder, as already published on the Planorah Security site. Add a photo at public/assets/team/. */
export const FOUNDER = {
  name: 'Abhinav Goyal',
  role: 'Founder, Planorah Technologies',
  photo: null as null | { src: string; w: number; h: number },
};
