/* ══════════════════════════════════════════════════════════════
   A/B test scaffolding. Every experiment is OFF until `enabled` is true and has at least two
   variants. A visitor is bucketed once (stable random id in localStorage) and the exposure is
   sent as `experiment_exposure`. Variant "a" is always the control: the copy in lib/content.
   Do not report a winner without enough real traffic to support it.
   ══════════════════════════════════════════════════════════════ */
'use client';
import { useEffect, useState } from 'react';
import { track } from './analytics';

export const EXPERIMENTS = {
  hero_headline: { enabled: false, variants: { a: 'Websites, apps and software for growing businesses.', b: 'Technology that brings customers in and runs the business behind them.' } },
  hero_primary_cta: { enabled: false, variants: { a: 'Get a quote', b: 'Plan my next move' } },
  form_length: { enabled: false, variants: { a: 'short', b: 'with-budget' } },
  service_positioning: { enabled: false, variants: { a: 'outcome-first', b: 'deliverables-first' } },
} as const;

type Ex = typeof EXPERIMENTS;
export type ExperimentId = keyof Ex;

function visitorId() {
  try {
    let id = localStorage.getItem('pl_vid');
    if (!id) { id = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('pl_vid', id); }
    return id;
  } catch { return 'anon'; }
}

function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/** Returns the variant key for this visitor ("a" during server render and when the test is off). */
export function useVariant<K extends ExperimentId>(id: K): keyof Ex[K]['variants'] {
  const ex = EXPERIMENTS[id];
  const keys = Object.keys(ex.variants) as (keyof Ex[K]['variants'])[];
  const [v, setV] = useState<keyof Ex[K]['variants']>(keys[0]);
  useEffect(() => {
    if (!ex.enabled || keys.length < 2) return;
    const pick = keys[hash(visitorId() + ':' + id) % keys.length];
    setV(pick);
    track('experiment_exposure', { experiment: id, variant: String(pick) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  return v;
}
