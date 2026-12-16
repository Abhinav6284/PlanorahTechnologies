/* The fable on the home page. The town is made up; the services, links and prices are real (lib/content/services.ts).
   One chapter for each discipline, in the order the day passes. */
import type { Stop } from '@/lib/town/path';

export const CHAPTERS: { stop: Stop; time: string; title: string; story: string[]; turn: string; we: string }[] = [
  { stop: 'web', time: 'Ten past six', title: 'The shop nobody could find',
    story: ['The best sweet shop in town had one sign, and it faced a wall. Every morning people walked past it, asking where they could buy sweets.'],
    turn: 'We turned the sign around.',
    we: 'Websites and online stores that load fast on a phone, answer what buyers ask, and send every enquiry to you.' },
  { stop: 'software', time: 'Nine, sharp', title: 'The factory with too many registers',
    story: ['One register knew the stock. Another knew the orders. The two had not spoken in years.'],
    turn: 'We gave them one book to share.',
    we: 'CRMs, stock and billing systems, and apps for customers and staff, shaped around how you already work.' },
  { stop: 'automation', time: 'Half past twelve', title: 'The man who copied numbers',
    story: ['Every afternoon he copied the morning’s orders into the evening’s bills. He was very good at it. He was better at almost everything else.'],
    turn: 'We taught the mill to copy.',
    we: 'The repeated work between WhatsApp, email, your CRM and your team, done on time, with a person checking what matters.' },
  { stop: 'cloud', time: 'A quarter to four', title: 'The computer under the stairs',
    story: ['Everything the town knew lived in one box under the stairs. Then the clouds came over, and somebody remembered the roof.'],
    turn: 'We moved it somewhere dry.',
    we: 'Hosting, releases, monitoring and backups that have actually been restored, in accounts you own.' },
  { stop: 'security', time: 'Sunset', title: 'The gate that was never shut',
    story: ['The town kept its customers’ names in an open drawer. Nobody had ever taken one. That was the whole plan.'],
    turn: 'We suggested a gate.',
    we: 'DPDP readiness, privacy and security assessments, and the policies to back them, under our Planorah Security name.' },
  { stop: 'ai', time: 'Nine at night', title: 'The phone that rang at nine',
    story: ['The clock struck nine, the shutters came down, and the phone rang. It always did.'],
    turn: 'Now something answers.',
    we: 'AI agents and voice agents that answer from your own documents, take bookings, and know when to wake a person.' },
  { stop: 'growth', time: 'Later that night', title: 'The fair nobody heard about',
    story: ['They built the finest fair for miles and told no one. The big wheel turned all evening for an empty field.'],
    turn: 'We told people.',
    we: 'Google Maps and Search, social media, reels and ads, measured by the enquiries they bring.' },
  { stop: 'consulting', time: 'Just before light', title: 'The crossroads with every answer',
    story: ['At the crossroads every sign pointed somewhere expensive.'],
    turn: 'We asked where they were going.',
    we: 'Clear advice before you spend: what to build first, what to leave alone, and how to bring in AI safely.' },
];

export const MORAL = 'Paper is a fine thing to build a town from. It is a poor thing to run one on.';
