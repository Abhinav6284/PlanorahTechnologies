'use client';

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/* true = switch motion off for visitors whose device asks for reduced motion */
const RESPECT_REDUCED_MOTION = false;

/** Section entrances and smooth scrolling, set up again on every page. */
export default function Motion() {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const reduce = () => RESPECT_REDUCED_MOTION && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* smooth scrolling, and anchors that glide to their target */
  useEffect(() => {
    if (reduce()) return;
    const l = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
    lenis.current = l;
    let raf = requestAnimationFrame(function loop(t) { l.raf(t); raf = requestAnimationFrame(loop); });
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute('href');
      if (!id || id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      l.scrollTo(el as HTMLElement, { offset: id === '#main' ? 0 : -90, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('click', onClick); l.destroy(); lenis.current = null; };
  }, []);

  /* a new page starts at the top */
  useEffect(() => {
    if (!location.hash) lenis.current?.scrollTo(0, { immediate: true });
  }, [path]);

  /* the parts of each section rise in, staggered, as it comes into view */
  useEffect(() => {
    const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-in-group]'));
    groups.forEach((g) => {
      g.querySelectorAll<HTMLElement>('[data-in]').forEach((el, i) => el.style.setProperty('--i', String(i)));
      g.querySelectorAll<HTMLElement>('.bar-seg').forEach((el, i) => el.style.setProperty('--i', String(i)));
    });
    if (!('IntersectionObserver' in window) || reduce()) {
      groups.forEach((g) => g.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
    groups.forEach((g) => io.observe(g));
    /* never leave content hidden: anything still waiting after 2.5s is shown */
    const t = setTimeout(() => groups.forEach((g) => { if (g.getBoundingClientRect().top < innerHeight) g.classList.add('is-in'); }), 2500);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [path]);

  return null;
}
