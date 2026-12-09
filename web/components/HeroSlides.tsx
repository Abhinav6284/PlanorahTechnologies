'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

type Pic = { name: string; w: number; h: number; full: number; alt: string };
type Slide = { label: string; kick: string; title: string; say: string; href: string; cta: string; external?: boolean; pic: Pic };

/* Each slide is one advert for one thing we make. The first one is the page's h1. */
const SLIDES: Slide[] = [
  {
    label: 'Websites',
    kick: 'Planorah Technologies · Ludhiana',
    title: 'Software made simple, built for every screen.',
    say: 'Website, app and software development for businesses across Punjab. A fixed quote in 48 hours, everything handed over at launch.',
    href: '/work/',
    cta: 'See recent work',
    pic: { name: 'programmers', w: 1600, h: 1067, full: 1600, alt: 'Two developers working through code together on a laptop' },
  },
  {
    label: 'Security',
    kick: 'New · Planorah Security',
    title: 'Privacy and security, built into your software.',
    say: 'DPDP Act readiness for software and SaaS companies: data mapping, consent, deletion and a safeguards baseline before May 2027.',
    href: '/security/',
    cta: 'Explore Planorah Security',
    external: true,
    pic: { name: 'fibre-optic-cable', w: 1400, h: 933, full: 1400, alt: 'Strands of fibre-optic cable glowing blue' },
  },
  {
    label: 'Mobile apps',
    kick: 'Web & mobile apps',
    title: 'Apps your customers keep on their phone.',
    say: 'One app for Android and iOS, with UPI payments, and a working build on your phone every week until launch.',
    href: '/services/mobile/',
    cta: 'Explore mobile apps',
    pic: { name: 'smartphone-with-navigation-map-app', w: 1600, h: 1200, full: 1600, alt: 'A hand holding a smartphone with a map app open' },
  },
  {
    label: 'TV apps',
    kick: 'TV & living-room apps',
    title: 'Your offers, on every big screen.',
    say: 'Smart TV apps and shop-window screens you update from your phone in a minute.',
    href: '/services/tv/',
    cta: 'Explore TV apps',
    pic: { name: 'smart-tv-on-lg', w: 1600, h: 1200, full: 1600, alt: 'An LG smart TV showing a web app on its screen' },
  },
  {
    label: 'Software',
    kick: 'CRM & custom software',
    title: 'Billing, stock and customers in one place.',
    say: 'Custom software built around the way your business already works, not the other way round.',
    href: '/services/crm/',
    cta: 'Explore CRM & software',
    pic: { name: 'cashier-handing-receipt', w: 1600, h: 1126, full: 1600, alt: 'A cashier handing a receipt to a customer across a shop counter' },
  },
];

const DELAY = 6500;

const srcSet = (p: Pic) =>
  `/assets/img/${p.name}-480.webp 480w, /assets/img/${p.name}-800.webp 800w, /assets/img/${p.name}-1200.webp 1200w, /assets/img/${p.name}.jpg ${p.full}w`;

const Arrow = () => (
  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg>
);

/** The home page hero: full-bleed pictures that slide between our services, Planorah Security among them. */
export default function HeroSlides({ aside, foot }: { aside: ReactNode; foot: ReactNode }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hover or keyboard focus inside the slides
  const touch = useRef<number | null>(null);
  const n = SLIDES.length;

  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  /* people who ask for less motion start paused */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const t = setTimeout(() => go(i + 1), DELAY);
    return () => clearTimeout(t);
  }, [i, playing, held, go]);

  const running = playing && !held;

  return (
    <section
      className="hx hx-slider"
      data-in-group=""
      aria-roledescription="carousel"
      aria-label="What Planorah builds"
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest('form')) return;
        if (e.key === 'ArrowRight') go(i + 1);
        if (e.key === 'ArrowLeft') go(i - 1);
      }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null || (e.target as HTMLElement).closest('form')) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
        touch.current = null;
      }}
    >
      <div className="hx-pics" aria-hidden="true">
        {SLIDES.map((s, k) => (
          <img
            key={s.pic.name}
            className={'hx-pic' + (k === i ? ' on' : '')}
            src={`/assets/img/${s.pic.name}.jpg`}
            srcSet={srcSet(s.pic)}
            sizes="100vw"
            width={s.pic.w}
            height={s.pic.h}
            alt=""
            loading={k === 0 ? 'eager' : 'lazy'}
            fetchPriority={k === 0 ? 'high' : 'low'}
          />
        ))}
      </div>

      <div className="hx-in">
        <div
          className="hx-slides"
          data-in=""
          aria-live={running ? 'off' : 'polite'}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false); }}
        >
          {SLIDES.map((s, k) => {
            const H = k === 0 ? 'h1' : 'h2';
            const on = k === i;
            return (
              <div
                key={s.label}
                className={'hx-slide' + (on ? ' on' : '')}
                role="group"
                aria-roledescription="slide"
                aria-label={`${k + 1} of ${n}: ${s.label}`}
                aria-hidden={!on}
                inert={!on}
              >
                <p className="hx-kick">{s.kick}</p>
                <H className="hx-t">{s.title}</H>
                <p className="hx-say">{s.say}</p>
                {s.external ? (
                  <a className="btn hx-cta" href={s.href}>{s.cta} <span className="arr"><Arrow /></span></a>
                ) : (
                  <Link className="btn hx-cta" href={s.href}>{s.cta} <span className="arr"><Arrow /></span></Link>
                )}
              </div>
            );
          })}
        </div>

        {aside}

        <div className="hx-ctl" data-in="">
          <button type="button" className="hx-btn" onClick={() => go(i - 1)} aria-label="Previous slide">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>
          </button>
          <ol className="hx-dots">
            {SLIDES.map((s, k) => (
              <li key={s.label}>
                <button
                  type="button"
                  className={'hx-dot' + (k === i ? ' on' : '')}
                  aria-label={`Show slide ${k + 1}: ${s.label}`}
                  aria-current={k === i ? 'true' : undefined}
                  onClick={() => go(k)}
                >
                  <span className="hx-dot-label">{s.label}</span>
                  <span className="hx-bar" aria-hidden="true">
                    <span key={`${i}-${k}`} className={'hx-fill' + (k === i && running ? ' run' : '')} style={{ animationDuration: `${DELAY}ms` }} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="hx-btn" onClick={() => go(i + 1)} aria-label="Next slide">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
          </button>
          <button type="button" className="hx-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slides' : 'Play slides'}>
            {playing ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1"></rect><rect x="13.5" y="5" width="3.5" height="14" rx="1"></rect></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"></path></svg>
            )}
          </button>
        </div>

        {foot}
      </div>
    </section>
  );
}
