import Link from "next/link";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Arrow } from "../ui/Button";

const facts = [
  { n: "₹250 crore", t: "Maximum penalty for failing to keep reasonable security safeguards." },
  { n: "72 hours", t: "To send the Data Protection Board a detailed report after a breach." },
  { n: "May 2027", t: "When notice, consent, safeguards and rights duties all apply." },
];

/** One deep green band: what the law puts at stake, as three figures set in type. */
export function Stakes() {
  return (
    <section aria-labelledby="stakes-title" className="on-dark bg-deep py-24 md:py-32">
      <div className="frame">
        <h2 id="stakes-title" className="t-heading max-w-[18ch]">
          What the DPDP Act puts at stake
        </h2>
        <Reveal className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8" stagger={0.1}>
          {facts.map((f) => (
            <RevealItem key={f.n}>
              <p className="figure t-display w-fit whitespace-nowrap pr-1 pt-2" style={{ fontSize: "clamp(3.4rem, 6vw, 6rem)" }}>{f.n}</p>
              <p className="t-lead mt-3 max-w-[26ch] text-ink-2">{f.t}</p>
            </RevealItem>
          ))}
        </Reveal>
        <div className="mt-14 md:mt-20">
          <Link href="/dpdp" className="group/btn t-body inline-flex items-center gap-2 font-bold underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
            Read the founder’s guide <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
