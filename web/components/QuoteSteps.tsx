'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { track } from '@/lib/analytics';
import { NEEDS, TODAY } from '@/lib/content/quote';
import { BUDGETS, SERVICE_OPTIONS, TIMELINES, sendInquiry, validate, type Errors } from '@/lib/inquiry';
import { EMAIL, PHONE, PHONE_HREF, WA_DISCUSS } from '@/lib/site';
import { Arrow } from './Icons';

const TITLES = ['What do you need?', 'What should it include?', 'Budget and timing', 'How do we reach you?'];
const EMPTY = { service: '', needs: [] as string[], today: '', details: '', budget: '', timeline: '', name: '', business: '', contact: '' };

/** A set of choices as native radios or checkboxes, drawn as pills. */
function Pills({ legend, name, options, value, multi, onPick }:
  { legend: string; name: string; options: string[]; value: string | string[]; multi?: boolean; onPick: (v: string) => void }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="qt-pills">
        {options.map((o) => (
          <label key={o}>
            <input type={multi ? 'checkbox' : 'radio'} name={name} checked={multi ? value.includes(o) : value === o} onChange={() => onPick(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function QuoteSteps({ open, onClose, onSent }: { open: { at: number; service?: string }; onClose: () => void; onSent: () => void }) {
  const [a, setA] = useState(EMPTY);
  const [step, setStep] = useState(0);
  const [state, setState] = useState<'idle' | 'sending' | 'ok'>('idle');
  const [mode, setMode] = useState<string | undefined>();
  const [errors, setErrors] = useState<Errors>({});
  const startedAt = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);

  const set = (patch: Partial<typeof EMPTY>) => { setA((p) => ({ ...p, ...patch })); setErrors({}); };
  const pickService = (service: string) => set(service === a.service ? {} : { service, needs: [] }); // the options depend on the service

  // Opened from a page about one service: that answer is known, so begin at the second question.
  useEffect(() => {
    if (!startedAt.current) { startedAt.current = open.at; track('lead_form_started', { location: 'quote_dialog' }); }
    if (open.service && SERVICE_OPTIONS.includes(open.service) && open.service !== a.service) { pickService(open.service); setStep(1); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => { head.current?.focus({ preventScroll: true }); body.current?.scrollTo(0, 0); }, [step, state === 'ok', open]); // eslint-disable-line react-hooks/exhaustive-deps

  const requirement = [a.details.trim(), a.needs.length && `Should include: ${a.needs.join(', ')}`, a.today && `Today: ${a.today}`].filter(Boolean).join('\n');

  /** What is missing on this step, if anything. */
  const missing = (): Errors => {
    if (step === 0 && !a.service) return { service: 'Choose one to continue. “Not sure yet” is a fine answer.' };
    if (step === 1 && !a.needs.length && a.details.trim().length < 10) return { requirement: 'Choose at least one, or describe it in a sentence.' };
    if (step === 3) { const { name, contact } = validate({ ...a, requirement }); return { ...(name && { name }), ...(contact && { contact }) }; }
    return {};
  };

  async function next(ev: FormEvent) {
    ev.preventDefault();
    if (state === 'sending') return;
    const e = missing();
    setErrors(e);
    if (Object.keys(e).length) {
      track('lead_form_error', { reason: 'validation', fields: Object.keys(e).join(','), location: 'quote_dialog' });
      body.current?.querySelector<HTMLElement>(e.name ? '[name=name]' : e.contact ? '[name=contact]' : 'input')?.focus();
      return;
    }
    if (step < TITLES.length - 1) return setStep(step + 1);

    setState('sending');
    const res = await sendInquiry({
      name: a.name, business: a.business, contact: a.contact, service: a.service, requirement, budget: a.budget, timeline: a.timeline,
      company_website: trap.current?.value || '',
    }, startedAt.current);
    if (res.ok) {
      setMode(res.mode); setState('ok'); onSent();
      track('lead_form_submitted', { service: a.service, location: 'quote_dialog', has_budget: !!a.budget, has_timeline: !!a.timeline });
    } else {
      const { name, contact, form } = res.errors; // anything else the server objects to has no field on this step
      setErrors(name || contact || form ? res.errors : { form: 'Something in your answers was not accepted and your request was not sent. Please reach us directly:' }); setState('idle');
      track('lead_form_error', { reason: res.reason, location: 'quote_dialog' });
    }
  }

  const brief: [string, string][] = [
    ['Service', a.service], ['Should include', a.needs.join(', ') || (a.details.trim() && 'In your words')],
    ['Budget and timing', [a.budget, a.timeline].filter(Boolean).join(', ')], ['Contact', a.name.trim()],
  ];
  const err = (k: keyof Errors) => errors[k] && <p className="err" id={`qt-${k}-e`} role="alert">{errors[k]}</p>;
  const aria = (k: keyof Errors) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `qt-${k}-e` : undefined });
  const closeBtn = <button type="button" className="qt-x" onClick={onClose} aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>;

  if (state === 'ok') {
    return (
      <div className="qt-done">
        {closeBtn}
        <h2 id="qt-h" ref={head} tabIndex={-1}>Thank you. We have your request.</h2>
        <p>We read every request ourselves. You will hear from us on the phone number or email you gave, with questions or with a written scope and a price.</p>
        {mode === 'development' && <p className="small muted">Development mode: email is not set up yet, so this request was saved to web/.data/inquiries.ndjson on this computer.</p>}
        <div className="acts"><button type="button" className="btn" onClick={onClose}>Back to the site</button><a className="arrow-link" href={WA_DISCUSS} target="_blank" rel="noopener">Continue on WhatsApp</a></div>
      </div>
    );
  }

  return (
    <form className="qt-in" noValidate onSubmit={next} aria-busy={state === 'sending'}>
      <aside className="qt-brief" aria-label="Your answers so far">
        <p>Your request</p>
        <ol role="list">
          {brief.map(([label, value], i) => (
            <li key={label} className={i === step ? 'is-now' : undefined}>
              <button type="button" disabled={i >= step} onClick={() => setStep(i)}><b>{label}</b><span>{value || (i < step ? 'Skipped' : i === step ? 'Answering now' : 'Next')}</span></button>
            </li>
          ))}
        </ol>
      </aside>
      <div className="qt-main">
        {closeBtn}
        <div className="qt-bar" aria-hidden="true">{TITLES.map((t, i) => <i key={t} className={i <= step ? 'on' : undefined} />)}</div>
        <div className="qt-body" ref={body}>
          <p className="small muted">Question {step + 1} of {TITLES.length}</p>
          <h2 id="qt-h" ref={head} tabIndex={-1}>{TITLES[step]}</h2>

          {step === 0 && <><Pills legend="Choose the closest one" name="service" options={SERVICE_OPTIONS} value={a.service} onPick={pickService} />{err('service')}</>}

          {step === 1 && (
            <>
              <Pills legend={`${a.service === 'Not sure yet' ? 'What would help most' : a.service}. Choose as many as you like`} name="needs" multi options={NEEDS[a.service] ?? []} value={a.needs}
                onPick={(n) => set({ needs: a.needs.includes(n) ? a.needs.filter((x) => x !== n) : [...a.needs, n] })} />
              {err('requirement')}
              <Pills legend="Where are you today?" name="today" options={TODAY} value={a.today} onPick={(today) => set({ today })} />
              <div className="field">
                <label htmlFor="qt-details">Anything else we should know? <span className="opt-tag">(optional)</span></label>
                <textarea id="qt-details" rows={3} maxLength={1400} value={a.details} onChange={(e) => set({ details: e.target.value })} placeholder="What does the business do, and what should this change?" />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <p className="qt-note">Both are optional. They help us suggest something that fits.</p>
              <Pills legend="Budget" name="budget" options={BUDGETS} value={a.budget} onPick={(budget) => set({ budget })} />
              <Pills legend="When do you need it?" name="timeline" options={TIMELINES} value={a.timeline} onPick={(timeline) => set({ timeline })} />
            </>
          )}

          {step === 3 && (
            <>
              {errors.form && <div className="form-status err" role="alert">{errors.form}{' '}<a href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a>, <a href={PHONE_HREF}>{PHONE}</a> or <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</div>}
              <div className="field">
                <label htmlFor="qt-name">Your name</label>
                <input id="qt-name" name="name" autoComplete="name" maxLength={80} value={a.name} onChange={(e) => set({ name: e.target.value })} {...aria('name')} />{err('name')}
              </div>
              <div className="field">
                <label htmlFor="qt-contact">Phone or email</label>
                <input id="qt-contact" name="contact" autoComplete="email" inputMode="email" maxLength={120} value={a.contact} onChange={(e) => set({ contact: e.target.value })} {...aria('contact')} />{err('contact')}
              </div>
              <div className="field">
                <label htmlFor="qt-business">Business name <span className="opt-tag">(optional)</span></label>
                <input id="qt-business" name="business" autoComplete="organization" maxLength={120} value={a.business} onChange={(e) => set({ business: e.target.value })} />
              </div>
              <p className="form-legal">We use these details only to reply to you. See our <a href="/privacy-policy/" target="_blank">privacy policy</a>.</p>
            </>
          )}
          <div className="hp" aria-hidden="true"><label htmlFor="qt-hp">Leave this empty</label><input ref={trap} id="qt-hp" name="company_website" tabIndex={-1} autoComplete="off" /></div>
        </div>
        <div className="qt-foot">
          {step > 0 ? <button type="button" className="qt-back" onClick={() => { setErrors({}); setStep(step - 1); }}>Back</button> : <span />}
          <button type="submit" className="btn" disabled={state === 'sending'}>{step < 3 ? 'Continue' : state === 'sending' ? 'Sending…' : 'Send request'} <Arrow /></button>
        </div>
      </div>
    </form>
  );
}
