/* Home page copy that is not a service, industry or case study. */
import { IN_PERSON, LANGUAGES, PRICING, inr } from '@/lib/site';

export const HERO = {
  headline: 'Websites, apps and software for growing businesses',
  copy: 'Planorah is a software company in Ludhiana. We build the website that brings enquiries, the system that manages them and the automation in between.',
  primary: 'Get a quote',
  secondary: 'Explore services',
};

/** Examples of systems we build. The last one is our own live product. */
type Pair = [string, string];
export const FLOWS = [
  { id: 'enquiries', label: 'Every enquiry answered', text: 'Website, WhatsApp and phone enquiries land in one list, each with an owner and a next step.',
    d: { from: ['Website form', 'WhatsApp', 'Phone call'], hub: 'Your CRM', does: ['Saves the lead', 'Assigns a person', 'Sets the follow-up'], to: [['Customer', 'gets a reply'], ['Sales team', 'gets a task'], ['Owner', 'sees the pipeline']] as Pair[] } },
  { id: 'orders', label: 'Orders without registers', text: 'Dealers, the store and the counter all write to the same order book and the same stock.',
    d: { from: ['Online store', 'Dealer app', 'Counter sale'], hub: 'Your order system', does: ['Checks the stock', 'Makes the bill', 'Plans the dispatch'], to: [['Warehouse', 'gets a packing list'], ['Customer', 'gets order updates'], ['Accounts', 'gets the invoice']] as Pair[] } },
  { id: 'attendance', label: 'Attendance you can trust', text: 'This one is ours and live: staff scan the office QR with their own phone and the server checks it.',
    d: { from: ['Office QR code', 'Employee phone', 'Work from home'], hub: 'Planorah Attendance', does: ['Checks the QR', 'Checks the phone', 'Checks the place'], to: [['Admin', 'sees the day'], ['Employee', 'sees their record'], ['Office', 'gets a monthly sheet']] as Pair[] } },
];

/** Short facts under the hero. Each one is already a published commitment elsewhere on the site. */
export const FACTS = [
  'Fixed price in writing before work starts',
  'Code, domain and accounts in your name',
  `We work in ${LANGUAGES.slice(0, -1).join(', ')} and ${LANGUAGES[LANGUAGES.length - 1]}`,
  'Based in Ludhiana, working across India',
];

export const PROCESS: { name: string; text: string; receive: string }[] = [
  { name: 'Understand', text: 'We learn how the business runs today: the people, the steps, the records and where time or customers are lost.', receive: 'A short written summary of what we found.' },
  { name: 'Strategize', text: 'We decide what to build first for the biggest practical effect, and what can wait.', receive: 'A written scope with deliverables, sequence and a fixed price.' },
  { name: 'Design', text: 'Screens and flows are designed around the people who will use them, and reviewed with you on real devices.', receive: 'Clickable designs you approve before engineering starts.' },
  { name: 'Engineer', text: 'We build in short cycles on a preview link you can open at any time.', receive: 'A working build that improves week by week.' },
  { name: 'Launch', text: 'Go-live, data migration, training and handover of every account and line of code.', receive: 'A live system, trained users and full ownership.' },
  { name: 'Optimize', text: 'We watch real usage and fix what slows people down, then plan the next improvement with you.', receive: 'Fixes, measurements and a clear next step.' },
];

export const WHY: { title: string; text: string }[] = [
  { title: 'Business first', text: 'We start from the commercial problem (fewer enquiries, lost follow-ups, slow operations) and only then choose the technology.' },
  { title: 'Custom engineering', text: 'Software shaped to how you work, rather than a template your team works around.' },
  { title: 'Built to grow', text: 'Systems designed so the next module, branch or channel adds on instead of starting over.' },
  { title: 'Automation with judgment', text: 'AI where it is reliable, simple rules where they are enough, and a person in the loop for what matters.' },
  { title: 'Plain communication', text: 'A written scope and a fixed price before work begins, a preview link during it, and the same people from start to finish.' },
  { title: 'Here after launch', text: 'Everything is handed over in your name, and we stay available to support, maintain and extend what we built.' },
];

export const FAQ = [
  { q: 'What happens after I send an inquiry?', a: 'We read it ourselves and reply on the phone number or email you gave us, usually with a few questions. Once we understand the requirement, you receive a written scope with a fixed price before any work starts.' },
  { q: 'What do the services cost?', a: `Professional websites start from ${inr(PRICING.website)}; CRM, custom software and mobile applications from ${inr(PRICING.software)}; Google Business Profile services from ${inr(PRICING.googleBusiness)}. Automation and AI projects are scoped individually. Every project is priced in writing before work begins.` },
  { q: 'Do we own what you build?', a: 'Yes. Code, domains, hosting and app store listings are set up in your name or handed over to you, as set out in the quotation.' },
  { q: 'Which languages do you work in?', a: `${LANGUAGES.join(', ')}. Most projects run remotely; we can meet in person around ${IN_PERSON.slice(0, -1).join(', ')} and ${IN_PERSON[IN_PERSON.length - 1]} when a project needs it.` },
];
