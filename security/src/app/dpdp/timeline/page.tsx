import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { DpdpTimeline } from "@/components/DpdpTimeline";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { phases } from "@/lib/content/dpdp";

export const metadata: Metadata = {
  title: "DPDP timeline",
  description: "When India’s DPDP Rules, 2025 take effect: the Board from November 2025, consent managers from November 2026, and every core obligation from May 2027.",
};

export default function TimelinePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/dpdp", label: "DPDP" }]}
        title="Timeline."
        intro="The DPDP Rules, 2025 were notified in November 2025 and come into force in three phases. Most obligations a software company must meet apply from May 2027."
      />

      <section className="pb-24 md:pb-32" aria-label="Timeline">
        <div className="frame">
          <DpdpTimeline />
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-label="What applies when">
        <div className="frame">
          {phases.map((p, i) => (
            <Reveal key={p.when} className="grid gap-8 border-t border-line py-12 first:border-t-0 first:pt-0 md:py-16 lg:grid-cols-12" stagger={0.07}>
              <div className="lg:col-span-4">
                <RevealItem as="p" className={`text-[14px] ${i === 2 ? "text-accent-ink" : "text-ink-3"}`}>
                  {p.when}
                </RevealItem>
                <RevealItem as="h2" className="heading mt-2 text-[clamp(1.75rem,2.8vw,2.4rem)] text-ink">
                  {p.t}
                </RevealItem>
              </div>
              <RevealItem as="p" className="text-[17px] leading-[1.65] text-ink-2 lg:col-span-4">
                {p.d}
              </RevealItem>
              <RevealItem className="lg:col-span-4">
                <ul className="space-y-2.5">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15.5px] leading-snug text-ink">
                      <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            </Reveal>
          ))}
          <p className="mt-6 text-[13px] text-ink-4">
            Dates are counted from publication of the Rules in November 2025. Confirm against the official Gazette.
          </p>
        </div>
      </section>

      <FinalCta title="Months, not years." body="A typical software company needs a quarter to reach a defensible baseline. Starting now leaves time to do it properly." />
    </>
  );
}
