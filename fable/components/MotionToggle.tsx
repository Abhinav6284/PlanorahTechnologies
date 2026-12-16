'use client';
import { useEffect, useState } from 'react';

/** Lets a visitor turn scroll motion on or off. The default follows the device's reduced-motion setting. */
export default function MotionToggle() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => setOn(document.documentElement.classList.contains('motion'));
    read(); addEventListener('motionchange', read);
    return () => removeEventListener('motionchange', read);
  }, []);
  if (on === null) return null;
  const flip = () => {
    const next = !on;
    document.documentElement.classList.toggle('motion', next);
    try { localStorage.setItem('motion', next ? '1' : '0'); } catch { /* private mode: applies to this page only */ }
    setOn(next);
    dispatchEvent(new Event('motionchange'));
  };
  return <button type="button" className="motion-toggle" onClick={flip}>{on ? 'Turn animation off' : 'Turn animation on'}</button>;
}
