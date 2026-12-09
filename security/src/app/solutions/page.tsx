import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { DataMapFragment, RightsFlowFragment } from "@/components/Fragments";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Check } from "@/components/sections/SolutionsIndex";
import { services } from "@/lib/site";
import { JumpList } from "@/components/JumpList";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "DPDP readiness assessments, data discovery and mapping, privacy implementation, rights and deletion workflows, security safeguards reviews and ongoing compliance support for software companies.",
};

const phases = [
  { when: "Week 1", t: "Discover", d: "Kick-off with founders and engineering. We read your architecture, vendors and notices, and map where personal data lives." },
  { when: "Weeks 2–3", t: "Assess", d: "Obligation-by-obligation review against the Act and Rules, plus a review against a safeguards baseline: access, encryption, logging and backups." },
  { when: "Week 4", t: "Plan", d: "A risk-ranked remediation plan with owners and estimates, delivered as tasks your team can pick up immediately." },
  { when: "Ongoing", t: "Implement and maintain", d: "We pair with your engineers on fixes, review new features and vendors, and keep your records current." },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        kicker="Solutions"
        title={
          <>
            Readiness, built
            <br />
            into the product.
          </>
        }
        aside={<JumpList label="Engagements" items={services.map((s) => ({ href: `#${s.slug}`, label: s.title }))} />}
        intro="Six engagements that take a software company from “we should look at DPDP” to controls that run in production. Start with an assessment, or bring us in where you are stuck."
      />

      <section aria-label="Engagements" className="pb-16 md:pb-24">
        <div className="frame">
          {services.map((s, i) => (
            <Fragment key={s.slug}>
              <Reveal as="div" className="grid scroll-mt-28 gap-8 border-t border-line py-14 md:py-20 lg:grid-cols-12" stagger={0.07}>
                <div id={s.slug} className="lg:col-span-4">
                  <RevealItem as="h2" className="heading text-[clamp(1.75rem,2.8vw,2.4rem)] text-ink">
                    <Link href={`/solutions/${s.slug}`} className="transition-colors hover:text-accent-ink">
                      {s.title}
                    </Link>
                  </RevealItem>
                  <RevealItem as="p" className="mt-4 text-[16px] leading-relaxed text-ink-3">
                    {s.short}
                  </RevealItem>
                  <RevealItem as="p" className="mt-6 text-[14px] text-ink-3">
                    Typical length <span className="text-ink-2">{s.duration}</span>
                  </RevealItem>
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <RevealItem as="p" className="text-[18px] leading-[1.6] text-ink">
                    {s.summary}
                  </RevealItem>
                  <RevealItem>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-[15px] text-ink-2">
                          <Check />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </RevealItem>
                  <RevealItem as="p" className="mt-8 rounded-xl bg-surface px-5 py-4 text-[15px] text-ink-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]">
                    <span className="text-ink">Outcome.</span> {s.outcome}
                  </RevealItem>
                  <RevealItem>
                    <Link
                      href={`/solutions/${s.slug}`}
                      className="group mt-6 inline-flex items-center gap-1.5 text-[15px] text-ink-2 transition-colors hover:text-ink"
                    >
                      Scope, process and FAQs
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                    </Link>
                  </RevealItem>
                </div>
              </Reveal>
              {i === 1 && (
                <Reveal className="pb-14 md:pb-20">
                  <RevealItem>
                    <DataMapFragment />
                  </RevealItem>
                </Reveal>
              )}
              {i === 3 && (
                <Reveal className="pb-14 md:pb-20">
                  <RevealItem>
                    <RightsFlowFragment />
                  </RevealItem>
                </Reveal>
              )}
            </Fragment>
          ))}
        </div>
      </section>

      <section className="bg-bg-2 py-28 md:py-32" aria-labelledby="process-title">
        <div className="frame">
          <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
            <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink md:col-span-7">
              <span id="process-title">How an engagement runs.</span>
            </RevealItem>
            <RevealItem as="p" className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-4 md:col-start-9">
              A typical readiness assessment takes four weeks and about four hours of your team’s time each week.
            </RevealItem>
          </Reveal>
          <Reveal as="ol" className="mt-16 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8" stagger={0.08}>
            {phases.map((p, i) => (
              <RevealItem as="li" key={p.t} className="relative pt-8">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/[0.08]" />
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[-4px] h-[9px] w-[9px] rounded-full ${i === 0 ? "bg-accent shadow-[0_0_12px_rgb(239_131_84/0.9)]" : "bg-ink-3"}`}
                />
                <p className="text-[13px] text-ink-3">{p.when}</p>
                <h3 className="mt-2 text-[20px] font-[540] tracking-[-0.025em] text-ink">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{p.d}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <FinalCta title="Not sure where to start?" body="A free 30-minute consultation is enough to tell you which engagement, if any, you need first." />
    </>
  );
}
