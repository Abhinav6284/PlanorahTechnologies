'use client';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { QUESTIONS, recommend, type Answers } from '@/lib/content/assessment';
import { serviceBySlug } from '@/lib/content/services';
import { INDUSTRIES } from '@/lib/content/industries';
import { track } from '@/lib/analytics';

/** Four questions, one deterministic recommendation, no contact details required. */
export default function Assessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const started = useRef(false);
  const top = useRef<HTMLDivElement>(null);
  const rec = useMemo(() => recommend(answers), [answers]);
  const done = step >= QUESTIONS.length && rec;

  const pick = (qid: string, oid: string) => {
    if (!started.current) { started.current = true; track('assessment_started'); }
    const next = { ...answers, [qid]: oid };
    setAnswers(next);
    // Move on after a beat so the choice is seen; reduced motion users get the same short pause.
    setTimeout(() => {
      setStep((s) => {
        const n = s + 1;
        if (n >= QUESTIONS.length) {
          const r = recommend(next);
          if (r) track('assessment_completed', { stage: r.stage, service: r.service, industry: next.industry });
        }
        return n;
      });
      top.current?.focus({ preventScroll: true });
    }, 220);
  };

  const restart = () => { setAnswers({}); setStep(0); top.current?.focus(); };
  const q = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];
  const svc = done ? serviceBySlug(rec.service) : undefined;
  const nextSvc = done && rec.nextService ? serviceBySlug(rec.nextService) : undefined;
  const ind = done ? INDUSTRIES.find((i) => i.slug === rec.industry) : undefined;
  const summary = done ? `Assessment: ${QUESTIONS.map((qq) => qq.options.find((o) => o.id === answers[qq.id])?.label).join(' / ')}` : '';

  return (
    <div className="assess-tool" ref={top} tabIndex={-1} aria-live="polite">
      <div className="assess-progress" aria-hidden="true">
        {QUESTIONS.map((_, i) => <i key={i} className={i < step || done ? 'on' : ''} />)}
      </div>
      {!done ? (
        <fieldset key={q.id}>
          <legend><span className="vh">Question {step + 1} of {QUESTIONS.length}: </span>{q.text}</legend>
          <div className="opts">
            {q.options.map((o) => (
              <label key={o.id} className="opt">
                <input type="radio" name={q.id} value={o.id} checked={answers[q.id] === o.id} onChange={() => pick(q.id, o.id)} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          <div className="assess-nav">
            <button type="button" className="back" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>← Back</button>
            <span className="small muted">Question {step + 1} of {QUESTIONS.length}</span>
          </div>
        </fieldset>
      ) : (
        <div className="result">
          <p className="kicker-num">Your first move</p>
          <h3>{rec.title}</h3>
          <p className="why">{rec.why}</p>
          {rec.techNote && <p className="note">{rec.techNote}</p>}
          <p style={{ fontWeight: 600, marginBottom: 10 }}>Where we would start</p>
          <ol>{rec.start.map((s) => <li key={s}>{s}</li>)}</ol>
          <div className="moves">
            {svc && <Link className="move" href={`/services/${svc.slug}/`} onClick={() => track('service_cta_click', { service: svc.slug, location: 'assessment' })}><small>Start with</small><b>{svc.name}</b></Link>}
            {nextSvc && <Link className="move" href={`/services/${nextSvc.slug}/`} onClick={() => track('service_cta_click', { service: nextSvc.slug, location: 'assessment' })}><small>Then consider</small><b>{nextSvc.name}</b></Link>}
          </div>
          <div className="acts">
            <Link className="btn" href={`/contact/?service=${encodeURIComponent(svc?.name ?? '')}&from=assessment&note=${encodeURIComponent(summary)}`} data-event="service_cta_click" data-label="assessment_consultation">
              Request a consultation
            </Link>
            {ind?.page && <Link className="arrow-link" href={`/industries/${ind.slug}/`}>{ind.short} solutions</Link>}
            <button type="button" className="arrow-link" style={{ background: 'none', border: 0, padding: 0 }} onClick={restart}>Start again</button>
          </div>
          <p className="disclaim">This is a starting point based on your four answers, not a quote or a forecast. A consultation will look at your business properly.</p>
        </div>
      )}
    </div>
  );
}
