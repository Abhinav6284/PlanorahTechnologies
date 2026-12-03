"use client";

import { useEffect, useState } from "react";
import { plan } from "@/lib/content/dpdp";

const KEY = "planorah-security-90-day-checklist";
const total = plan.reduce((n, p) => n + p.items.length, 0);

export function ChecklistBoard() {
  const [done, setDone] = useState<string[]>([]);

  // Restore ticks saved in this browser (after hydration, so server and client markup match).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setDone(saved); // eslint-disable-line react-hooks/set-state-in-effect
    } catch {}
  }, []);

  function toggle(item: string) {
    setDone((cur) => {
      const nextDone = cur.includes(item) ? cur.filter((x) => x !== item) : [...cur, item];
      try {
        localStorage.setItem(KEY, JSON.stringify(nextDone));
      } catch {}
      return nextDone;
    });
  }

  return (
    <div>
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex w-48 gap-1" aria-hidden="true">
            {Array.from({ length: total }).map((_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i < done.length ? "bg-accent" : "bg-white/[0.08]"}`} />
            ))}
          </div>
          <span className="tabular text-[14px] text-ink-3" aria-live="polite">
            {done.length} of {total} done
          </span>
        </div>
        <div className="flex gap-4 text-[14px]">
          {done.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setDone([]);
                try {
                  localStorage.removeItem(KEY);
                } catch {}
              }}
              className="text-ink-3 transition-colors hover:text-ink"
            >
              Clear
            </button>
          )}
          <button type="button" onClick={() => window.print()} className="text-ink-2 transition-colors hover:text-ink">
            Print or save as PDF
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plan.map((p) => (
          <section key={p.when} className="print-card rounded-2xl bg-surface p-7 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]" aria-labelledby={`phase-${p.when}`}>
            <p className="text-[13px] text-ink-3">{p.when}</p>
            <h2 id={`phase-${p.when}`} className="mt-1 text-[20px] font-[540] tracking-[-0.025em] text-ink">
              {p.t}
            </h2>
            <ul className="mt-6 space-y-1">
              {p.items.map((it) => {
                const on = done.includes(it);
                return (
                  <li key={it}>
                    <label className="group flex cursor-pointer items-start gap-3 rounded-lg py-2 text-[15px] leading-[1.5]">
                      <input type="checkbox" checked={on} onChange={() => toggle(it)} className="peer sr-only" />
                      <span
                        aria-hidden="true"
                        className={`print-box mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent ${
                          on ? "bg-accent text-bg" : "bg-surface-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] group-hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.3)]"
                        }`}
                      >
                        {on && (
                          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      <span className={on ? "text-ink-3 line-through decoration-white/20" : "text-ink-2"}>{it}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
