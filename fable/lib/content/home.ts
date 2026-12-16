/* Home page copy that is not a service, industry or case study. */
import { IN_PERSON, LANGUAGES, PRICING, inr, listOf } from '@/lib/site';

export const PROCESS: { name: string; text: string; receive: string }[] = [
  { name: 'Understand', text: 'We learn how the business runs today: the people, the steps, the records and where time or customers are lost.', receive: 'a short written summary of what we found.' },
  { name: 'Scope in writing', text: 'We agree what to do first for the biggest practical effect, and what can wait.', receive: 'a written scope with the deliverables, their order and a fixed price.' },
  { name: 'Design', text: 'Screens and flows are designed around the people who will use them, and reviewed with you on real devices.', receive: 'clickable designs you approve before the build starts.' },
  { name: 'Build', text: 'We build in short cycles on a preview link you can open at any time.', receive: 'a working version that improves week by week.' },
  { name: 'Launch', text: 'Go-live, data migration, training and handover of every account and line of code.', receive: 'a live system, trained users and full ownership.' },
  { name: 'Improve', text: 'We watch how people really use it, fix what slows them down, and plan the next improvement with you.', receive: 'fixes, measurements and a clear next step.' },
];

export const WHY: { title: string; text: string }[] = [
  { title: 'We start with the problem', text: 'Too few enquiries, lost follow-ups, slow work. We find the cause first and choose the technology second.' },
  { title: 'It fits how you work', text: 'Software shaped around your team, not a template your team has to work around.' },
  { title: 'You can add to it', text: 'The next module, branch or sales channel joins what you already have. You do not start again.' },
  { title: 'AI only where it holds up', text: 'AI where it is reliable, simple rules where they are enough, and a person checking what matters.' },
  { title: 'You can always see it', text: 'A preview link you can open on any day, and the same people from the first call to the handover.' },
  { title: 'It is yours, and we stay', text: 'Everything is handed over in your name. We stay available to support, maintain and extend it.' },
];

export const FAQ = [
  { q: 'What happens after I send an inquiry?', a: 'We read it ourselves and reply on the phone number or email you gave us, usually with a few questions. Once we understand the requirement, you receive a written scope with a fixed price before any work starts.' },
  { q: 'What do the services cost?', a: `Professional websites start from ${inr(PRICING.website)}; CRM, custom software and mobile applications from ${inr(PRICING.software)}; Google Business Profile services from ${inr(PRICING.googleBusiness)}. Automation and AI projects are scoped individually. Every project is priced in writing before work begins.` },
  { q: 'Do we own what you build?', a: 'Yes. Code, domains, hosting and app store listings are set up in your name or handed over to you, as set out in the quotation.' },
  { q: 'Which languages do you work in?', a: `${listOf(LANGUAGES)}. Most projects run remotely; we can meet in person around ${listOf(IN_PERSON)} when a project needs it.` },
];
