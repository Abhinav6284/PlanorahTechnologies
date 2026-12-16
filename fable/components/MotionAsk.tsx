'use client';
import { useEffect, useState } from 'react';

/**
 * Many PCs have animations switched off in Windows without their owner knowing. The site respects that setting,
 * and this asks once instead of leaving them with a still page. Either answer is remembered (also used by MotionToggle).
 */
export default function MotionAsk() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    let saved: string | null = null;
    try { saved = localStorage.getItem('motion'); } catch { /* private mode: ask again next time */ }
    setShow(saved === null && !root.classList.contains('motion'));
    const changed = () => { if (root.classList.contains('motion')) setShow(false); };
    addEventListener('motionchange', changed);
    return () => removeEventListener('motionchange', changed);
  }, []);
  if (!show) return null;
  const answer = (on: boolean) => {
    try { localStorage.setItem('motion', on ? '1' : '0'); } catch { /* applies to this visit only */ }
    setShow(false);
    if (on) { document.documentElement.classList.add('motion'); dispatchEvent(new Event('motionchange')); }
  };
  return (
    <div className="mo-ask" role="region" aria-label="Animation">
      <p>Animations are off on this device.</p>
      <button type="button" className="btn" onClick={() => answer(true)}>Turn on effects</button>
      <button type="button" className="mo-no" onClick={() => answer(false)}>Keep off</button>
    </div>
  );
}
