import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Planorah Security is an initiative by Planorah Technologies, helping software companies build privacy and security into how they ship.",
};

const principles = [
  { t: "Developer-first", d: "We read architecture diagrams, schemas and pull requests. Recommendations come as specifications an engineer can build, not clauses a lawyer has to translate." },
  { t: "Software only", d: "We do not work across every sector. Focusing on SaaS, AI and product companies means we already know your stack, your vendors and your failure modes." },
  { t: "Practical over perfect", d: "We rank every gap by risk and effort. You fix what matters most first, and the roadmap keeps moving." },
  { t: "Security and privacy together", d: "A privacy programme without security is paperwork, and the reverse leaves people’s rights unanswered. We review both, in one engagement." },
  { t: "Plain language", d: "Founders, engineers and boards each get an explanation they can act on. If we cannot explain why a control matters, we do not recommend it." },
  { t: "Honest scope", d: "We are not a law firm. Where a question needs formal legal opinion, we say so and work alongside your counsel." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About"
        title={
          <>
            Built for teams
            <br />
            that ship.
          </>
        }
        intro="Planorah Security is an initiative by Planorah Technologies. We started it because the software companies we build with kept asking the same question: what does India’s new privacy law mean for our product, and who can help us actually do it?"
      />

      <section className="pb-28 md:pb-32" aria-labelledby="story-title">
        <div className="frame grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink">
              <span id="story-title">Why we exist.</span>
            </RevealItem>
          </Reveal>
          <Reveal className="space-y-6 md:col-span-6 md:col-start-7" stagger={0.08}>
            <RevealItem as="p" className="text-[18px] leading-[1.65] text-ink">
              Most privacy advice is written for legal teams. Most security advice assumes you already have a
              security team. Early and growing software companies have neither, yet they hold large amounts of personal
              data from day one.
            </RevealItem>
            <RevealItem as="p" className="text-[17px] leading-[1.65] text-ink-2">
              Planorah Technologies builds websites, apps and internal systems for growing businesses. Planorah Security applies that same engineering habit to privacy and security: understand the
              system, find the gaps, and fix them in the code and the process, not just the policy.
            </RevealItem>
            <RevealItem as="p" className="text-[17px] leading-[1.65] text-ink-2">
              Our goal is simple. A founder should be able to tell a customer, an investor or the Data Protection Board
              exactly where personal data lives, why it is there, and how it is protected, and be right.
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-28 md:py-32" aria-labelledby="principles-title">
        <div className="frame">
          <Reveal>
            <RevealItem as="h2" className="heading max-w-2xl text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink">
              <span id="principles-title">How we work.</span>
            </RevealItem>
          </Reveal>
          <Reveal className="mt-16 grid gap-x-16 gap-y-0 md:mt-20 md:grid-cols-2" stagger={0.06}>
            {principles.map((p) => (
              <RevealItem key={p.t} className="border-t border-line py-8">
                <h3 className="text-[20px] font-[540] tracking-[-0.025em] text-ink">{p.t}</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink-2">{p.d}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-28 md:py-32" aria-labelledby="company-title">
        <div className="frame grid gap-12 md:grid-cols-12">
          <h2 id="company-title" className="heading text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink md:col-span-5">
            The company behind it.
          </h2>
          <dl className="grid gap-x-10 gap-y-8 [overflow-wrap:anywhere] sm:grid-cols-2 md:col-span-6 md:col-start-7">
            <div>
              <dt className="text-[13px] text-ink-3">Parent company</dt>
              <dd className="mt-1.5 text-[17px] text-ink">
                <a href={site.parentUrl} className="underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-white/60">
                  Planorah Technologies
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-3">Founder</dt>
              <dd className="mt-1.5 text-[17px] text-ink">
                <Link href="/team" className="underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-white/60">
                  About the founder
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-3">Based in</dt>
              <dd className="mt-1.5 text-[17px] text-ink">Ludhiana, Punjab, India</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-3">Works with</dt>
              <dd className="mt-1.5 text-[17px] text-ink">Software companies across India and abroad</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-3">Email</dt>
              <dd className="mt-1.5 text-[17px] text-ink">
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-accent-ink">
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
