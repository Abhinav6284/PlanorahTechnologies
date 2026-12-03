import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHead, Ticks } from "@/components/detail/Blocks";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { penalties, penaltyFactors } from "@/lib/content/dpdp";

export const metadata: Metadata = {
  title: "DPDP penalties",
  description: "The maximum penalties under the Schedule to India’s DPDP Act, 2023, up to ₹250 crore, and the factors the Data Protection Board weighs when setting them.",
};

export default function PenaltiesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/dpdp", label: "DPDP" }]}
        title="Penalties."
        intro="The Schedule to the Act sets the ceilings. The Data Protection Board decides the amount in each case, after an inquiry and a hearing."
      />

      <section className="pb-24 md:pb-32" aria-label="Maximum penalties">
        <div className="frame">
          <Reveal>
            <RevealItem>
              <table className="w-full text-left">
                <caption className="sr-only">Maximum penalties under the Schedule to the DPDP Act, 2023</caption>
                <thead>
                  <tr className="text-[13px] text-ink-3">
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
                      <td className="py-6 pr-6 text-[17px] leading-snug text-ink-2">{p.t}</td>
                      <td className={`tabular py-6 text-right text-[17px] ${i === 0 ? "text-ink" : "text-ink-2"} ${p.v.length > 20 ? "max-w-[12rem]" : "whitespace-nowrap"}`}>{p.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-2 py-24 md:py-32" aria-labelledby="factors-title">
        <div className="frame">
          <SectionHead
            id="factors-title"
            title="How the Board sets the amount."
            intro="Section 33 lists the factors. Prompt, effective mitigation and a clean record count in your favour."
          />
          <Reveal className="mt-12 md:mt-16">
            <RevealItem>
              <Ticks items={penaltyFactors} cols={2} />
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="undertaking-title">
        <div className="frame grid gap-12 md:grid-cols-12">
          <h2 id="undertaking-title" className="heading text-[clamp(2rem,3.8vw,3.2rem)] text-ink md:col-span-5">
            Voluntary undertakings.
          </h2>
          <div className="space-y-5 md:col-span-6 md:col-start-7">
            <p className="text-[17px] leading-[1.7] text-ink">
              Under Section 32, the Board may accept a voluntary undertaking from a company at any stage of proceedings: a
              commitment to take specific action, or to stop doing something, within a set time.
            </p>
            <p className="text-[17px] leading-[1.7] text-ink-2">
              An accepted undertaking ends the proceedings on that matter. Breaking it is itself a breach, and can bring a
              penalty up to the amount that applied to the original breach.
            </p>
            <p className="text-[13px] text-ink-4">General information, not legal advice.</p>
          </div>
        </div>
      </section>

      <FinalCta title="Prevention costs less." body="Most of the highest penalties trace back to safeguards and breach response. We can review both." />
    </>
  );
}
