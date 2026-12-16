'use client';
import { useEffect, useRef } from 'react';

/**
 * A quiet film loop behind a dark section, in place of the fluted light (section 42). It loads and plays only while
 * on screen and only with html.motion; otherwise the poster stands still. Loops are encoded forward then backward,
 * so the seam does not show.
 */
export default function LoopFilm({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (!document.documentElement.classList.contains('motion')) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className="hx-glass is-on hx-loop" src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
