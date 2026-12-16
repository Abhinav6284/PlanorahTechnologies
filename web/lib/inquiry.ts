/* Everything the two inquiry forms share: InquiryForm (one page) and QuoteSteps (the "Get a quote" popup). */
import { getAttribution } from './attribution';

/** Keep in step with server/inquiry-core.mjs, which rejects anything else (tests/inquiry.test.mjs compares the lists). */
export const SERVICE_OPTIONS = [
  'Website development', 'E-commerce development', 'CRM development', 'Custom software', 'Mobile app development',
  'AI and workflow automation', 'AI voice agents', 'WhatsApp automation', 'Google Business Profile', 'TV app development',
  'AI agents and chatbots', 'Cloud and DevOps', 'SEO and digital marketing', 'Technology consulting', 'Cybersecurity and data privacy',
  'Not sure yet',
];
export const BUDGETS = ['Under ₹50,000', '₹50,000 – ₹2,00,000', '₹2,00,000 – ₹5,00,000', 'Above ₹5,00,000', 'Not sure yet'];
export const TIMELINES = ['As soon as possible', 'Within 1–3 months', 'Within 3–6 months', 'Just exploring'];
const ENDPOINT = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || '/api/inquiry';

export type Errors = Partial<Record<'name' | 'contact' | 'service' | 'requirement' | 'form', string>>;
export type Fields = {
  name: string; business?: string; contact: string; service: string; requirement: string;
  budget?: string; timeline?: string; assessment?: string; company_website?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function validate(f: Partial<Fields>): Errors {
  const e: Errors = {};
  if ((f.name || '').trim().length < 2) e.name = 'Please enter your name.';
  const c = (f.contact || '').trim(); const digits = c.replace(/\D/g, '');
  if (!c) e.contact = 'Please enter a phone number or email.';
  else if (!EMAIL_RE.test(c) && !(/^\+?[\d\s()-]{7,20}$/.test(c) && digits.length >= 7 && digits.length <= 15)) e.contact = 'Please enter a valid phone number or email address.';
  if (!SERVICE_OPTIONS.includes(f.service || '')) e.service = 'Please choose a service.';
  if ((f.requirement || '').trim().length < 10) e.requirement = 'Please tell us a little more (at least 10 characters).';
  return e;
}

export type Sent = { ok: true; mode?: string } | { ok: false; reason: string; errors: Errors };

/** Posts an inquiry. ok only when the server confirms it was emailed, stored or delivered. */
export async function sendInquiry(f: Fields, startedAt: number): Promise<Sent> {
  const fail = (reason: string, errors?: Errors): Sent => ({ ok: false, reason, errors: errors ?? { form: messageFor(reason) } });
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...f, page: location.pathname, attribution: getAttribution(), elapsed_ms: startedAt ? Date.now() - startedAt : 0 }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true, mode: data.mode };
    return fail(String(data.error || res.status), data.error === 'validation' ? data.fields : undefined);
  } catch { return fail('network'); }
}

function messageFor(reason: string) {
  switch (reason) {
    case 'rate_limited': return 'You have sent several inquiries in a short time. Please wait a few minutes, or reach us directly:';
    case 'not_configured': return 'Our form is not accepting messages at the moment, and your inquiry was not sent. Please reach us directly:';
    case 'delivery_failed': return 'We could not deliver your inquiry just now, so it was not sent. Please try again, or reach us directly:';
    case 'too_fast': case 'rejected': return 'Your inquiry could not be accepted. Please try again, or reach us directly:';
    case 'network': return 'We could not reach our server, so your inquiry was not sent. Please check your connection, or reach us directly:';
    default: return 'Something went wrong and your inquiry was not sent. Please try again, or reach us directly:';
  }
}
