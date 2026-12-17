import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { ChecklistBoard } from "@/components/ChecklistBoard";

export const metadata: Metadata = {
  title: "90-day DPDP checklist",
  description: "A printable 90-day plan for software companies to reach a defensible DPDP baseline: data inventory, notice and consent, retention, rights, safeguards and breach response.",
};

export default function ChecklistPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/dpdp", label: "DPDP" }]}
        title={<>The <span className="whitespace-nowrap">90-day</span> checklist.</>}
        intro="Fifteen steps that take most software teams to a defensible baseline in one quarter, alongside the roadmap. Tick them off as you go; your progress stays in this browser."
      />
      <section className="pb-24 md:pb-32" aria-label="Checklist">
        <div className="frame">
          <ChecklistBoard />
          <p className="mt-10 text-[16px] text-ink-4">General information, not legal advice. Your obligations depend on your product and data.</p>
        </div>
      </section>
      <div className="no-print">
        <FinalCta title="Want help with the 90 days?" body="We can run the first 30 days with you and leave your team with the plan for the rest." />
      </div>
    </>
  );
}
