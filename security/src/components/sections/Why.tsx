import { Reveal, RevealItem } from "../ui/Reveal";

const rows = [
  { label: "Starting point", them: "Policy templates and questionnaires", us: "Your codebase, infrastructure and data flows" },
  { label: "Who it is for", them: "Any organisation, any sector", us: "Software, SaaS and AI product teams" },
  { label: "What you receive", them: "A report in legal language", us: "Prioritised tasks with owners, in your tracker" },
  { label: "Security", them: "Handled by someone else, later", us: "Reviewed together with privacy, from day one" },
  { label: "Implementation", them: "Left to your team to interpret", us: "Specs, reviews and pairing with your engineers" },
  { label: "After the audit", them: "The engagement ends", us: "Ongoing support as you ship new features" },
];

export function Why() {
  return (
    <section className="relative py-28 md:py-36" aria-labelledby="why-title">
      <div className="frame">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink md:col-span-7">
            <span id="why-title">Compliance that speaks engineering.</span>
          </RevealItem>
          <RevealItem as="p" className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-4 md:col-start-9">
            Planorah Security is developer-first. We treat privacy and security as properties of your product, so
            the work lands where it matters: in the code, the infrastructure and the team’s habits.
          </RevealItem>
        </Reveal>

        <Reveal className="mt-16 md:mt-20" stagger={0.05}>
          <div role="table" aria-label="Typical compliance consultancy compared with Planorah Security" className="text-[15px]">
            <div role="row" className="grid grid-cols-[1fr_1fr] gap-6 pb-4 text-[13px] text-ink-4 md:grid-cols-[0.8fr_1fr_1fr]">
              <span role="columnheader" className="hidden md:block">
                <span className="sr-only">Aspect</span>
              </span>
              <span role="columnheader">Typical compliance consultancy</span>
              <span role="columnheader" className="flex items-center gap-2 text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Planorah Security
              </span>
            </div>
            {rows.map((r) => (
              <RevealItem key={r.label} y={10}>
                <div role="row" className="grid grid-cols-[1fr_1fr] gap-x-6 gap-y-2 border-t border-line py-5 md:grid-cols-[0.8fr_1fr_1fr] md:py-6">
                  <span role="rowheader" className="col-span-2 text-[13px] text-ink-3 md:col-span-1 md:text-[15px]">
                    {r.label}
                  </span>
                  <span role="cell" className="text-ink-4 line-through decoration-white/10 md:no-underline">
                    {r.them}
                  </span>
                  <span role="cell" className="text-ink">
                    {r.us}
                  </span>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
