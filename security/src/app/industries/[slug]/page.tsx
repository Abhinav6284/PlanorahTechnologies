import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Faqs, LinkRows, PrevNext, SectionHead } from "@/components/detail/Blocks";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { industries, industryBySlug } from "@/lib/content/industries";
import { obligationBySlug } from "@/lib/content/obligations";
import { solutionBySlug } from "@/lib/content/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ind = industryBySlug((await params).slug);
  if (!ind) return {};
  return { title: `DPDP and security for ${ind.name}`, description: `${ind.short} ${ind.stake}` };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) notFound();
  const i = industries.indexOf(ind);
  const prev = industries[i - 1];
  const next = industries[i + 1];
  const path = ind.path.map(solutionBySlug).filter((s) => s !== undefined);

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/industries", label: "Industries" }]}
        title={ind.name}
        intro={ind.stake}
        aside={
          <div className="max-w-xs">
            <p className="text-[13px] text-ink-3">Personal data you typically hold</p>
            <ul className="mt-3">
              {ind.data.map((d) => (
                <li key={d} className="border-t border-line py-3 text-[15px] leading-snug text-ink-2">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="pb-24 md:pb-32" aria-labelledby="risks-title">
        <div className="frame">
          <SectionHead id="risks-title" title="Where the risk sits." intro={ind.short} />
          <Reveal className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3" stagger={0.08}>
            {ind.risks.map((r) => (
              <RevealItem key={r.t} className="border-t border-line pt-6">
                <h3 className="text-[19px] font-[540] tracking-[-0.02em] text-ink">{r.t}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-2">{r.d}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="obl-title">
        <div className="frame">
          <SectionHead id="obl-title" title="The obligations that bite hardest." intro="Every obligation applies. These are where companies like yours most often fall short." />
          <div className="mt-12 md:mt-16">
            <LinkRows
              items={ind.obligations
                .map(obligationBySlug)
                .filter((o) => o !== undefined)
                .map((o) => ({ href: `/dpdp/obligations/${o.slug}`, title: o.title, meta: o.ref, d: o.short }))}
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="path-title">
        <div className="frame">
          <SectionHead id="path-title" title="A recommended path." intro="The order we usually suggest. Start wherever your most urgent gap is." />
          <Reveal as="ol" className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3" stagger={0.08}>
            {path.map((s, n) => (
              <RevealItem as="li" key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl bg-surface p-7 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)] transition-[background-color,box-shadow] duration-300 hover:bg-surface-2 hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]"
                >
                  <span className="text-[13px] text-ink-3">{n === 0 ? "Start here" : n === 1 ? "Then" : "Keep it current"}</span>
                  <span className="mt-3 text-[20px] font-[540] tracking-[-0.025em] text-ink">{s.title}</span>
                  <span className="mt-3 flex-1 text-[15px] leading-[1.55] text-ink-2">{s.short}</span>
                  <span className="mt-6 text-[14px] text-ink-3 transition-colors group-hover:text-ink">{s.duration} →</span>
                </Link>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="faq-title">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <h2 id="faq-title" className="heading text-[clamp(2rem,3.8vw,3.2rem)] text-ink lg:col-span-4">
            Common questions.
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faqs items={ind.faqs} />
          </div>
        </div>
      </section>

      <PrevNext
        prev={prev && { href: `/industries/${prev.slug}`, label: prev.name }}
        next={next && { href: `/industries/${next.slug}`, label: next.name }}
      />

      <FinalCta title="Your product, your risks." body="Tell us what you are building. We will tell you where privacy and security readiness should start." />
    </>
  );
}
