import { DataMapFragment } from "../Fragments";
import { Reveal, RevealItem } from "../ui/Reveal";

const points = [
  { lead: "We read your code, not your policies.", rest: "Every place personal data lives, including the analytics, support and backup tools nobody lists." },
  { lead: "You get tasks, not a report.", rest: "Prioritised work with owners, in the tracker your team already uses." },
  { lead: "We build the fixes with you.", rest: "Consent, retention and deletion, paired with your engineers and reviewed for security." },
];

/** Why Planorah: three plain claims beside the product's own data map. */
export function CodeFirst() {
  return (
    <section aria-labelledby="code-title" className="bg-bg-2 py-24 text-ink md:py-36">
      <div className="frame grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="min-w-0 lg:col-span-5">
          <RevealItem as="h2" className="t-heading">
            <span id="code-title">Compliance that ships with your code</span>
          </RevealItem>
          <ul className="mt-10 space-y-7">
            {points.map((p) => (
              <RevealItem as="li" key={p.lead} className="t-body max-w-[44ch] text-ink-2">
                <strong className="font-[600] text-ink">{p.lead}</strong> {p.rest}
              </RevealItem>
            ))}
          </ul>
        </Reveal>
        <Reveal className="min-w-0 overflow-hidden lg:col-span-7">
          <RevealItem>
            <DataMapFragment />
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
