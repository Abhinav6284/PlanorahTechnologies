import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHead } from "@/components/detail/Blocks";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { disciplines, team, type Member } from "@/lib/content/team";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the founder",
  description: "Planorah Security is founder-led. You work directly with the founder, with legal review by an enrolled advocate.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        kicker="About the founder"
        title={
          <>
            The founder
            <br />
            behind the work.
          </>
        }
        intro="Founder-led. You work directly with the founder, with legal review by an enrolled advocate."
      />

      <section className="pb-24 md:pb-32" aria-label="Founder">
        <div className="frame">
          <Reveal className="grid gap-2 md:grid-cols-2" stagger={0.08}>
            {team.filter((m) => !m.placeholder).map((m, i) => (
              <RevealItem key={i}>
                <Person m={m} />
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="disciplines-title">
        <div className="frame">
          <SectionHead id="disciplines-title" title="What the work covers." intro="Privacy engineering and a security baseline, handled together so nothing falls between policy and code." />
          <Reveal className="mt-14 grid gap-x-16 md:mt-20 md:grid-cols-2" stagger={0.06}>
            {disciplines.map((d) => (
              <RevealItem key={d.t} className="border-t border-line py-8">
                <h3 className="text-[20px] font-[540] tracking-[-0.025em] text-ink">{d.t}</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink-2">{d.d}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="join-title">
        <div className="frame grid gap-8 md:grid-cols-12 md:items-end">
          <h2 id="join-title" className="heading text-[clamp(2rem,3.8vw,3.2rem)] text-ink md:col-span-6">
            Work with us.
          </h2>
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-[17px] leading-relaxed text-ink-2">
              We are always glad to hear from privacy engineers, security engineers and compliance specialists who like
              working with software teams.
            </p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Working with Planorah Security")}`}
              className="mt-5 inline-block text-[15px] text-ink underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white/70"
            >
              {site.email}
            </a>
          </div>
        </div>
      </section>

      <FinalCta title="Meet us on a call." body="The first consultation is with the founder, who would do the work." />
    </>
  );
}

function Person({ m }: { m: Member }) {
  return (
    <article className="flex h-full flex-col justify-between gap-10 rounded-lg bg-surface p-7 md:p-10">
      <div>
        <h2 className="t-heading text-ink">{m.name}</h2>
        <p className="t-lead mt-3 text-accent-ink">{m.role}</p>
        <p className="t-body mt-6 max-w-[48ch] text-ink-2">{m.bio}</p>
      </div>
      <div>
        <p className="t-small text-ink-3">{m.focus.join(" · ")}</p>
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noreferrer" className="t-small mt-3 inline-block text-ink-2 transition-colors hover:text-ink">
            LinkedIn →
          </a>
        )}
      </div>
    </article>
  );
}
