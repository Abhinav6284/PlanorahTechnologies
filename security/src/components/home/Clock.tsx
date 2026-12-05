import { Fragment } from "react";
import Link from "next/link";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Arrow } from "../ui/Button";

type Row = { what: string; means: string; penalty: string };
const groups: { when: string; rows: Row[] }[] = [
  {
    when: "Aug 2023",
    rows: [{ what: "The DPDP Act becomes law", means: "The framework is set; most duties wait for the Rules.", penalty: "" }],
  },
  {
    when: "Nov 2025",
    rows: [{ what: "The DPDP Rules are notified", means: "The Data Protection Board is set up and starts to work as a digital office.", penalty: "" }],
  },
  {
    when: "Nov 2026",
    rows: [{ what: "Consent managers", means: "Platforms that manage consent across services register with the Board.", penalty: "" }],
  },
  {
    when: "May 2027",
    rows: [
      { what: "Notice and consent", means: "Itemised notices; consent captured before analytics runs, and as easy to withdraw.", penalty: "₹50 crore" },
      { what: "Reasonable security safeguards", means: "Encryption, access control, logging and backups you can demonstrate.", penalty: "₹250 crore" },
      { what: "Breach notification", means: "Tell the Board and every affected person; a detailed report within 72 hours.", penalty: "₹200 crore" },
      { what: "Retention and erasure", means: "Delete data once its purpose is served, everywhere it was copied.", penalty: "₹50 crore" },
      { what: "Children’s data", means: "Verifiable parental consent; no tracking or targeted advertising aimed at children.", penalty: "₹200 crore" },
      { what: "Rights and grievances", means: "Access, correction and erasure requests that complete, and a way to complain.", penalty: "₹50 crore" },
      { what: "Significant Data Fiduciary duties", means: "A Data Protection Officer in India, independent audits and impact assessments.", penalty: "₹150 crore" },
    ],
  },
];

/** The dates and duties of the DPDP Act as a table without lines; alternate rows carry a tone. */
export function Clock() {
  let n = 0;
  return (
    <section aria-labelledby="clock-title" className="bg-paper py-28 text-gunmetal md:py-44">
      <div className="frame">
        <Reveal className="md:grid md:grid-cols-12">
          <RevealItem as="h2" className="t-display md:col-span-9">
            <span id="clock-title">
              The DPDP
              <br />
              <span className="pl-[0.9em] md:pl-[16.66%]">clock</span>
            </span>
          </RevealItem>
        </Reveal>

        <div className="mt-16 md:mt-20">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                When each part of the DPDP Act and Rules applies, what it asks of a software team, and the maximum penalty
              </caption>
              <thead className="hidden md:table-header-group">
                <tr className="t-small text-slate">
                  <th scope="col" className="w-[13%] py-3 pl-4 font-[500]">When</th>
                  <th scope="col" className="w-[25%] py-3 font-[500]">Duty</th>
                  <th scope="col" className="py-3 font-[500]">What it asks of a software team</th>
                  <th scope="col" className="w-[14%] py-3 pr-4 text-right font-[500]">Maximum penalty</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((g, gi) => (
                  <Fragment key={g.when}>
                    {gi > 0 && (
                      <tr aria-hidden="true">
                        <td colSpan={4} className="h-6" />
                      </tr>
                    )}
                    {g.rows.map((r, ri) => {
                      const tone = n++ % 2 === 0 ? "bg-paper-2" : "";
                      return (
                        <tr key={r.what} className={`${tone} t-body block px-4 py-4 md:table-row md:p-0`}>
                          <td className="block pb-2 font-[560] md:table-cell md:py-4 md:pl-4 md:align-top">
                            {ri === 0 ? g.when : <span className="sr-only">{g.when}</span>}
                          </td>
                          <th scope="row" className="block text-left font-[560] md:table-cell md:py-4 md:pr-6 md:align-top">
                            {r.what}
                          </th>
                          <td className="block text-slate md:table-cell md:py-4 md:pr-6 md:align-top">{r.means}</td>
                          <td className="block pt-1 md:table-cell md:py-4 md:pr-4 md:text-right md:align-top">
                            {r.penalty ? (
                              <span>
                                <span className="md:sr-only">Up to </span>
                                {r.penalty}
                              </span>
                            ) : (
                              <span className="text-slate">
                                <span className="sr-only">No penalty attached</span>
                                <span aria-hidden="true" className="hidden md:inline">–</span>
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </Fragment>
                ))}
              </tbody>
            </table>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/dpdp"
            className="group/btn t-lead inline-flex items-center gap-2 font-[520] underline decoration-gunmetal/30 underline-offset-[6px] transition-colors hover:decoration-gunmetal"
          >
            Read the founder’s guide to DPDP <Arrow />
          </Link>
          <p className="t-small text-slate">
            Penalties are the maximum the Board can impose per breach. General information, not legal advice.
          </p>
        </div>
      </div>
    </section>
  );
}
