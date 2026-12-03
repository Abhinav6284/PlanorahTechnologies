import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { glossary } from "@/lib/content/dpdp";

export const metadata: Metadata = {
  title: "DPDP glossary",
  description: "Key terms from India’s DPDP Act, 2023 explained for founders and engineers: Data Fiduciary, Data Principal, Consent Manager, personal data breach and more.",
};

export default function GlossaryPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/dpdp", label: "DPDP" }]}
        title="Glossary."
        intro="The words the Act uses, and what they mean for a software company. Definitions are summarised from Section 2 and related sections of the DPDP Act, 2023."
      />
      <section className="pb-24 md:pb-32" aria-label="Terms">
        <div className="frame">
          <Reveal stagger={0.04}>
            <dl className="grid gap-x-16 md:grid-cols-2">
              {glossary.map((t) => (
                <RevealItem key={t.t} className="border-t border-line py-8">
                  <dt className="text-[20px] font-[540] tracking-[-0.025em] text-ink">{t.t}</dt>
                  <dd className="mt-3 text-[16px] leading-[1.65] text-ink-2">{t.d}</dd>
                </RevealItem>
              ))}
            </dl>
          </Reveal>
          <p className="mt-10 text-[13px] text-ink-4">General information, not legal advice.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
