'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/site';
import { ArrowNE } from './Icons';

/** Is the part of the page under the header light? Photos and dark panels count as dark. */
function lightUnder(hd: HTMLElement) {
  const r = hd.getBoundingClientRect();
  const els = document.elementsFromPoint(window.innerWidth / 2, r.top + r.height / 2);
  for (const start of els) {
    if (hd.contains(start) || start.closest('.mob')) continue;
    for (let el: Element | null = start; el; el = el.parentElement) {
      if (/^(IMG|VIDEO|PICTURE|CANVAS|IFRAME)$/.test(el.tagName)) return false;
      const cs = getComputedStyle(el);
      if (cs.backgroundImage !== 'none' && cs.backgroundImage.includes('url(')) return false;
      const m = cs.backgroundColor.match(/[\d.]+/g);
      if (m && (m[3] === undefined || +m[3] > 0.5)) return (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) / 255 > 0.55;
    }
    return true;
  }
  return true;
}

export default function Header() {
  const path = usePathname();
  const hd = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [light, setLight] = useState(false);

  /* the header takes the colour of whatever it is passing over */
  useEffect(() => {
    let queued = false;
    const tint = () => {
      queued = false;
      if (!hd.current) return;
      setStuck(window.scrollY > 24);
      setLight(lightUnder(hd.current));
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(tint); } };
    tint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      window.removeEventListener('load', queue);
    };
  }, [path]);

  /* the mobile menu: closes on navigation and on Escape, and stops the page scrolling while open */
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);

  const current = (href: string) => (path.startsWith(href) ? 'page' : undefined);
  const links = NAV.map((n) => (
    <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>
  ));

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header ref={hd} className={'hd' + (stuck ? ' stuck' : '') + (light ? ' on-light' : '')} id="hd">
        <div className="hd-in">
          <Link className="wm" href="/" aria-label="Planorah Technologies, home">
            <img src="/assets/planorah-header.webp" width={36} height={36} alt="" />Planorah
          </Link>
          <nav className="hd-nav" aria-label="Primary">{links}</nav>
          <Link className="btn btn-talk" href="/contact/">Send your requirement <span className="arr"><ArrowNE /></span></Link>
          <button className="burger" aria-expanded={open} aria-controls="mob" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <nav className={'mob' + (open ? ' open' : '')} id="mob" aria-label="Menu">
        {links}
        <Link className="btn" href="/contact/">Send your requirement</Link>
      </nav>
    </>
  );
}
