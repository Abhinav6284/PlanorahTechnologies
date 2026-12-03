import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { JumpList } from "@/components/JumpList";
import Link from "next/link";
import { industries } from "@/lib/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Privacy and security readiness for B2B SaaS, AI startups, fintech, healthtech, edtech and consumer apps and marketplaces.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        kicker="Industries"
        title={
          <>
            One law.
            <br />
            Different risks.
          </>
        }
        aside={<JumpList label="Sectors" items={industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.name }))} />}
        intro="We work only with software companies. Within that, the data you hold and the way it moves decides where readiness work should start."
      />

      <section className="pb-28 md:pb-32" aria-label="Industries we work with">
        <div className="frame">
          {industries.map((ind) => (
            <Reveal key={ind.name} className="grid gap-6 border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-8" stagger={0.07}>
              <RevealItem as="h2" className="heading scroll-mt-28 text-[clamp(1.75rem,2.8vw,2.4rem)] text-ink lg:col-span-4">
                <Link id={ind.slug} href={`/industries/${ind.slug}`} className="transition-colors hover:text-accent-ink">
                  {ind.name}
                </Link>
              </RevealItem>
              <RevealItem as="p" className="text-[17px] leading-[1.65] text-ink-2 lg:col-span-5">
                {ind.stake}
              </RevealItem>
              <RevealItem className="lg:col-span-3">
                <h3 className="text-[13px] text-ink-3">Where we focus</h3>
                <ul className="mt-3 space-y-2.5">
                  {ind.focus.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] leading-snug text-ink">
                      <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group mt-5 inline-flex items-center gap-1.5 text-[14.5px] text-ink-2 transition-colors hover:text-ink"
                >
                  Risks and a recommended path
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </Link>
              </RevealItem>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta title="Your product, your risks." body="Tell us what you are building. We will tell you where privacy and security readiness should start." />
    </>
  );
}
