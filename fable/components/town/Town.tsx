'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Aim, Town as Engine } from '@/lib/town/scene';
import { STOPS, type Stop } from '@/lib/town/path';

/**
 * The paper town behind every page: one canvas, fixed behind the content, seen through the parts of a page marked data-view.
 * On the home page the scroll position rides the bicycle from one data-stop to the next. Other pages each look at their own street.
 * Without WebGL the sky in fable.css shows instead. With motion off it draws a single still picture.
 */
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const linger = (k: number) => k * 0.45 + k * k * (3 - 2 * k) * 0.55; // slows down at each stop

function storyAim(vh: number, narrow: boolean): Aim | null {
  const stops = [...document.querySelectorAll<HTMLElement>('[data-stop]')].map((el) => { const r = el.getBoundingClientRect(), s = el.dataset.stop!; return { mid: r.top + r.height / 2, s }; });
  if (stops.length < 2) return null; // between pages
  const u = (s: string) => (s === 'start' ? 0 : s === 'rise' ? 1 : STOPS[s as Stop]);
  let i = 0; while (i < stops.length - 2 && stops[i + 1].mid < vh / 2) i++;
  const a = stops[i], b = stops[i + 1], k = c01((vh / 2 - a.mid) / Math.max(1, b.mid - a.mid));
  const rise = b.s === 'rise' ? c01((k - 0.42) / 0.5) : 0;
  const ride = b.s === 'rise' ? c01(k / 0.6) : linger(k);
  const start = i === 0 ? 1 - c01(k * 2) : 0;
  return { u: u(a.s) + (u(b.s) - u(a.s)) * ride, rise, shift: narrow ? [0, start * 0.17 - (1 - start) * (0.36 - rise * 0.2)] : [0.17 + rise * 0.06, start * 0.05] };
}

/** No such page: that part of town is still blank paper. */
const BLANK: Aim = { front: -1, u: 0.335, shot: { dist: 30, high: 7, look: 3 } };

export default function Town({ views }: { views: Record<string, Aim> }) {
  const path = usePathname(), canvas = useRef<HTMLCanvasElement>(null), engine = useRef<Engine | null>(null), where = useRef(path);
  const [ready, setReady] = useState(false);
  where.current = path;

  useEffect(() => {
    const cv = canvas.current!, root = document.documentElement;
    let raf = 0, last = 0, dead = false, shown = true, first = true;

    const viewOf = (p: string): Aim => { const v = views[p.endsWith('/') ? p : p + '/']; return v ? { front: 2, ...v } : { ...BLANK }; };
    const aimNow = () => {
      const e = engine.current!, narrow = innerWidth < 820, home = where.current === '/', vh = innerHeight;
      if (!root.classList.contains('motion')) { // one picture for the page, whatever the scroll position
        const v: Aim = home ? { u: 0.012, front: 2 } : viewOf(where.current);
        Object.assign(e.aim, { rise: 0, front: v.front, u: v.u, shot: v.shot, shift: narrow ? [0, home ? 0.1 : -0.3] : [0.2, 0] });
        return;
      }
      const aim = home ? storyAim(vh, narrow) : viewOf(where.current);
      if (!aim) return;
      if (!home) { aim.u += Math.min(0.03, (scrollY / Math.max(1, document.body.scrollHeight - vh)) * 0.03); aim.shift = narrow ? [0, -0.3] : [0.2, 0]; }
      e.aim.u = aim.u; e.aim.rise = aim.rise ?? 0; e.aim.front = aim.front; e.aim.shot = aim.shot; e.aim.shift = aim.shift ?? [0, 0];
    };
    const looking = () => root.classList.contains('town-on') && [...document.querySelectorAll('[data-view]')].some((el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    const paint = (time: number) => {
      raf = 0; if (dead || !engine.current) return;
      const still = !root.classList.contains('motion'), dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016); last = time;
      if (looking() && (first || still || !document.querySelector('.ride[data-shut]'))) {
        aimNow();
        if (first || still) { engine.current.jump(); first = false; }
        engine.current.frame(still ? 0 : dt);
        root.style.setProperty('--ride', String(c01(engine.current.state.u)));
      }
      if (!still && shown) raf = requestAnimationFrame(paint);
    };
    const wake = () => { if (!raf && engine.current) { last = 0; raf = requestAnimationFrame(paint); } };
    const size = () => { engine.current?.size(innerWidth, innerHeight, Math.min(devicePixelRatio, innerWidth < 820 ? 1.6 : 1.75)); wake(); };
    const vis = () => { shown = !document.hidden; if (shown) wake(); };
    const point = (ev: PointerEvent) => { if (ev.pointerType === 'mouse') engine.current?.point((ev.clientX / innerWidth) * 2 - 1, (ev.clientY / innerHeight) * 2 - 1); };
    const ring = () => engine.current?.ring();

    // Loaded only when a visitor asks for the town (TownSwitch.tsx). Asked again later, it is already here.
    let asked = false;
    const load = async () => {
      if (asked) { if (engine.current) dispatchEvent(new Event('town:ready')); return; }
      asked = true;
      try {
        const { createTown } = await import('@/lib/town/scene');
        if (dead) return;
        const e = await createTown(cv, getComputedStyle(root).getPropertyValue('--font-anek').split(',')[0] || 'sans-serif');
        if (dead) return e.dispose();
        engine.current = e; size(); setReady(true); dispatchEvent(new Event('town:ready'));
        if (process.env.NODE_ENV !== 'production') (window as unknown as { town: Engine }).town = e;
      } catch (err) { console.warn('[town] not drawn:', err); asked = false; dispatchEvent(new Event('town:fail')); }
    };
    addEventListener('town:open', load);
    addEventListener('resize', size); addEventListener('scroll', wake, { passive: true }); addEventListener('motionchange', wake); addEventListener('pointermove', point, { passive: true }); addEventListener('town:bell', ring);
    document.addEventListener('visibilitychange', vis);
    return () => { dead = true; removeEventListener('town:open', load); cancelAnimationFrame(raf); engine.current?.dispose(); engine.current = null; removeEventListener('resize', size); removeEventListener('scroll', wake); removeEventListener('motionchange', wake); removeEventListener('pointermove', point); removeEventListener('town:bell', ring); document.removeEventListener('visibilitychange', vis); };
  }, [views]);

  // With motion off a page change needs one new picture; with motion on the loop is already running.
  useEffect(() => { if (ready) dispatchEvent(new Event('motionchange')); }, [path, ready]);

  return <canvas ref={canvas} className={'town' + (ready ? ' is-on' : '')} aria-hidden="true" />;
}
