import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { DpdpTimeline } from "@/components/DpdpTimeline";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "DPDP for founders",
  description:
    "A plain-English guide to India's Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 for software and SaaS founders: who it applies to, key obligations, timelines and penalties.",
};

const terms = [
  { t: "Data Principal", d: "The person the data is about: your user, your customer’s employee, a job applicant. For a child, it includes the parent or lawful guardian." },
  { t: "Data Fiduciary", d: "Whoever decides why and how personal data is processed. If you run a product with user accounts, this is almost certainly you." },
  { t: "Data Processor", d: "A party that processes data on a fiduciary’s behalf, such as your cloud host or email provider. You remain responsible for what they do." },
  { t: "Significant Data Fiduciary", d: "A fiduciary the government designates based on volume, sensitivity and risk. It carries extra duties: a Data Protection Officer in India, audits and impact assessments." },
  { t: "Consent Manager", d: "A registered platform through which people can give, manage, review and withdraw consent across services." },
  { t: "Data Protection Board", d: "The body that inquires into breaches and complaints and imposes penalties under the Act." },
];

const obligations = [
  { ref: "Sec. 5", t: "Give clear notice", d: "Before or at the time of asking for consent, tell people what data you collect, why, and how they can exercise their rights and complain. Notices must be available in English or any language in the Eighth Schedule." },
  { ref: "Sec. 6", t: "Get valid consent", d: "Consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, limited to the data needed for the purpose, and as easy to withdraw as it was to give." },
  { ref: "Sec. 7", t: "Know your legitimate uses", d: "Some processing does not need consent, such as data a person voluntarily provides for a specified purpose, or processing required by law. These uses are narrow; map each one." },
  { ref: "Sec. 8(5)", t: "Protect data with reasonable safeguards", d: "Encryption, access control, logging and monitoring, backups and contracts with processors. Failing here carries the highest penalty in the Act." },
  { ref: "Sec. 8(6)", t: "Report breaches", d: "Notify the Data Protection Board and each affected person of a personal data breach, in the form and manner the Rules prescribe." },
  { ref: "Sec. 8(7)", t: "Erase when the purpose ends", d: "Delete personal data once consent is withdrawn or the purpose is no longer served, and make your processors delete it too, unless the law requires you to keep it." },
  { ref: "Sec. 9", t: "Treat children’s data differently", d: "Obtain verifiable consent from a parent for anyone under 18, and do not track, behaviourally monitor or target advertising at children." },
  { ref: "Sec. 11–14", t: "Honour people’s rights", d: "Access to a summary of their data, correction, completion, updating and erasure, grievance redressal, and nomination of someone to act for them." },
];

const penalties = [
  { t: "Failure to take reasonable security safeguards to prevent a personal data breach", v: "Up to ₹250 crore" },
  { t: "Failure to notify the Board or affected people of a breach", v: "Up to ₹200 crore" },
  { t: "Breach of additional obligations relating to children", v: "Up to ₹200 crore" },
  { t: "Breach of additional obligations of a Significant Data Fiduciary", v: "Up to ₹150 crore" },
  { t: "Breach of any other provision of the Act or Rules", v: "Up to ₹50 crore" },
];

const plan = [
  { when: "First 30 days", items: ["Build a personal data inventory across every system and vendor", "Name an owner for privacy, breaches and grievances", "Stop loading analytics and marketing tags before consent"] },
  { when: "Days 31–60", items: ["Rewrite notices in plain language, per purpose", "Implement consent capture, logging and withdrawal", "Define retention periods and schedule erasure jobs"] },
  { when: "Days 61–90", items: ["Ship access, correction and erasure workflows", "Review processor contracts and security controls", "Rehearse a breach: detection, decision, notification"] },
];

const faqs = [
  { q: "We are a B2B SaaS company. Does this apply to us?", a: "Yes. Your customers’ employees, your users and your leads are all Data Principals. Even when your customer is the fiduciary for data inside your product, you are a processor with contractual duties, and you are a fiduciary for your own account, marketing and support data." },
  { q: "We are incorporated outside India. Are we covered?", a: "The Act applies to processing outside India if it is connected to offering goods or services to people in India. If you sell to Indian users or companies, plan as if it applies." },
  { q: "Do we need to appoint a Data Protection Officer?", a: "Only Significant Data Fiduciaries must appoint a DPO based in India. Every other fiduciary must still publish the contact details of a person who can answer questions about its processing." },
  { q: "Can we still transfer data to servers outside India?", a: "Generally yes. The Act allows transfers except to countries the government restricts by notification, and sector rules such as those from the RBI may impose stricter localisation." },
  { q: "Is a privacy policy enough?", a: "No. The Act is about what your systems actually do: whether consent is captured before processing, whether data is deleted on time, whether rights requests complete. A policy that does not match the product is a liability." },
];

