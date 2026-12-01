import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { JumpList } from "@/components/JumpList";

const slug = (n: string) => n.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Privacy and security readiness for B2B SaaS, AI startups, fintech, healthtech, edtech and consumer apps and marketplaces.",
};

const industries = [
  {
    name: "B2B SaaS",
    stake: "Your customers are fiduciaries and you are their processor, while you are also a fiduciary for your own users and leads. Enterprise deals now arrive with security questionnaires and data processing agreements attached.",
    focus: ["Processor obligations and DPAs", "Tenant isolation and access control", "Security questionnaire readiness"],
  },
  {
    name: "AI startups",
    stake: "Training data, prompts, logs and model outputs can all contain personal data. Purpose limits, retention and erasure are hard to honour once data reaches a dataset or a third-party model.",
    focus: ["Training and inference data mapping", "Prompt and log retention", "Third-party model provider review"],
  },
  {
    name: "Fintech",
    stake: "Financial and identity data carry high breach impact, and DPDP sits alongside sector rules on data storage, outsourcing and cybersecurity. The safeguards bar is higher here.",
    focus: ["Safeguards and breach readiness", "Overlap with sector regulation", "Vendor and outsourcing risk"],
  },
  {
    name: "Healthtech",
    stake: "Health information is among the most sensitive data you can hold. Patients expect discretion, and consent has to be precise about who sees what, and why.",
    focus: ["Granular consent and access", "Encryption and audit trails", "Clinician and partner data flows"],
  },
  {
    name: "Edtech",
    stake: "Many learners are under 18. The Act requires verifiable parental consent and prohibits tracking, behavioural monitoring and targeted advertising directed at children.",
    focus: ["Verifiable parental consent", "Removing tracking for minors", "Age-aware product design"],
  },
  {
    name: "Consumer apps and marketplaces",
    stake: "Large user bases, heavy analytics and many SDKs mean personal data spreads fast. Consent before tracking, and deletion that actually reaches every SDK, are where most teams fall short.",
    focus: ["Consent before analytics and ads", "Account deletion across SDKs", "Grievance handling at scale"],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        kicker="Industries"
        title={
          <>
            One law.
            <br />
            Different risks.
          </>
        }
        aside={<JumpList label="Sectors" items={industries.map((i) => ({ href: `#${slug(i.name)}`, label: i.name }))} />}
        intro="We work only with software companies. Within that, the data you hold and the way it moves decides where readiness work should start."
      />

      <section className="pb-28 md:pb-32" aria-label="Industries we work with">
        <div className="frame">
          {industries.map((ind) => (
            <Reveal key={ind.name} className="grid gap-6 border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-8" stagger={0.07}>
              <RevealItem as="h2" className="heading scroll-mt-28 text-[clamp(1.75rem,2.8vw,2.4rem)] text-ink lg:col-span-4">
                <span id={slug(ind.name)}>{ind.name}</span>
              </RevealItem>
              <RevealItem as="p" className="text-[17px] leading-[1.65] text-ink-2 lg:col-span-5">
                {ind.stake}
              </RevealItem>
              <RevealItem className="lg:col-span-3">
                <h3 className="text-[13px] text-ink-3">Where we focus</h3>
                <ul className="mt-3 space-y-2.5">
                  {ind.focus.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] leading-snug text-ink">
                      <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta title="Your product, your risks." body="Tell us what you are building. We will tell you where privacy and security readiness should start." />
    </>
  );
}
