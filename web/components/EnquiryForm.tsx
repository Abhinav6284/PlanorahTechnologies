'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { COMPANY, EMAIL, waLink } from '@/lib/site';
import { WaIcon } from './Icons';

const SERVICES = [
  'Website or landing page', 'CRM or custom software', 'Mobile app (iOS / Android)', 'TV app (tvOS / Android TV / webOS)',
  'Google Business Profile & Workspace', 'Integrations & automation', 'Not sure yet — need advice',
];
const BUDGETS = ['Under ₹50,000', '₹50,000 – ₹2,00,000', '₹2,00,000 – ₹5,00,000', '₹5,00,000+'];

type Key = 'name' | 'phone' | 'service' | 'msg';

/** The contact page's enquiry form: arrives in WhatsApp as a formatted message. */
export default function EnquiryForm() {
  const path = usePathname();
  const [v, setV] = useState({ name: '', phone: '', service: '', budget: '', msg: '' });
  const [err, setErr] = useState<Partial<Record<Key, boolean>>>({});
  const [sent, setSent] = useState(false);
  const firstBad = useRef<Key | null>(null);

  /* a service page links here with ?service=... — preselect it so nobody re-picks */
  useEffect(() => {
    const want = new URLSearchParams(location.search).get('service')?.toLowerCase();
    const match = want && SERVICES.find((s) => s.toLowerCase().startsWith(want));
    if (match) setV((x) => ({ ...x, service: match }));
  }, []);

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => {
    setV({ ...v, [k]: e.target.value });
    if (err[k as Key]) setErr({ ...err, [k]: false });
  };

  function send() {
    const name = v.name.trim(), phone = v.phone.trim(), msg = v.msg.trim();
    const bad = { name: name.length < 2, phone: phone.replace(/\D/g, '').length < 8, service: !v.service, msg: msg.length < 10 };
    setErr(bad);
    firstBad.current = (Object.keys(bad) as Key[]).find((k) => bad[k]) ?? null;
    if (firstBad.current) {
      const el = document.getElementById('i-' + firstBad.current);
      el?.focus(); el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    const lines = [`*New enquiry — ${COMPANY} website*`, '', `*Name:* ${name}`, `*Phone:* ${phone}`, `*Service:* ${v.service}`];
    if (v.budget) lines.push(`*Budget:* ${v.budget}`);
    lines.push(`*Page:* ${path}`, '', '*Requirement:*', msg, '', '_Sent from planorahtechnologies.com_');
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    setSent(true);
  }

  const cls = (k: Key) => 'field' + (err[k] ? ' err' : '');
  return (
    <div className="enq-r" data-in="">
      <div className="two">
        <div className={cls('name')}>
          <label htmlFor="i-name">Your name</label>
          <input id="i-name" type="text" placeholder="Rahul Sharma" autoComplete="name" value={v.name} onChange={set('name')} aria-invalid={!!err.name} />
          <div className="hint">Add your name so we know who we are replying to.</div>
        </div>
        <div className={cls('phone')}>
          <label htmlFor="i-phone">Phone / WhatsApp</label>
          <input id="i-phone" type="tel" placeholder="+91 98765 43210" autoComplete="tel" value={v.phone} onChange={set('phone')} aria-invalid={!!err.phone} />
          <div className="hint">Add a number we can reach you on.</div>
        </div>
      </div>
      <div className="two">
        <div className={cls('service')}>
          <label htmlFor="i-service">What do you need</label>
          <select id="i-service" value={v.service} onChange={set('service')} aria-invalid={!!err.service}>
            <option value="">Choose a service</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <div className="hint">Pick the closest option — we will refine it on the call.</div>
        </div>
        <div className="field">
          <label htmlFor="i-budget">Budget range <span>(optional)</span></label>
          <select id="i-budget" value={v.budget} onChange={set('budget')}>
            <option value="">Prefer not to say</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>
      <div className={cls('msg')}>
        <label htmlFor="i-msg">What are you building</label>
        <textarea id="i-msg" placeholder="A short paragraph about the problem — not a specification. What does it need to do, and by when?" value={v.msg} onChange={set('msg')} aria-invalid={!!err.msg} />
        <div className="hint">Tell us a little about the project so the quote is accurate.</div>
      </div>
      <button className="btn send" type="button" onClick={send}><WaIcon /> Send on WhatsApp</button>
      <div className={'ok' + (sent ? ' show' : '')} role="status">
        WhatsApp is opening with your enquiry ready to go — press send there and it lands with us. If nothing opened, <a href={`mailto:${EMAIL}`}>email it instead</a>.
      </div>
      <p className="note">Opens WhatsApp with your details filled in. Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </div>
  );
}
