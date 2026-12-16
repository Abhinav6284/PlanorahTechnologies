'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * The ten-second brand film (source: planorah-intro-site, rendered with Remotion). It plays once, muted, when it comes
 * into view, and rests on the logo. With reduced motion or Save-Data it waits on a poster until the visitor presses play.
 */
export default function IntroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'ended'>('idle');
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const v = ref.current;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!v || conn?.saveData || !document.documentElement.classList.contains('motion')) return;
    setAuto(true);
    let seen = false;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.preload = 'auto'; near.disconnect(); } }, { rootMargin: '800px 0px' });
    const view = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.5 && !seen) { seen = true; v.play().catch(() => setAuto(false)); }
      if (!e.isIntersecting && !v.paused) v.pause();
    }, { threshold: [0, 0.5] });
    near.observe(v); view.observe(v);
    return () => { near.disconnect(); view.disconnect(); };
  }, []);

  // On a busy device the decoder can fall behind and never resume, although the file is fully downloaded.
  // A tiny seek restarts it.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let last = -1;
    const timer = window.setInterval(() => {
      const ready = v.buffered.length > 0 && v.buffered.end(v.buffered.length - 1) > v.currentTime + 0.1;
      if (!v.paused && !v.seeking && ready && v.currentTime === last) v.currentTime = last + 0.05;
      last = v.paused ? -1 : v.currentTime;
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  const label = state === 'playing' ? 'Pause' : state === 'ended' ? 'Play again' : 'Play';

  return (
    <div className="film-frame">
      <video ref={ref} src="/assets/video/intro.mp4" poster={auto ? undefined : '/assets/video/intro-poster.webp'} width={1920} height={1080}
        muted playsInline preload="none" aria-label="Planorah film: What if technology could do more? Imagine. Build. Transform."
        onPlay={() => setState('playing')} onPause={(e) => setState(e.currentTarget.ended ? 'ended' : 'paused')} onEnded={() => setState('ended')} />
      <button type="button" className="film-btn" onClick={toggle} aria-label={`${label} the Planorah film`}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{state === 'playing' ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5l11 7-11 7z" />}</svg>
        {label}
      </button>
    </div>
  );
}
