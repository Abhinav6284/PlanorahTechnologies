import type { CSSProperties } from 'react';
import { ALL_ITEMS } from '@/lib/content/services';

const ROWS = [0, 1, 2, 3].map((r) => ALL_ITEMS.filter((_, i) => i % 4 === r));

/** Every service, drifting past the light in four rows (section 41). The rows are decoration; the real lists are on the page. */
export default function Wall({ title, text }: { title: string; text: string }) {
  return (
    <section className="hx-wall" data-scroll="through" aria-labelledby="wall-h">
      <div className="wrap hx-wall-head">
        <h2 id="wall-h" className="hx-d hx-h2">{title}</h2>
        <p>{text}</p>
      </div>
      <div className="hx-rows" aria-hidden="true">
        {ROWS.map((r, i) => <p key={i} className="hx-row hx-d" style={{ '--dir': i % 2 ? 1 : -1 } as CSSProperties}>{[...r, ...r].map((x, k) => <span key={k}>{x}</span>)}</p>)}
      </div>
    </section>
  );
}
