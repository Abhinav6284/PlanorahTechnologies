/* First-touch and last-touch attribution: UTM parameters, click IDs, referrer and landing page.
   Stored in sessionStorage (last touch) and localStorage (first touch) and sent with an inquiry.
   Nothing here identifies a person. */
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'] as const;
export type Attribution = Partial<Record<(typeof KEYS)[number] | 'referrer' | 'landing_page' | 'first_seen', string>>;

const read = (s: Storage, k: string): Attribution | null => {
  try { return JSON.parse(s.getItem(k) || 'null'); } catch { return null; }
};

export function captureAttribution() {
  if (typeof window === 'undefined') return;
  const q = new URLSearchParams(location.search);
  const ref = document.referrer && new URL(document.referrer).host !== location.host ? document.referrer : '';
  const touch: Attribution = {};
  for (const k of KEYS) { const v = q.get(k); if (v) touch[k] = v.slice(0, 120); }
  if (ref) touch.referrer = ref.slice(0, 300);
  const isNew = Object.keys(touch).length > 0;
  try {
    if (isNew || !sessionStorage.getItem('pl_last')) {
      sessionStorage.setItem('pl_last', JSON.stringify({ ...touch, landing_page: location.pathname }));
    }
    if (!localStorage.getItem('pl_first')) {
      localStorage.setItem('pl_first', JSON.stringify({ ...touch, landing_page: location.pathname, first_seen: new Date().toISOString().slice(0, 10) }));
    }
  } catch { /* storage blocked: attribution is optional */ }
}

export function getAttribution(): { first: Attribution | null; last: Attribution | null } {
  if (typeof window === 'undefined') return { first: null, last: null };
  try { return { first: read(localStorage, 'pl_first'), last: read(sessionStorage, 'pl_last') }; } catch { return { first: null, last: null }; }
}
