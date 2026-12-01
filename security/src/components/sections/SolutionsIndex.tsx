"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { services } from "@/lib/site";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Button } from "../ui/Button";

export function SolutionsIndex() {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <section className="relative py-28 md:py-36" aria-labelledby="solutions-title">
      <div className="frame">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink md:col-span-7">
            <span id="solutions-title">From first assessment to everyday practice.</span>
          </RevealItem>
          <RevealItem as="p" className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-4 md:col-start-9">
            Six engagements, used alone or together. Each one ends in changes to your product and your processes,
            not a binder of policies.
          </RevealItem>
        </Reveal>

        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-12">
          <ul className="md:col-span-6" role="tablist" aria-label="Planorah Security solutions" aria-orientation="vertical">
            {services.map((svc, i) => {
              const on = i === active;
              return (
                <li key={svc.slug} className="border-t border-line last:border-b">
                  <button
                    type="button"
                    role="tab"
                    id={`svc-tab-${svc.slug}`}
                    aria-selected={on}
                    aria-controls="svc-panel"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover)").matches) setActive(i);
                    }}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
                  >
                    <span
                      className={`text-[clamp(1.35rem,2.2vw,1.9rem)] font-[520] tracking-[-0.03em] transition-colors duration-300 ${
                        on ? "text-ink" : "text-ink-4 group-hover:text-ink-3"
                      }`}
                    >
                      {svc.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                        on ? "bg-accent shadow-[0_0_14px_rgb(123_147_255/0.9)]" : "bg-white/10"
                      }`}
                    />
                  </button>
                  {/* Phone: details open beneath the active item */}
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden md:hidden"
                      >
                        <Detail svc={svc} compact />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:col-span-5 md:col-start-8 md:block">
            <div
              id="svc-panel"
              role="tabpanel"
              aria-labelledby={`svc-tab-${s.slug}`}
              className="relative sticky top-32 overflow-hidden rounded-2xl bg-surface p-8 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]"
            >
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-60" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Detail svc={s} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <Button href="/solutions" variant="secondary" arrow>
            See how each engagement works
          </Button>
        </div>
      </div>
    </section>
  );
}

function Detail({ svc, compact }: { svc: (typeof services)[number]; compact?: boolean }) {
  return (
    <div className={compact ? "pb-7" : ""}>
      {!compact && <h3 className="text-[22px] font-[540] tracking-[-0.025em] text-ink">{svc.title}</h3>}
      <p className={`${compact ? "" : "mt-4"} text-[16px] leading-[1.65] text-ink-2`}>{svc.summary}</p>
      <ul className="mt-6 space-y-2.5">
        {svc.deliverables.map((d) => (
          <li key={d} className="flex items-start gap-3 text-[15px] text-ink">
            <Check />
            {d}
          </li>
        ))}
      </ul>
      <div className="mt-7 flex items-center justify-between gap-4 border-t border-line pt-5 text-[14px]">
        <span className="text-ink-3">
          Typical length <span className="text-ink-2">{svc.duration}</span>
        </span>
        <Link href={`/solutions#${svc.slug}`} className="text-ink-2 transition-colors hover:text-ink">
          Details →
        </Link>
      </div>
    </div>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-[3px] h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
