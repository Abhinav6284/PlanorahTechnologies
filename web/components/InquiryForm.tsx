'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { BUDGETS, SERVICE_OPTIONS, TIMELINES, sendInquiry, validate, type Errors } from '@/lib/inquiry';
import { EMAIL, WA_DISCUSS, PHONE, PHONE_HREF } from '@/lib/site';

export default function InquiryForm({ service, zone = 'form', compact = false }: { service?: string; zone?: string; compact?: boolean }) {
  const id = useId();
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [more, setMore] = useState(false);
  const [preset, setPreset] = useState<{ service?: string; note?: string }>({ service });
  const [mode, setMode] = useState<string | undefined>();
  const startedAt = useRef<number>(0);
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const okRef = useRef<HTMLDivElement>(null);

  // Service preselection from ?service=… (contact page, CTAs and the assessment).
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const s = q.get('service'); const note = q.get('note');
    setPreset((p) => ({ service: s && SERVICE_OPTIONS.includes(s) ? s : p.service, note: note ? note.slice(0, 300) : undefined }));
  }, []);

  const start = () => {
    if (startedAt.current) return;
    startedAt.current = Date.now();
    track('lead_form_started', { location: zone });
  };

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (state === 'sending') return;
    const fd = new FormData(ev.currentTarget);
    const f = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      track('lead_form_error', { reason: 'validation', fields: Object.keys(errs).join(','), location: zone });
      const first = Object.keys(errs)[0];
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    const res = await sendInquiry({
      name: f.name, business: f.business || '', contact: f.contact, service: f.service, requirement: f.requirement,
      budget: f.budget || '', timeline: f.timeline || '', assessment: preset.note || '', company_website: f.company_website || '',
    }, startedAt.current);
    if (res.ok) {
      setMode(res.mode);
      setState('ok');
      track('lead_form_submitted', { service: f.service, location: zone, has_budget: !!f.budget, has_timeline: !!f.timeline });
      setTimeout(() => okRef.current?.focus(), 50);
      return;
    }
    setErrors(res.errors);
    setState('error');
    track('lead_form_error', { reason: res.reason, location: zone });
    setTimeout(() => status.current?.focus(), 30);
  }

  if (state === 'ok') {
    return (
      <div className="form-ok" ref={okRef} tabIndex={-1} role="status">
        <h3>Thank you. Your inquiry has been received.</h3>
        <p>We read every inquiry ourselves and will reply on the phone number or email you gave us. If it is urgent, message us on WhatsApp as well.</p>
        {mode === 'development' && <p className="small muted">Development mode: this inquiry was saved to web/.data/inquiries.ndjson on this machine, not sent anywhere.</p>}
        <a className="arrow-link arrow-link--accent" href={WA_DISCUSS} target="_blank" rel="noopener">Continue on WhatsApp</a>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] ? <p className="err" id={`${id}-${k}-e`}>{errors[k]}</p> : null;
  const aria = (k: keyof Errors) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

  return (
    <form ref={form} className="form" noValidate onSubmit={submit} onFocus={start} data-zone={zone} aria-busy={state === 'sending'}>
      {errors.form && (
        <div className="form-status err" ref={status} tabIndex={-1} role="alert">
          {errors.form}{' '}
          <a href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a>, <a href={PHONE_HREF}>{PHONE}</a> or <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </div>
      )}
      <div className="row">
        <div className="field">
          <label htmlFor={`${id}-name`}>Your name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={80} {...aria('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor={`${id}-business`}>Business name <span className="opt-tag">(optional)</span></label>
          <input id={`${id}-business`} name="business" autoComplete="organization" maxLength={120} />
        </div>
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor={`${id}-contact`}>Phone or email</label>
          <input id={`${id}-contact`} name="contact" autoComplete="email" inputMode="email" required maxLength={120} {...aria('contact')} />
          {err('contact')}
        </div>
        <div className="field">
          <label htmlFor={`${id}-service`}>What do you need?</label>
          <select id={`${id}-service`} name="service" required key={preset.service ?? 'none'} defaultValue={preset.service ?? ''} {...aria('service')}>
            <option value="" disabled>Choose a service</option>
            {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
          {err('service')}
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${id}-req`}>Tell us about the project</label>
        <textarea id={`${id}-req`} name="requirement" required maxLength={2000} rows={compact ? 4 : 5}
          placeholder="What does the business do, and what should this change?" {...aria('requirement')} aria-describedby={errors.requirement ? `${id}-requirement-e` : `${id}-req-h`} />
        {err('requirement') || <p className="hint" id={`${id}-req-h`}>A few sentences is plenty.</p>}
      </div>
      {preset.note && <p className="hint">Your answers so far will be included with this inquiry.</p>}
      {!more ? (
        <button type="button" className="more-toggle" aria-expanded="false" onClick={() => setMore(true)}>Add budget and timeline (optional)</button>
      ) : (
        <div className="row">
          <div className="field">
            <label htmlFor={`${id}-budget`}>Budget <span className="opt-tag">(optional)</span></label>
            <select id={`${id}-budget`} name="budget" defaultValue="">
              <option value="">Prefer not to say</option>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor={`${id}-timeline`}>Timeline <span className="opt-tag">(optional)</span></label>
            <select id={`${id}-timeline`} name="timeline" defaultValue="">
              <option value="">Not decided</option>
              {TIMELINES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
      )}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-hp`}>Leave this empty</label>
        <input id={`${id}-hp`} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn--block" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send inquiry'}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
      </button>
      <p className="form-legal">We use these details only to reply to you. See our <a href="/privacy-policy/">privacy policy</a>.</p>
    </form>
  );
}
