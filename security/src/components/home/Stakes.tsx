import Link from "next/link";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Arrow } from "../ui/Button";

const facts = [
  { n: "₹250 crore", t: "Maximum penalty for failing to keep reasonable security safeguards." },
  { n: "72 hours", t: "To send the Data Protection Board a detailed report after a breach." },
  { n: "May 2027", t: "When notice, consent, safeguards and rights duties all apply." },
];

/** One flat coral band: what the law puts at stake, as three figures set in type. */
export function Stakes() {
  return (
    <section aria-labelledby="stakes-title" className="bg-accent py-24 text-gunmetal md:py-32">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="stakes-title" className="t-heading">
            What the DPDP Act puts at stake
          </h2>

        </div>
        <Reveal className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8" stagger={0.1}>
          {facts.map((f) => (
            <RevealItem key={f.n}>
              <p className="t-display whitespace-nowrap" style={{ fontSize: "clamp(2.75rem, 4.4vw, 4.25rem)" }}>{f.n}</p>
              <p className="t-body mt-4 max-w-[28ch]">{f.t}</p>
            </RevealItem>
          ))}
        </Reveal>
        <div className="mt-14 md:mt-20">
          <Link href="/dpdp" className="group/btn t-body inline-flex items-center gap-2 font-[560] underline decoration-gunmetal/40 underline-offset-4 hover:decoration-gunmetal">
            Read the founder’s guide <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
