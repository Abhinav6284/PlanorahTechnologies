'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { WA_DISCUSS, PHONE_HREF } from '@/lib/site';
import { WaIcon, PhoneIcon } from './Icons';

/** Phone-width contact bar. It steps aside while a form field has focus, so it never covers the keyboard's field. */
export default function MobileBar() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    const on = () => setAway(!!(document.activeElement as HTMLElement)?.closest?.('form'));
    addEventListener('focusin', on); addEventListener('focusout', () => setTimeout(on, 0));
    return () => { removeEventListener('focusin', on); };
  }, []);
  return (
    <nav className={'mbar' + (away ? ' is-away' : '')} aria-label="Quick contact">
      <a href={WA_DISCUSS} target="_blank" rel="noopener"><WaIcon />WhatsApp</a>
      <a href={PHONE_HREF}><PhoneIcon />Call</a>
      <Link className="go" href="/contact/" data-quote data-track="mobile_bar_enquire">Get a quote</Link>
    </nav>
  );
}
