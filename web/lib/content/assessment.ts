/* ══════════════════════════════════════════════════════════════
   "Find your next growth opportunity": deterministic rules, no AI, no invented numbers.
   Four answers in, one first move and one next move out.
   ══════════════════════════════════════════════════════════════ */
import type { Stage } from './services';

export type Option = { id: string; label: string };
export type Question = { id: 'industry' | 'challenge' | 'tech' | 'goal'; text: string; options: Option[] };

export const QUESTIONS: Question[] = [
  {
    id: 'industry', text: 'What industry is your business in?',
    options: [
      { id: 'manufacturing', label: 'Manufacturing or export' },
      { id: 'retail', label: 'Retail or local business' },
      { id: 'healthcare', label: 'Healthcare or wellness' },
      { id: 'education', label: 'Education' },
      { id: 'professional-services', label: 'Professional services' },
      { id: 'startups', label: 'Startup' },
    ],
  },
  {
    id: 'challenge', text: 'What is your biggest challenge right now?',
    options: [
      { id: 'discover', label: 'Not enough new customers find us' },
      { id: 'engage', label: 'Enquiries wait too long for a reply' },
      { id: 'convert', label: 'Follow-ups are missed and leads go cold' },
      { id: 'operate', label: 'Records are scattered across sheets and paper' },
      { id: 'scale', label: 'The team spends hours on repetitive work' },
    ],
  },
  {
    id: 'tech', text: 'What do you use today?',
    options: [
      { id: 'paper', label: 'Mostly paper and phone calls' },
      { id: 'whatsapp', label: 'WhatsApp and phone' },
      { id: 'sheets', label: 'Excel or Google Sheets' },
      { id: 'website', label: 'A website that needs work' },
      { id: 'software', label: 'Software that no longer fits' },
    ],
  },
  {
    id: 'goal', text: 'What matters most in the next year?',
    options: [
      { id: 'discover', label: 'More enquiries' },
      { id: 'engage', label: 'Faster, more consistent responses' },
      { id: 'convert', label: 'Turning more enquiries into customers' },
      { id: 'operate', label: 'Clear control of operations' },
      { id: 'scale', label: 'Growing without adding admin' },
    ],
  },
];

export type Answers = Partial<Record<Question['id'], string>>;

const FIRST: Record<Stage, { service: string; title: string; why: string; start: string[] }> = {
  discover: {
    service: 'website-development', title: 'Get found, then make it easy to enquire',
    why: 'When too few of the right customers find you, everything downstream is starved. The first move is to be visible where they search and to give them a clear reason and a simple way to get in touch.',
    start: ['Audit how you appear on Google Search and Maps today', 'Fix or build the pages that match what customers search', 'Track every form, call and WhatsApp click by source'],
  },
  engage: {
    service: 'whatsapp-automation', title: 'Reply to every enquiry, first',
    why: 'An enquiry that waits often goes to whoever replies first. Automating the first response, and recording every conversation, protects the demand you already have.',
    start: ['Map where enquiries arrive and who answers them', 'Set up instant first replies and routing on WhatsApp', 'Log every conversation against the customer'],
  },
  convert: {
    service: 'crm-development', title: 'Put every lead and follow-up in one place',
    why: 'Leads go cold when follow-ups depend on memory. A CRM shaped to your sales process gives each enquiry an owner and a next date, and shows you where deals stall.',
    start: ['Define your pipeline stages in your own words', 'Bring enquiries from forms, WhatsApp and calls into one list', 'Set reminders and a weekly pipeline view'],
  },
  operate: {
    service: 'custom-software-development', title: 'Replace scattered records with one system',
    why: 'When the same information is typed into several places, numbers disagree and owners lose sight of the operation. One system of record, built module by module, fixes the root cause.',
    start: ['Map the records that drive daily decisions', 'Build the most painful module first', 'Import existing sheets so nothing is lost'],
  },
  scale: {
    service: 'ai-automation', title: 'Automate the repetitive steps',
    why: 'Copying, chasing and compiling eat the time of skilled people. Automating those steps, with a person reviewing what matters, lets the business grow without the same growth in admin.',
    start: ['List the tasks that repeat every day or week', 'Automate the highest-volume one, with a review step', 'Measure the time it frees before automating the next'],
  },
};

const NEXT: Record<Stage, string> = {
  discover: 'google-business-profile',
  engage: 'ai-voice-agents',
  convert: 'crm-development',
  operate: 'mobile-app-development',
  scale: 'ai-automation',
};

const TECH_NOTE: Record<string, string> = {
  paper: 'Since most of your records are on paper today, we would start small and digitise the one register you rely on most, rather than everything at once.',
  whatsapp: 'Because your customers already reach you on WhatsApp, we would build on that channel instead of asking them to change.',
  sheets: 'Your existing sheets are a useful starting point: they show how you already organise the work, and they can be imported.',
  website: 'Your current website can be audited first; some of it may be worth keeping, and redirects will protect whatever search visibility it has.',
  software: 'We would start by listing what your current software does well and where it forces workarounds, so the replacement fixes the right things.',
};

export type Recommendation = {
  stage: Stage;
  title: string;
  why: string;
  techNote: string;
  start: string[];
  service: string;
  nextService?: string;
  industry?: string;
};

export function recommend(a: Answers): Recommendation | null {
  if (!a.industry || !a.challenge || !a.tech || !a.goal) return null;
  const stage = a.challenge as Stage;
  const first = FIRST[stage];
  // The goal picks the next move, unless it points at the same stage, in which case the
  // natural follow-on service for that stage is suggested instead.
  const goal = a.goal as Stage;
  let next = goal !== stage ? FIRST[goal].service : NEXT[stage];
  // Paper-based businesses need a system of record before there is anything to automate.
  if (a.tech === 'paper' && stage === 'scale') next = 'custom-software-development';
  // An existing website that needs work is usually part of the discovery fix.
  if (a.tech === 'website' && stage !== 'discover' && goal === 'discover') next = 'website-development';
  return {
    stage, title: first.title, why: first.why, techNote: TECH_NOTE[a.tech] ?? '', start: first.start,
    service: first.service, nextService: next !== first.service ? next : undefined, industry: a.industry,
  };
}
