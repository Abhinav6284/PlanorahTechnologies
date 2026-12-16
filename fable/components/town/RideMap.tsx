'use client';
import { useRef } from 'react';
import { CHAPTERS } from '@/lib/content/fable';
import { K, STOPS, at } from '@/lib/town/path';

const n = (x: number) => x.toFixed(1);
const dot = (u: number) => { const p = at(u); return { x: n(p.x / K + 256), y: n(p.z / K + 261) }; };
const ROAD = 'M' + Array.from({ length: 97 }, (_, i) => { const p = dot(i / 96); return `${p.x} ${p.y}`; }).join('L');

/** The way round, drawn on the mark. Each dot is a chapter. The bell rings. */
export default function RideMap() {
  const audio = useRef<AudioContext | null>(null);
  const bell = () => {
    dispatchEvent(new Event('town:bell'));
    const a = (audio.current ??= new AudioContext()); void a.resume();
    [0, .16].forEach((at) => [2093, 3322, 4699].forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09 / (i + 1), t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1 / (i * .6 + 1)); o.connect(g).connect(a.destination); o.start(t); o.stop(t + 1.2);
    }));
  };
  return (
    <div className="rd-map">
      <nav aria-label="Chapters">
        <svg viewBox="32 37 448 448" role="presentation">
          <path className="rd-road" d={ROAD} /><path className="rd-road rd-road--done" d={ROAD} pathLength={1} />
          {CHAPTERS.map((c) => { const p = dot(STOPS[c.stop]); return <a key={c.stop} href={`#ch-${c.stop}`} aria-label={c.title}><circle cx={p.x} cy={p.y} r="30" className="rd-hit" /><circle cx={p.x} cy={p.y} r="15" className="rd-dot" style={{ ['--at' as string]: STOPS[c.stop] }} /></a>; })}
        </svg>
      </nav>
      <button type="button" onClick={bell}>Ring the bell</button>
    </div>
  );
}
