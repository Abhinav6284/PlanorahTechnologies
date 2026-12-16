'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { WA_DISCUSS, PHONE_HREF, PHONE } from '@/lib/site';
import { Arrow, PhoneIcon } from './Icons';

export type MenuItem = { href: string; label: string; text?: string };
export type Menu = { label: string; match: string; groups: { title: string; items: MenuItem[] }[]; all?: MenuItem };

const Chevron = () => <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" /></svg>;

/** Slim notice bar, then the main bar with dropdown menus. Menu data comes from the layout, so page copy stays out of this bundle. */
export default function Header({ menus }: { menus: Menu[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(-1);
  const [down, setDown] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const timer = useRef(0);

  useEffect(() => { setOpen(false); setDrop(-1); }, [path]);
  useEffect(() => {
    const on = () => setDown(scrollY > 60);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  // Dropdowns: close on Escape or a press outside.
  useEffect(() => {
    if (drop < 0) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDrop(-1); nav.current?.querySelectorAll('button')[drop]?.focus(); } };
    const out = (e: PointerEvent) => { if (!nav.current?.contains(e.target as Node)) setDrop(-1); };
    addEventListener('keydown', key); addEventListener('pointerdown', out);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', out); };
  }, [drop]);

  // Phone menu: lock page scroll, close on Escape, keep focus inside, return focus to the button.
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    sheet.current?.querySelector<HTMLElement>('a, summary')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); }
      if (e.key === 'Tab' && sheet.current) {
        const f = [btn.current!, ...[...sheet.current.querySelectorAll<HTMLElement>('a, summary')].filter((x) => x.offsetParent)];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    addEventListener('keydown', key);
    return () => { document.documentElement.style.overflow = ''; removeEventListener('keydown', key); };
  }, [open]);

  const hover = (i: number, wait = 120) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDrop(i), wait);
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={'hd' + (down ? ' is-down' : '')}>
        <div className="hd-note"><div className="wrap">
          <Link href="/services/">Fixed price in writing before any work starts <Arrow /></Link>
          <ul role="list">
            <li><a href={PHONE_HREF}><PhoneIcon />{PHONE}</a></li>
            <li><a href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><Link href="/contact/">Contact</Link></li>
          </ul>
        </div></div>
        <div className="wrap hd-main">
          <Link className="hd-brand" href="/" aria-label="Planorah Technologies, home">
            <img src="/assets/mark.svg" width="30" height="30" alt="" />
            Planorah
          </Link>
          <nav className="hd-nav" aria-label="Main" ref={nav}>
            <ul role="list">
              {menus.map((m, i) => (
                <li key={m.label} onPointerEnter={hover(i)} onPointerLeave={hover(-1, 180)}>
                  <button type="button" aria-expanded={drop === i} aria-controls={`drop-${i}`} className={path.startsWith(m.match) ? 'is-on' : undefined}
                    onClick={() => { clearTimeout(timer.current); setDrop(drop === i ? -1 : i); }}>{m.label}<Chevron /></button>
                  <div className={`drop drop--${m.groups.length}`} id={`drop-${i}`} hidden={drop !== i}>
                    <div className="drop-in">
                      {m.groups.map((g) => (
                        <div key={g.title}>
                          <p>{g.title}</p>
                          <ul role="list">{g.items.map((x) => { const L = x.href.startsWith('/security') ? 'a' : Link; return <li key={x.href}><L href={x.href} onClick={() => setDrop(-1)}><b>{x.label}</b>{x.text && <span>{x.text}</span>}</L></li>; })}</ul>
                        </div>
                      ))}
                    </div>
                    {m.all && <Link className="drop-all" href={m.all.href} onClick={() => setDrop(-1)}>{m.all.label} <Arrow /></Link>}
                  </div>
                </li>
              ))}
              <li><Link href="/#prices">Pricing</Link></li>
            </ul>
          </nav>
          <Link className="btn btn--light hd-alt" href="/work/">See our work</Link>
          <Link className="btn hd-cta" href="/contact/" data-quote data-track="nav_cta">Get a quote</Link>
          <button ref={btn} className="hd-menu" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
            <span>{open ? 'Close' : 'Menu'}</span>
            <span className="bars" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>
      <div id="site-menu" ref={sheet} className="menu" hidden={!open} role="dialog" aria-modal="true" aria-label="Site menu">
        {menus.map((m) => (
          <details key={m.label} className="menu-sec">
            <summary>{m.label}<Chevron /></summary>
            <ul role="list">
              {m.groups.flatMap((g) => g.items).map((x) => { const L = x.href.startsWith('/security') ? 'a' : Link; return <li key={x.href}><L href={x.href} onClick={() => setOpen(false)}>{x.label}</L></li>; })}
              {m.all && <li><Link href={m.all.href}>{m.all.label}</Link></li>}
            </ul>
          </details>
        ))}
        <Link className="menu-link" href="/#prices" onClick={() => setOpen(false)}>Pricing</Link>
        <Link className="menu-link" href="/contact/">Contact</Link>
        <div className="acts">
          <Link className="btn" href="/contact/" data-quote onClick={() => setOpen(false)}>Get a quote <Arrow /></Link>
          <a className="btn btn--light" href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </>
  );
}
