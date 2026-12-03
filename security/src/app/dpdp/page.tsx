import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { DpdpTimeline } from "@/components/DpdpTimeline";
import { FinalCta } from "@/components/sections/FinalCta";
import { Faqs, LinkRows, SectionHead } from "@/components/detail/Blocks";
import { JumpList } from "@/components/JumpList";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { obligations } from "@/lib/content/obligations";
import { faqs, glossary, resources } from "@/lib/content/dpdp";

export const metadata: Metadata = {
  title: "DPDP for founders",
  description:
    "A plain-English guide to India's Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 for software and SaaS founders: obligations, timeline, glossary, penalties and a 90-day plan.",
};

export default function DpdpPage() {
  return (
    <>
      <PageHeader
        kicker="DPDP for founders"
        title={
          <>
            India’s privacy law,
            <br />
            in plain English.
          </>
        }
        intro="The Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 change how every Indian software company handles personal data. Start here, then go as deep as you need."
        aside={
          <JumpList
            label="In this guide"
            items={[
              { href: "#timeline-title", label: "Where the timeline stands" },
              { href: "#obligations", label: "The eight obligations" },
              { href: "#resources-title", label: "Resources" },
              { href: "#terms-title", label: "Key terms" },
              { href: "#faq-title", label: "Questions founders ask" },
            ]}
          />
        }
      />

      <section className="pb-24 md:pb-32" aria-labelledby="timeline-title">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="timeline-title" className="heading scroll-mt-28 text-[clamp(1.75rem,2.8vw,2.4rem)] text-ink">
              Where the timeline stands
            </h2>
            <Link href="/dpdp/timeline" className="text-[15px] text-ink-2 transition-colors hover:text-ink">
              What applies when →
            </Link>
          </div>
          <div className="mt-12 md:mt-16">
            <DpdpTimeline />
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="obligations">
        <div className="frame">
          <SectionHead
            id="obligations"
            title="The eight obligations."
            intro="Each has its own guide: what the law says, what it means in your product, an engineering checklist and the gaps we see most."
          />
          <Reveal className="mt-14 grid gap-x-12 md:mt-20 md:grid-cols-2" stagger={0.05}>
            {obligations.map((o) => (
              <RevealItem key={o.slug}>
                <Link href={`/dpdp/obligations/${o.slug}`} className="group block border-t border-line py-7">
                  <span className="text-[13px] text-ink-3">{o.ref}</span>
                  <span className="mt-2 flex items-center justify-between gap-6">
                    <span className="text-[20px] font-[540] tracking-[-0.025em] text-ink transition-colors group-hover:text-accent-ink">{o.title}</span>
                    <span aria-hidden="true" className="text-ink-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink">
                      →
                    </span>
                  </span>
                  <span className="mt-2 block text-[15.5px] leading-[1.55] text-ink-2">{o.short}</span>
                </Link>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="resources-title">
        <div className="frame">
          <SectionHead id="resources-title" title="Resources." intro="Reference pages to keep open while you plan." />
          <div className="mt-12 md:mt-16">
            <LinkRows items={resources} />
          </div>
          <div className="mt-12">
            <Button href="/readiness-check" arrow>
              Check where you stand in 3 minutes
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="terms-title">
        <div className="frame grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <RevealItem as="h2" className="heading scroll-mt-28 text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink">
                <span id="terms-title">Key terms.</span>
              </RevealItem>
              <RevealItem as="p" className="mt-6 text-[17px] leading-relaxed text-ink-2">
                The Act has its own vocabulary. Most of the confusion founders bring to us disappears once these are clear.
              </RevealItem>
              <RevealItem>
                <Link href="/dpdp/glossary" className="mt-6 inline-block text-[15px] text-ink-2 transition-colors hover:text-ink">
                  Full glossary →
                </Link>
              </RevealItem>
            </div>
          </Reveal>
          <Reveal className="md:col-span-7 md:col-start-6" stagger={0.06}>
            <dl>
              {glossary.slice(2, 8).map((t) => (
                <RevealItem key={t.t} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[13rem_1fr] sm:gap-8">
                  <dt className="text-[17px] font-[520] tracking-[-0.015em] text-ink">{t.t}</dt>
                  <dd className="text-[16px] leading-[1.65] text-ink-2">{t.d}</dd>
                </RevealItem>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="faq-title">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <h2 id="faq-title" className="heading scroll-mt-28 text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-4">
            Questions founders ask.
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faqs items={faqs} />
          </div>
        </div>
      </section>

      <FinalCta title="Turn the Act into a plan." body="We will read your product against the DPDP Act and Rules and tell you what to fix first." />
    </>
  );
}
