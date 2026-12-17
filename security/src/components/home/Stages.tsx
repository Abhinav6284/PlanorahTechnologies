"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { solutionBySlug } from "@/lib/content/solutions";
import { Arrow } from "../ui/Button";

type Stage = { tab: string; title: string; body: string; slugs: [string, string]; plate: ReactNode };

/** Six engagements in three stages. A square plate of the product on the left, tabs and actions on the right. */
export function Stages({ plates }: { plates: [ReactNode, ReactNode, ReactNode] }) {
  const stages: Stage[] = [
    {
      tab: "Assess",
      title: "Find out where you stand",
      body: "We read your code paths, data flows and vendor list against the Act and the Rules, then map every place personal data lives.",
      slugs: ["readiness-assessment", "data-discovery"],
      plate: plates[0],
    },
    {
      tab: "Build",
      title: "Fix it in the product",
      body: "Notices, consent, retention and deletion built into the product with your engineers, so requests actually complete.",
      slugs: ["privacy-implementation", "rights-workflows"],
      plate: plates[1],
    },
    {
      tab: "Protect",
      title: "Keep it fixed",
      body: "Safeguards you can demonstrate, and a privacy and security function that stays with you as you ship.",
      slugs: ["safeguards-review", "ongoing-support"],
      plate: plates[2],
    },
  ];
  const [i, setI] = useState(0);
  const s = stages[i];

  return (
    <section aria-labelledby="stages-title" className="bg-bg text-ink">
      <div className="grid lg:min-h-[88svh] lg:grid-cols-2">
        {/* The plate: the product, cropped square */}
        <div className="flex flex-col justify-center p-5 md:p-10">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-teal">
            {stages.map((st, k) => (
              <div
                key={st.tab}
                aria-hidden={k !== i}
                className={`absolute left-6 top-6 w-[720px] transition-[opacity,transform] duration-500 ease-out md:left-10 md:top-10 md:w-[820px] ${
                  k === i ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
                }`}
              >
                {st.plate}
              </div>
            ))}
          </div>
          <p className="t-small mt-4 text-ink-3">Illustration · sample data</p>
        </div>

        {/* The text column */}
        <div className="flex flex-col justify-between gap-12 px-5 pb-10 md:px-10 lg:py-10 lg:pl-6">
          <div>
            <h2 id="stages-title" className="t-heading max-w-[18ch]">
              Six engagements in three stages
            </h2>
            <div role="tablist" aria-label="Stages" className="mt-10 flex gap-8">
              {stages.map((st, k) => (
                <button
                  key={st.tab}
                  role="tab"
                  id={`stage-tab-${k}`}
                  aria-selected={k === i}
                  aria-controls="stage-panel"
                  onClick={() => setI(k)}
                  className={`t-lead border-b-4 pb-1 font-bold transition-colors duration-200 ${
                    k === i ? "border-accent text-ink" : "border-transparent text-ink-2 hover:text-ink"
                  }`}
                >
                  {st.tab}
                </button>
              ))}
            </div>
          </div>

          <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${i}`} key={s.tab} className="rise">
            <h3 className="heading text-[clamp(1.8rem,1.3rem+1.5vw,2.6rem)]">{s.title}</h3>
            <p className="t-body mt-6 max-w-[42ch] text-ink-2">{s.body}</p>
            <ul className="mt-10 space-y-6">
              {s.slugs.map((slug) => {
                const sol = solutionBySlug(slug)!;
                return (
                  <li key={slug}>
                    <Link href={`/solutions/${slug}`} className="group/btn block max-w-[46ch]">
                      <span className="t-lead inline-flex items-center gap-2 font-bold text-ink transition-colors group-hover/btn:text-accent-ink">
                        {sol.title} <Arrow />
                      </span>
                      <span className="t-body mt-1 block text-ink-2">
                        {sol.short} {sol.duration ? `Typically ${sol.duration}.` : ""}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link
              href="/solutions"
              className="group/btn flex h-[72px] items-center justify-between rounded-2xl bg-deep px-6 text-[18px] font-bold text-white transition-colors hover:bg-teal"
            >
              See all six solutions <Arrow />
            </Link>
            <Link
              href="/contact"
              className="group/btn flex h-[72px] items-center justify-between rounded-2xl bg-surface-2 px-6 text-[18px] font-bold text-ink transition-colors hover:bg-surface-3"
            >
              Book a consultation <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