export default function DpdpPage() {
  return (
    <>
      <PageHeader
        kicker="DPDP for founders"
        title={
          <>
            India’s privacy law,
            <br />
            in plain English.
          </>
        }
        intro="The Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 change how every Indian software company handles personal data. Here is what they require, and when."
        aside={
          <p className="max-w-xs text-[14px] leading-relaxed text-ink-3">
            This guide is general information for founders and engineering leaders. It is not legal advice. Confirm
            dates and obligations against the official Gazette text.
          </p>
        }
      />

      <section className="pb-28 md:pb-32" aria-labelledby="timeline-title">
        <div className="frame">
          <h2 id="timeline-title" className="heading text-[clamp(1.75rem,2.8vw,2.4rem)] text-ink">
            Where the timeline stands
          </h2>
          <div className="mt-12 md:mt-16">
            <DpdpTimeline />
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-28 md:py-32" aria-labelledby="terms-title">
        <div className="frame grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink">
                <span id="terms-title">Six terms to know.</span>
              </RevealItem>
              <RevealItem as="p" className="mt-6 text-[17px] leading-relaxed text-ink-2">
                The Act has its own vocabulary. Most of the confusion founders bring to us disappears once these are
                clear.
              </RevealItem>
            </div>
          </Reveal>
          <Reveal as="div" className="md:col-span-7 md:col-start-6" stagger={0.06}>
            <dl>
              {terms.map((t) => (
                <RevealItem key={t.t} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[13rem_1fr] sm:gap-8">
                  <dt className="text-[17px] font-[520] tracking-[-0.015em] text-ink">{t.t}</dt>
                  <dd className="text-[16px] leading-[1.65] text-ink-2">{t.d}</dd>
                </RevealItem>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="py-28 md:py-32" aria-labelledby="obligations-title">
        <div className="frame">
          <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
            <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink md:col-span-7">
              <span id="obligations-title">What the law asks of you.</span>
            </RevealItem>
            <RevealItem as="p" className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-4 md:col-start-9">
              Eight obligations do most of the work for a typical software company. Each one has to show up in the
              product, not only on paper.
            </RevealItem>
          </Reveal>
          <Reveal className="mt-16 grid gap-x-16 md:mt-20 md:grid-cols-2" stagger={0.05}>
            {obligations.map((o) => (
              <RevealItem key={o.t} className="border-t border-line py-8">
                <p className="text-[13px] text-ink-3">{o.ref}</p>
                <h3 className="mt-2 text-[20px] font-[540] tracking-[-0.025em] text-ink">{o.t}</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink-2">{o.d}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-28 md:py-32" aria-labelledby="penalties-title">
        <div className="frame grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink">
              <span id="penalties-title">The cost of getting it wrong.</span>
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">
              The Board sets each penalty by the nature, gravity and duration of the breach, among other factors. The
              Schedule to the Act sets the ceilings.
            </RevealItem>
          </Reveal>
          <Reveal className="md:col-span-7" stagger={0.05}>
            <table className="w-full text-left">
              <caption className="sr-only">Maximum penalties under the Schedule to the DPDP Act, 2023</caption>
              <thead>
                <tr className="text-[13px] text-ink-4">
                  <th scope="col" className="pb-4 font-normal">
                    Breach
                  </th>
                  <th scope="col" className="pb-4 text-right font-normal">
                    Maximum penalty
                  </th>
                </tr>
              </thead>
              <tbody>
                {penalties.map((p, i) => (
                  <tr key={p.t} className="border-t border-line">
                    <td className="py-5 pr-6 text-[16px] leading-snug text-ink-2">{p.t}</td>
                    <td className={`tabular whitespace-nowrap py-5 text-right text-[16px] ${i === 0 ? "text-ink" : "text-ink-2"}`}>{p.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="py-28 md:py-32" aria-labelledby="plan-title">
        <div className="frame">
          <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
            <RevealItem as="h2" className="heading text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink md:col-span-7">
              <span id="plan-title">A 90-day plan to start now.</span>
            </RevealItem>
            <RevealItem as="p" className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-4 md:col-start-9">
              Most software teams can reach a defensible baseline in a quarter, alongside the roadmap.
            </RevealItem>
          </Reveal>
          <Reveal className="mt-16 grid gap-6 md:mt-20 md:grid-cols-3" stagger={0.08}>
            {plan.map((p) => (
              <RevealItem key={p.when} className="rounded-2xl bg-surface p-7 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]">
                <h3 className="text-[18px] font-[540] tracking-[-0.02em] text-ink">{p.when}</h3>
                <ul className="mt-5 space-y-4">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px] leading-[1.55] text-ink-2">
                      <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </Reveal>
          <div className="mt-12">
            <Button href="/readiness-check" arrow>
              Check where you stand in 3 minutes
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-28 md:py-32" aria-labelledby="faq-title">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <h2 id="faq-title" className="heading text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-4">
            Questions founders ask.
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group border-t border-line py-6 last:border-b">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-[520] tracking-[-0.015em] text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="mt-1 text-ink-3 transition-transform duration-300 group-open:rotate-45">
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M8 3v10M3 8h10" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 max-w-[40rem] text-[16px] leading-[1.65] text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta title="Turn the Act into a plan." body="We will read your product against the DPDP Act and Rules and tell you what to fix first." />
    </>
  );
}
