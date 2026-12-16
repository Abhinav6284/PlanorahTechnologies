'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { track, type EventName } from '@/lib/analytics';
import { captureAttribution } from '@/lib/attribution';

/**
 * Small site-wide behaviour, in one client component:
 *  - scroll reveals ([data-rv], .mask) via IntersectionObserver: triggered once, never hijacks scrolling
 *  - delegated click tracking for WhatsApp, phone, email and elements with data-track / data-event
 *  - first/last-touch attribution capture
 */
export default function SiteScripts() {
  const path = usePathname();

  useEffect(() => { captureAttribution(); }, [path]);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-rv]:not(.in), .mask:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);

  // The story cards stand up when their chapter is in the middle of the screen and lie down again after it.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => { for (const e of entries) (e.target as HTMLElement).querySelector('[data-fold]')?.classList.toggle('in', e.isIntersecting); }, { rootMargin: '-46% 0px -46% 0px' });
    document.querySelectorAll('[data-stop]').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);

  // Articles: mark the section being read in the "On this page" list.
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a'));
    if (!links.length) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) links.forEach((a) => (a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    }, { rootMargin: '-12% 0px -60% 0px' });
    links.forEach((a) => { const h = document.getElementById(a.hash.slice(1)); if (h) io.observe(h); });
    return () => io.disconnect();
  }, [path]);

  // Scroll-linked motion: each [data-scroll] element gets --p from 0 to 1. 'enter' runs while it rises from the
  // bottom of the screen towards the middle; 'read' follows the middle of the screen down an article; 'pin' and 'hero' run while a tall section passes a sticky child. Follows the scroll, never drives it.
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll]')).map((el) => ({ el, kind: el.dataset.scroll, p: -1 }));
    if (!items.length) return;
    let raf = 0;
    const frame = () => {
      raf = 0;
      if (!root.classList.contains('motion')) return;
      const vh = innerHeight;
      const pinned = innerWidth >= 1000 && vh >= 600;
      let moving = false;
      const rects = items.map((i) => i.el.getBoundingClientRect());
      items.forEach((i, k) => {
        const r = rects[k];
        if (i.p >= 0 && (r.bottom < -vh || r.top > 2 * vh)) return;
        let t: number;
        if (i.kind === 'leave') t = -r.top / Math.max(1, r.height);              // 0 at rest, 1 once scrolled past
        else if (i.kind === 'through') t = (vh - r.top) / (vh + r.height);       // 0 entering at the bottom, 1 leaving at the top
        else if (i.kind === 'read') t = (vh * 0.5 - r.top) / Math.max(1, r.height);
        else if ((i.kind === 'pin' || i.kind === 'hero') && pinned) t = -r.top / Math.max(1, (r.height - vh) * (i.kind === 'hero' ? 0.8 : 1));
        else if (i.kind === 'hero') t = scrollY / (vh * 0.45);
        else t = (vh - r.top) / (vh * 0.5 + Math.min(r.height, vh) * 0.5);
        t = Math.min(1, Math.max(0, t));
        if (i.kind === 'hero') t = t * t * (3 - 2 * t);
        const next = i.p < 0 || Math.abs(t - i.p) < 0.002 ? t : i.p + (t - i.p) * 0.2;
        if (next !== i.p) { i.p = next; i.el.style.setProperty('--p', next.toFixed(4)); }
        if (next !== t) moving = true;
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
    ask();
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('motionchange', ask);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', ask); removeEventListener('resize', ask); removeEventListener('motionchange', ask); };
  }, [path]);

  useEffect(() => {
    const click = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement).closest<HTMLElement>('a, button');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const where = a.closest('[data-zone]')?.getAttribute('data-zone') || undefined;
      if (href.includes('wa.me/')) track('whatsapp_click', { location: where });
      else if (href.startsWith('tel:')) track('phone_click', { location: where });
      else if (href.startsWith('mailto:')) track('email_click', { location: where });
      const ev2 = a.getAttribute('data-event') as EventName | null;
      if (ev2) track(ev2, { label: a.getAttribute('data-label') || undefined, location: where });
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  return null;
}
