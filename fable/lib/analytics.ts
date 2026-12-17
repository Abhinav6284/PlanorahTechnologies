/* ══════════════════════════════════════════════════════════════
   Analytics events. One function, one list of names, no personal data.
   With GTM the event goes to window.dataLayer. Without it, GA4 only hears gtag('event', ...): a plain
   dataLayer object is ignored, so track() must call gtag. A sent inquiry is reported under Google's own
   name, generate_lead: mark that, whatsapp_click and phone_click as key events and import them in Google Ads.
   Consent is handled in components/Consent.tsx: until a visitor accepts, Google
   Consent Mode keeps analytics_storage denied, so no analytics cookies are set.
   ══════════════════════════════════════════════════════════════ */
import { GTM_ID } from './site';

export type EventName =
  | 'hero_cta_click' | 'service_view' | 'service_cta_click' | 'whatsapp_click' | 'phone_click' | 'email_click'
  | 'assessment_started' | 'assessment_completed' | 'lead_form_started' | 'lead_form_submitted' | 'lead_form_error'
 | 'case_study_view' | 'experiment_exposure';

type Params = Record<string, string | number | boolean | undefined>;

/** Keys that must never leave the browser in an event, whatever a caller passes. */
const BLOCKED = /name|email|phone|mobile|tel|message|requirement|business|company|address/i;
const EMAILISH = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const PHONEISH = /\+?\d[\d\s-]{7,}/;

export function sanitize(params: Params = {}): Params {
  const out: Params = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || BLOCKED.test(k)) continue;
    if (typeof v === 'string' && (EMAILISH.test(v) || PHONEISH.test(v))) continue;
    out[k] = typeof v === 'string' ? v.slice(0, 100) : v;
  }
  return out;
}

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void }
}

export function track(event: EventName, params?: Params) {
  if (typeof window === 'undefined') return;
  const clean = sanitize({ page_path: location.pathname, ...params });
  window.dataLayer = window.dataLayer || [];
  if (GTM_ID || !window.gtag) window.dataLayer.push({ event, ...clean });
  else window.gtag('event', event === 'lead_form_submitted' ? 'generate_lead' : event, clean);
  if (process.env.NODE_ENV !== 'production') console.debug('[track]', event, clean);
}
