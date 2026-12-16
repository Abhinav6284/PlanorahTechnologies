'use client';
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export type Tab = { id: string; label: string; text: string; panel: ReactNode };

/** Accessible tabs. 'top': cards above a wide panel. 'side': a list beside the panel, with the open item expanded. */
export default function Tabs({ tabs, kind, label }: { tabs: Tab[]; kind: 'top' | 'side'; label: string }) {
  const [on, setOn] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (on + d + tabs.length) % tabs.length;
    setOn(n);
    refs.current[n]?.focus();
  };
  return (
    <div className={`tabs tabs--${kind}`}>
      <div className="tabs-list" role="tablist" aria-label={label} aria-orientation={kind === 'side' ? 'vertical' : 'horizontal'} onKeyDown={key}>
        {tabs.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${uid}-t${i}`} aria-controls={`${uid}-p${i}`}
            aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>
            <b>{t.label}</b><span>{t.text}</span>
          </button>
        ))}
      </div>
      {tabs.map((t, i) => <div key={t.id} className="tabs-panel" role="tabpanel" id={`${uid}-p${i}`} aria-labelledby={`${uid}-t${i}`} hidden={i !== on}>{t.panel}</div>)}
    </div>
  );
}
