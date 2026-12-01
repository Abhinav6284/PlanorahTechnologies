import { Reveal, RevealItem } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { DpdpTimeline } from "../DpdpTimeline";

const points = [
  {
    q: "What DPDP is",
    a: "The Digital Personal Data Protection Act, 2023 is India’s first comprehensive data protection law. With the DPDP Rules, 2025, it sets out how any business processing the digital personal data of people in India must collect, use, protect and erase it.",
  },
  {
    q: "Why software companies should care",
    a: "If your product has a sign-up form, you are almost certainly a Data Fiduciary. Penalties for failing to take reasonable security safeguards can reach ₹250 crore, and enterprise customers already ask for evidence of readiness.",
  },
  {
    q: "What readiness means",
    a: "Knowing what personal data you hold and why, giving clear notice, capturing and honouring consent, protecting data with real safeguards, answering rights requests, and responding to a breach without delay.",
  },
  {
    q: "What to start doing now",
    a: "Map your personal data. Fix consent before analytics fires. Set retention rules. Name an owner for breaches and grievances. Review your processors. None of it can be done well in the final month.",
  },
];

export function DpdpBrief() {
  return (
    <section className="relative bg-bg-2 py-28 md:py-36" aria-labelledby="dpdp-title">
      <div className="frame">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink md:col-span-7">
            <span id="dpdp-title">Understand India’s data protection shift.</span>
          </RevealItem>
          <RevealItem as="p" className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-4 md:col-start-9">
            The Act is law and the Rules are notified. The clock on most obligations is already running.
          </RevealItem>
        </Reveal>

        <div className="mt-16 md:mt-24">
          <DpdpTimeline />
        </div>

        <Reveal className="mt-20 grid gap-x-16 gap-y-12 md:mt-24 md:grid-cols-2" stagger={0.08}>
          {points.map((p) => (
            <RevealItem key={p.q}>
              <h3 className="text-[20px] font-[540] tracking-[-0.025em] text-ink">{p.q}</h3>
              <p className="mt-3 max-w-[34rem] text-[16px] leading-[1.65] text-ink-2">{p.a}</p>
            </RevealItem>
          ))}
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href="/dpdp" variant="secondary" arrow>
            Read the founder’s guide to DPDP
          </Button>
          <p className="text-[13px] text-ink-4">General information, not legal advice.</p>
        </div>
      </div>
    </section>
  );
}
