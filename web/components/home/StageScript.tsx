'use client';
import { useEffect } from 'react';

/**
 * The disciplines stage (#disciplines) is pinned on large screens with motion on, and its panels sit on top of each other.
 * This keeps panels that are faded out away from keyboard and screen readers (inert), and turns links to #d-<id> into a
 * scroll to that discipline's part of the stage. Everywhere else the panels are stacked and the links are plain anchors.
 */
export default function StageScript() {
  useEffect(() => {
    const stage = document.getElementById('disciplines');
    if (!stage) return;
    const panels = Array.from(stage.querySelectorAll<HTMLElement>('.hx-panel'));
    const n = panels.length;
    const mq = matchMedia('(min-width: 1000px) and (min-height: 600px)');
    const pinned = () => mq.matches && document.documentElement.classList.contains('motion');
    const progress = () => { const r = stage.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };

    let raf = 0;
    const update = () => {
      raf = 0;
      const pin = pinned(), p = progress();
      panels.forEach((el, i) => {
        const k = p * n - i;
        el.inert = pin && !(k > -0.06 && (k < 0.94 || i === n - 1)); // in step with the fade in section 41
      });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(update); };

    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#d-"]');
      if (!a || !pinned()) return;
      const i = panels.findIndex((el) => '#' + el.id === a.getAttribute('href'));
      if (i < 0) return;
      e.preventDefault();
      const top = stage.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + ((i + 0.06) / n) * (stage.offsetHeight - innerHeight), behavior: 'smooth' });
      history.replaceState(null, '', a.getAttribute('href'));
    };

    update();
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('motionchange', ask);
    document.addEventListener('click', click);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask); removeEventListener('resize', ask); removeEventListener('motionchange', ask);
      document.removeEventListener('click', click);
    };
  }, []);
  return null;
}
