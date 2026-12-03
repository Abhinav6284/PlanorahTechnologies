import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHead } from "@/components/detail/Blocks";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { disciplines, staffing, team, type Member } from "@/lib/content/team";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team",
  description: "The people behind Planorah Security: privacy engineers, security engineers and compliance specialists who work with software teams.",
};

// Plain <img> tags do not get the /security base path automatically.
const BASE = "/security";

export default function TeamPage() {
  return (
    <>
      <PageHeader
        kicker="Team"
        title={
          <>
            The people
            <br />
            behind the work.
          </>
        }
        intro="Planorah Security is a small team of engineers and compliance specialists. The people who assess your product are the people who help you fix it."
      />

      <section className="pb-24 md:pb-32" aria-label="Team members">
        <div className="frame">
          <Reveal className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {team.map((m, i) => (
              <RevealItem key={i}>
                <Person m={m} />
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="disciplines-title">
        <div className="frame">
          <SectionHead id="disciplines-title" title="What the team covers." intro="Privacy and security in one team, so nothing falls between a lawyer and an engineer." />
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

      <section className="py-24 md:py-32" aria-labelledby="staffing-title">
        <div className="frame grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <RevealItem as="h2" className="heading text-[clamp(2rem,3.8vw,3.2rem)] text-ink">
              <span id="staffing-title">Who works on your engagement.</span>
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">
              A small, senior team, the same people from kick-off to readout. No hand-offs to juniors after the sale.
            </RevealItem>
          </Reveal>
          <Reveal as="ul" className="md:col-span-6 md:col-start-7" stagger={0.07}>
            {staffing.map((s) => (
              <RevealItem as="li" key={s.role} className="border-t border-line py-6">
                <p className="text-[18px] font-[520] tracking-[-0.02em] text-ink">{s.role}</p>
                <p className="mt-2 text-[15.5px] leading-[1.6] text-ink-2">{s.d}</p>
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

      <FinalCta title="Meet us on a call." body="The first consultation is with the people who would work on your engagement." />
    </>
  );
}

function Person({ m }: { m: Member }) {
  return (
    <article>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]">
        {m.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`${BASE}${m.photo}`} alt={m.name} className="h-full w-full object-cover grayscale-[30%]" loading="lazy" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-ink-4">
            <svg viewBox="0 0 48 48" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <circle cx="24" cy="18" r="8" />
              <path d="M9 42c1.8-8 8-12.5 15-12.5S37.2 34 39 42" strokeLinecap="round" />
            </svg>
            <span className="text-[12.5px]">Photo to be added</span>
          </div>
        )}
      </div>
      <h2 className={`mt-5 text-[19px] font-[540] tracking-[-0.02em] ${m.placeholder ? "text-ink-3" : "text-ink"}`}>{m.name}</h2>
      <p className="mt-1 text-[14.5px] text-accent-ink">{m.role}</p>
      <p className={`mt-3 text-[15px] leading-[1.6] ${m.placeholder ? "text-ink-4" : "text-ink-2"}`}>{m.bio}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {m.focus.map((f) => (
          <li key={f} className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[12.5px] text-ink-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]">
            {f}
          </li>
        ))}
      </ul>
      {m.linkedin && (
        <a href={m.linkedin} target="_blank" rel="noreferrer" className="mt-4 inline-block text-[14px] text-ink-2 transition-colors hover:text-ink">
          LinkedIn →
        </a>
      )}
    </article>
  );
}
