import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal, RevealItem } from "../ui/Reveal";

/** Section heading row used across detail pages: heading left, short intro right. */
export function SectionHead({ id, title, intro }: { id: string; title: string; intro?: ReactNode }) {
  return (
    <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
      <RevealItem as="h2" className="heading text-[clamp(2rem,3.8vw,3.2rem)] text-ink md:col-span-7">
        <span id={id}>{title}</span>
      </RevealItem>
      {intro && (
        <RevealItem as="p" className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-4 md:col-start-9">
          {intro}
        </RevealItem>
      )}
    </Reveal>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((f) => (
        <details key={f.q} className="group border-t border-line py-6 last:border-b">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-[520] tracking-[-0.015em] text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="mt-1 text-ink-3 transition-transform duration-300 group-open:rotate-45">
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M8 3v10M3 8h10" />
              </svg>
            </span>
          </summary>
          <p className="mt-4 max-w-[40rem] text-[16px] leading-[1.65] text-ink-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Rows of links to related pages, each with a one-line description. */
export function LinkRows({ items }: { items: { href: string; title: string; d: string; meta?: string }[] }) {
  return (
    <Reveal as="ul" stagger={0.05}>
      {items.map((it) => (
        <RevealItem as="li" key={it.href} y={10}>
          <Link
            href={it.href}
            className="group grid gap-1 border-t border-line py-6 transition-colors sm:grid-cols-[1fr_1.4fr_auto] sm:items-center sm:gap-8"
          >
            <span className="flex items-baseline gap-3">
              <span className="text-[19px] font-[520] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-ink">{it.title}</span>
              {it.meta && <span className="text-[13px] text-ink-3">{it.meta}</span>}
            </span>
            <span className="text-[15px] leading-snug text-ink-3">{it.d}</span>
            <span aria-hidden="true" className="hidden text-ink-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink sm:block">
              →
            </span>
          </Link>
        </RevealItem>
      ))}
    </Reveal>
  );
}

export function PrevNext({ prev, next }: { prev?: { href: string; label: string }; next?: { href: string; label: string } }) {
  return (
    <nav aria-label="More pages" className="frame grid gap-4 border-t border-line py-10 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="group">
          <span className="text-[13px] text-ink-3">Previous</span>
          <span className="mt-1 block text-[18px] font-[520] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-ink">
            ← {prev.label}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="group sm:text-right">
          <span className="text-[13px] text-ink-3">Next</span>
          <span className="mt-1 block text-[18px] font-[520] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-ink">
            {next.label} →
          </span>
        </Link>
      )}
    </nav>
  );
}

export function CodeBlock({ caption, lang, source }: { caption: string; lang: string; source: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-[#0b0d11] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3 text-[12.5px] text-ink-3">
        <span>Example</span>
        <span className="font-mono">{lang}</span>
      </div>
      <pre className="overflow-x-auto px-5 py-5 text-[13.5px] leading-[1.7] text-ink-2">
        <code className="font-mono">{source}</code>
      </pre>
      <figcaption className="border-t border-white/[0.06] px-5 py-3.5 text-[13px] text-ink-3">{caption}</figcaption>
    </figure>
  );
}

/** Small checklist with accent ticks. */
export function Ticks({ items, cols = 1 }: { items: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-10 gap-y-4 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-[16px] leading-[1.55] text-ink">
          <svg viewBox="0 0 16 16" className="mt-[4px] h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t}
        </li>
      ))}
    </ul>
  );
}
