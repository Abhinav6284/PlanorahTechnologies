import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { CodeBlock, LinkRows, PrevNext, SectionHead, Ticks } from "@/components/detail/Blocks";
import { JumpList } from "@/components/JumpList";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { obligationBySlug, obligations } from "@/lib/content/obligations";
import { solutionBySlug } from "@/lib/content/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return obligations.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const o = obligationBySlug((await params).slug);
  if (!o) return {};
  return {
    title: `${o.title} under the DPDP Act`,
    description: `${o.short} What ${o.ref} of India’s DPDP Act and Rules requires, what it means for a software product, and an engineering checklist.`,
  };
}

export default async function ObligationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = obligationBySlug(slug);
  if (!o) notFound();
  const i = obligations.indexOf(o);
  const prev = obligations[i - 1];
  const next = obligations[i + 1];

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/dpdp", label: "DPDP" },
          { href: "/dpdp#obligations", label: "Obligations" },
        ]}
        title={o.title}
        intro={o.short}
        meta={
          <span className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-[13px] text-accent-ink shadow-[inset_0_0_0_1px_rgb(123_147_255/0.3)]">
            {o.ref}
          </span>
        }
        aside={
          <JumpList
            label="On this page"
            items={[
              { href: "#law", label: "What the law says" },
              { href: "#meaning", label: "What it means for you" },
              { href: "#checklist", label: "Engineering checklist" },
              { href: "#gaps", label: "Where teams fall short" },
            ]}
          />
        }
      />

      <section className="pb-24 md:pb-32" aria-labelledby="law">
        <div className="frame grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <RevealItem as="h2" className="heading scroll-mt-28 text-[clamp(2rem,3.8vw,3.2rem)] text-ink">
              <span id="law">What the law says.</span>
            </RevealItem>
            <RevealItem as="p" className="mt-5 text-[14px] leading-relaxed text-ink-3">
              Summarised from {o.ref} of the DPDP Act, 2023 and DPDP Rules, 2025.
            </RevealItem>
          </Reveal>
          <Reveal className="space-y-6 md:col-span-7 md:col-start-6" stagger={0.08}>
            {o.law.map((p, n) => (
              <RevealItem as="p" key={n} className={`text-[17px] leading-[1.7] ${n === 0 ? "text-ink" : "text-ink-2"}`}>
                {p}
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="meaning">
        <div className="frame grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <RevealItem as="h2" className="heading scroll-mt-28 text-[clamp(2rem,3.8vw,3.2rem)] text-ink">
              <span id="meaning">What it means for your product.</span>
            </RevealItem>
            <RevealItem as="p" className="mt-6 text-[18px] leading-[1.65] text-ink-2">
              {o.meaning}
            </RevealItem>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7">
            <RevealItem>
              {o.code ? (
                <CodeBlock {...o.code} />
              ) : (
                <div className="rounded-2xl bg-surface p-7 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]">
                  <p className="text-[13px] text-ink-3">Related obligations</p>
                  <ul className="mt-3">
                    {obligations
                      .filter((x) => x.slug !== o.slug)
                      .slice(0, 4)
                      .map((x) => (
                        <li key={x.slug}>
                          <Link href={`/dpdp/obligations/${x.slug}`} className="group flex items-center justify-between border-t border-line py-3 text-[15px] text-ink-2 transition-colors hover:text-ink">
                            {x.title}
                            <span className="text-[12.5px] text-ink-3">{x.ref}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="checklist">
        <div className="frame">
          <SectionHead id="checklist" title="Engineering checklist." intro="What a software team needs in place. Use it as a starting backlog." />
          <Reveal className="mt-12 md:mt-16">
            <RevealItem>
              <Ticks items={o.checklist} cols={2} />
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="gaps">
        <div className="frame grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <RevealItem as="h2" className="heading scroll-mt-28 text-[clamp(2rem,3.8vw,3.2rem)] text-ink">
              <span id="gaps">Where teams fall short.</span>
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">
              The gaps we see most often in software companies, and the first things a regulator or customer would find.
            </RevealItem>
          </Reveal>
          <Reveal as="ul" className="md:col-span-6 md:col-start-7" stagger={0.07}>
            {o.gaps.map((g) => (
              <RevealItem as="li" key={g} className="flex items-start gap-4 border-t border-line py-5 text-[17px] leading-snug text-ink">
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-risk" />
                {g}
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="help-title">
        <div className="frame">
          <SectionHead id="help-title" title="How we help." />
          <div className="mt-12 md:mt-16">
            <LinkRows
              items={o.solutions
                .map(solutionBySlug)
                .filter((s) => s !== undefined)
                .map((s) => ({ href: `/solutions/${s.slug}`, title: s.title, meta: s.duration, d: s.short }))}
            />
          </div>
          <p className="mt-10 text-[13px] text-ink-4">
            General information, not legal advice. Confirm obligations against the official Gazette text of the Act and Rules.
          </p>
        </div>
      </section>

      <PrevNext
        prev={prev && { href: `/dpdp/obligations/${prev.slug}`, label: prev.title }}
        next={next && { href: `/dpdp/obligations/${next.slug}`, label: next.title }}
      />

      <FinalCta title="Turn the Act into a plan." body={`We will check how your product handles ${o.title.toLowerCase()} today, and what to fix first.`} />
    </>
  );
}
