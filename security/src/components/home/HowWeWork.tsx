import type { ReactNode } from "react";
import { DataMapFragment, RightsFlowFragment } from "../Fragments";
import { TasksFragment } from "../FragmentsMore";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Photo } from "./Photo";

const stages: { lead: string; rest: string; evidence: ReactNode }[] = [
  {
    lead: "To begin, we read your code, not your policies.",
    rest: "We start from your codebase, infrastructure and data flows, and map every place personal data lives, including the analytics, support and backup tools nobody lists.",
    evidence: <DataMapFragment />,
  },
  {
    lead: "Within two to four weeks, you get tasks, not a report.",
    rest: "A typical consultancy hands over a report in legal language. You get prioritised tasks with owners, in the tracker your team already uses.",
    evidence: <TasksFragment />,
  },
  {
    lead: "While you build, we work beside your engineers.",
    rest: "Specs, code reviews and pairing on consent, retention and deletion, with privacy and security reviewed together from day one, not handed to someone else later.",
    evidence: <RightsFlowFragment />,
  },
  {
    lead: "From then on, we stay.",
    rest: "Ongoing support as you ship new features, from Planorah Technologies, a software studio in Ludhiana that builds products like yours.",
    evidence: (
      <figure>
        <div className="aspect-video overflow-hidden rounded-lg">
          <Photo name="ludhiana" />
        </div>
        <figcaption className="t-small mt-3 text-slate">Ludhiana, where the studio is.</figcaption>
      </figure>
    ),
  },
];

/** One reading column with run-in openings, each followed by a piece of evidence. */
export function HowWeWork() {
  return (
    <section aria-labelledby="how-title" className="bg-paper-2 py-28 text-gunmetal md:py-44">
      <div className="frame md:grid md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-4">
          <Reveal>
            <RevealItem as="h2" className="t-heading">
              <span id="how-title">Code-first compliance</span>
            </RevealItem>
            <RevealItem as="p" className="t-body mt-6 max-w-[30ch] text-slate">
              We treat privacy and security as properties of your product, so the work lands in the code, the
              infrastructure and the team’s habits.
            </RevealItem>
          </Reveal>
        </div>
        <div className="mt-12 space-y-16 md:col-span-7 md:col-start-5 md:mt-0 md:max-w-[640px] md:space-y-24">
          {stages.map((s) => (
            <Reveal key={s.lead}>
              <RevealItem as="p" className="t-body text-[1.125rem] text-gunmetal">
                <strong className="font-[600] text-gunmetal">{s.lead}</strong> {s.rest}
              </RevealItem>
              <RevealItem className="mt-6">{s.evidence}</RevealItem>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
