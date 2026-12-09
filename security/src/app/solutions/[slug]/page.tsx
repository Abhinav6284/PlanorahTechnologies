import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { SolutionFragment } from "@/components/FragmentsMore";
import { Faqs, LinkRows, PrevNext, SectionHead, Ticks } from "@/components/detail/Blocks";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { solutionBySlug, solutions } from "@/lib/content/solutions";
import { obligationBySlug } from "@/lib/content/obligations";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = solutionBySlug((await params).slug);
  if (!s) return {};
  return { title: s.title, description: `${s.short} ${s.outcome}` };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s) notFound();
  const i = solutions.indexOf(s);
  const prev = solutions[i - 1];
  const next = solutions[i + 1];

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/solutions", label: "Solutions" }]}
        title={s.title}
        intro={s.summary}
        meta={
          <div className="flex flex-col gap-6">
            {s.entry && (
              <div className="max-w-xl rounded-lg bg-surface p-6">
                <p className="text-[13px] text-ink-3">Start smaller</p>
                <p className="mt-2 text-[19px] font-[560] tracking-[-0.02em] text-ink">{s.entry.title}</p>
                <p className="mt-1 text-[14px] text-accent-ink">
                  {s.entry.length} · {s.entry.price}
                </p>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink-2">{s.entry.body}</p>
              </div>
            )}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="/contact" arrow>
              Discuss this engagement
            </Button>
            <p className="text-[14px] text-ink-3">
              {s.entry ? "Full assessment, typical length" : "Typical length"} <span className="text-ink-2">{s.duration}</span>
            </p>
          </div>
          </div>
        }
        aside={
          <div className="max-w-xs">
            <p className="text-[13px] text-ink-3">Who it is for</p>
            <ul className="mt-3">
              {s.forWhom.map((w) => (
                <li key={w} className="border-t border-line py-3 text-[15px] leading-snug text-ink-2">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="pb-24 md:pb-32" aria-label={`${s.title} in the workspace`}>
        <Reveal className="frame">
          <RevealItem>
            <SolutionFragment kind={s.fragment} />
          </RevealItem>
        </Reveal>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="scope-title">
        <div className="frame">
          <SectionHead id="scope-title" title="What we review." intro="The scope we agree at kick-off. We adjust it to your product; most products need all of these." />
          <Reveal className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3" stagger={0.08}>
            {s.scope.map((a) => (
              <RevealItem key={a.area} className="border-t border-line pt-6">
                <h3 className="text-[19px] font-[540] tracking-[-0.02em] text-ink">{a.area}</h3>
                <ul className="mt-4 space-y-3">
                  {a.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15.5px] leading-[1.55] text-ink-2">
                      <span aria-hidden="true" className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="steps-title">
        <div className="frame">
          <SectionHead id="steps-title" title="How it works." />
          <Reveal as="ol" className="mt-14 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8" stagger={0.08}>
            {s.steps.map((st, n) => (
              <RevealItem as="li" key={st.t} className="relative pt-8">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/[0.08]" />
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[-4px] h-[9px] w-[9px] rounded-full ${n === 0 ? "bg-accent shadow-[0_0_12px_rgb(239_131_84/0.9)]" : "bg-ink-3"}`}
                />
                <h3 className="text-[19px] font-[540] tracking-[-0.02em] text-ink">{st.t}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-2">{st.d}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="deliver-title">
        <div className="frame grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <RevealItem as="h2" className="heading text-[clamp(2rem,3.8vw,3.2rem)] text-ink">
              <span id="deliver-title">What you receive.</span>
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">
              {s.outcome}
            </RevealItem>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7">
            <RevealItem>
              <Ticks items={s.deliverables} />
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="obl-title">
        <div className="frame">
          <SectionHead id="obl-title" title="Obligations it addresses." intro="Each links to a plain-English guide to what the DPDP Act and Rules require." />
          <div className="mt-12 md:mt-16">
            <LinkRows
              items={s.obligations
                .map(obligationBySlug)
                .filter((o) => o !== undefined)
                .map((o) => ({ href: `/dpdp/obligations/${o.slug}`, title: o.title, meta: o.ref, d: o.short }))}
            />
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="faq-title">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <h2 id="faq-title" className="heading text-[clamp(2rem,3.8vw,3.2rem)] text-ink lg:col-span-4">
            Common questions.
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faqs items={s.faqs} />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="related-title">
        <div className="frame">
          <SectionHead id="related-title" title="Often paired with." />
          <div className="mt-12 md:mt-16">
            <LinkRows
              items={s.related
                .map(solutionBySlug)
                .filter((r) => r !== undefined)
                .map((r) => ({ href: `/solutions/${r.slug}`, title: r.title, meta: r.duration, d: r.short }))}
            />
          </div>
        </div>
      </section>

      <PrevNext
        prev={prev && { href: `/solutions/${prev.slug}`, label: prev.title }}
        next={next && { href: `/solutions/${next.slug}`, label: next.title }}
      />

      <FinalCta title={`Start with a conversation.`} body={`Tell us about your product and we will tell you whether ${s.title.toLowerCase().replace("dpdp", "DPDP")} is the right first step.`} />
    </>
  );
}
