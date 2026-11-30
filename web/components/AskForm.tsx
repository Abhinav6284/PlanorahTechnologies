'use client';

import { useRef, useState, type FormEvent } from 'react';
import { COMPANY, waLink } from '@/lib/site';
import { WaIcon } from './Icons';

type Key = 'name' | 'phone' | 'need';
const MESSAGES: Record<Key, string> = {
  name: 'Add your name so we know who we are replying to.',
  phone: 'Add a WhatsApp number with at least 10 digits.',
  need: 'Tell us in a few words what you need built.',
};

/** The home page's "Send your requirement" form: checks the fields, then opens WhatsApp with them written out. */
export default function AskForm() {
  const [errors, setErrors] = useState<Partial<Record<Key, boolean>>>({});
  const refs = { name: useRef<HTMLInputElement>(null), phone: useRef<HTMLInputElement>(null), need: useRef<HTMLTextAreaElement>(null) };

  function submit(e: FormEvent) {
    e.preventDefault();
    const name = refs.name.current!.value.trim(), phone = refs.phone.current!.value.trim(), need = refs.need.current!.value.trim();
    const bad = { name: !name, phone: phone.replace(/\D/g, '').length < 10, need: need.length < 3 };
    setErrors(bad);
    const first = (Object.keys(bad) as Key[]).find((k) => bad[k]);
    if (first) { refs[first].current!.focus(); return; }
    window.open(waLink(`Hello ${COMPANY}, I would like a quote.\n\nName: ${name}\nWhatsApp: ${phone}\n\nWhat I need built:\n${need}`), '_blank', 'noopener');
  }
  const clear = (k: Key) => () => { if (errors[k]) setErrors({ ...errors, [k]: false }); };
  const field = (k: Key) => ({
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `ask-e-${k}` : undefined,
    onInput: clear(k),
  });

  return (
    <form className="ask" id="ask" noValidate data-in="" onSubmit={submit}>
      <div className="ask-h">
        <h2>Send your requirement</h2>
        <p>A fixed quote within 48 hours. No forms to chase, no sales calls.</p>
      </div>
      <div className={'ask-f' + (errors.name ? ' err' : '')}>
        <label htmlFor="ask-name">Your name</label>
        <input id="ask-name" name="name" type="text" autoComplete="name" placeholder="Rahul Sharma" spellCheck={false} ref={refs.name} {...field('name')} />
        <p className="ask-err" id="ask-e-name" aria-live="polite">{errors.name ? MESSAGES.name : ''}</p>
      </div>
      <div className={'ask-f' + (errors.phone ? ' err' : '')}>
        <label htmlFor="ask-phone">WhatsApp number</label>
        <input id="ask-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" ref={refs.phone} {...field('phone')} />
        <p className="ask-err" id="ask-e-phone" aria-live="polite">{errors.phone ? MESSAGES.phone : ''}</p>
      </div>
      <div className={'ask-f' + (errors.need ? ' err' : '')}>
        <label htmlFor="ask-need">What do you need built?</label>
        <textarea id="ask-need" name="need" rows={3} maxLength={600} placeholder="A few lines is enough — what it should do, who will use it, and by when…" ref={refs.need} {...field('need')} />
        <p className="ask-err" id="ask-e-need" aria-live="polite">{errors.need ? MESSAGES.need : ''}</p>
      </div>
      <button type="submit" className="btn ask-send"><WaIcon /> Send requirement on WhatsApp</button>
      <p className="ask-note">Opens WhatsApp with your message written. We usually reply within the hour.</p>
    </form>
  );
}
