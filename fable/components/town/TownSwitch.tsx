'use client';
import { useEffect, useState } from 'react';

/**
 * The town is a choice. Every visitor gets the green opening; the town's code loads only after a press on this button.
 * The button is not shown where the town would run badly: no WebGL 2, graphics drawn by the processor, very little memory, or data saving.
 * ?town=1 in the address shows it anyway (for testing).
 */
function able() {
  try {
    if (/[?&]town=1/.test(location.search)) return true;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false;
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
}

const root = () => document.documentElement;

export function TownOpen() {
  const [state, setState] = useState<'no' | 'ask' | 'wait'>('no');
  useEffect(() => {
    setState(able() ? 'ask' : 'no');
    let timer = 0;
    const ready = () => {
      if (root().classList.contains('town-on')) return;
      root().classList.add('town-on'); setState('ask');
      // Choosing the town is choosing its movement, for this visit only.
      if (!root().classList.contains('motion')) { root().classList.add('motion'); dispatchEvent(new Event('motionchange')); }
      timer = window.setTimeout(() => document.getElementById('town')?.scrollIntoView({ behavior: 'smooth' }), 350);
    };
    const fail = () => setState('no');
    addEventListener('town:ready', ready); addEventListener('town:fail', fail);
    return () => { clearTimeout(timer); removeEventListener('town:ready', ready); removeEventListener('town:fail', fail); };
  }, []);
  // Last in its row and invisible, not absent, until we know: nothing moves when it appears.
  const go = () => { setState('wait'); dispatchEvent(new Event('town:open')); };
  return <button type="button" className="btn btn--paper" style={state === 'no' ? { visibility: 'hidden' } : undefined} onClick={go} disabled={state === 'wait'} aria-live="polite" data-event="hero_cta_click" data-label="town">{state === 'wait' ? 'Loading the town' : 'See our 3D town'}</button>;
}

export function TownClose() {
  const back = () => { scrollTo({ top: 0, behavior: 'instant' }); root().classList.remove('town-on'); dispatchEvent(new Event('motionchange')); };
  return <button type="button" className="rd-leave" onClick={back}>Leave the town</button>;
}
