import { Reveal, RevealItem } from "../ui/Reveal";

const problems = [
  {
    title: "The requirements are unclear",
    body: "The DPDP Act is short; the Rules, guidance and customer expectations around it are not. Most teams cannot tell which obligations apply to them, or what “reasonable safeguards” means in a codebase.",
    example: "A founder reads the Act twice and still cannot say whether the product needs a consent manager.",
  },
  {
    title: "Personal data is everywhere",
    body: "Data collected at sign-up ends up in the primary database, the warehouse, analytics tools, support inboxes, logs and backups. Nobody owns the whole picture, so nobody can delete it on request.",
    example: "One phone number, stored in eleven places, including a CSV in someone’s downloads folder.",
  },
  {
    title: "There is no one in-house to own it",
    body: "Early teams rarely have a privacy lead or a security engineer. The work falls to a CTO already shipping the roadmap, and it waits until a customer questionnaire or an incident forces the issue.",
    example: "An enterprise deal stalls on a 300-question security review with no one to answer it.",
  },
  {
    title: "The workflows are fragile",
    body: "Access requests arrive by email, deletions are run by hand, access to production is shared, and there is no plan for the day something leaks. The gaps are invisible until they are expensive.",
    example: "An erasure request is marked done, but the user’s data still sits in the support tool.",
  },
];

export function Problem() {
  return (
    <section className="relative pb-28 pt-16 md:pb-36 md:pt-20" aria-labelledby="problem-title">
      <div className="frame">
        <Reveal>
          <RevealItem as="h2" className="heading max-w-[22ch] text-[clamp(2.1rem,4.6vw,4rem)] text-ink">
            <span id="problem-title">Building software is easy. Protecting trust is harder.</span>
          </RevealItem>
        </Reveal>
      </div>
      <div className="frame mt-14 grid gap-10 md:mt-20 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <RevealItem as="p" className="max-w-sm text-[17px] leading-relaxed text-ink-2">
              Software companies collect personal data from the first sign-up. The law, your customers and your
              investors now expect you to know where it goes and to protect it properly.
            </RevealItem>
          </div>
        </Reveal>

        <Reveal as="ul" className="md:col-span-7 md:col-start-6" stagger={0.09}>
          {problems.map((p) => (
            <RevealItem as="li" key={p.title} className="border-t border-line py-9 first:border-t-0 first:pt-0 last:pb-0">
              <h3 className="text-[21px] font-[540] tracking-[-0.025em] text-ink">{p.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-ink-2">{p.body}</p>
              <p className="mt-4 flex gap-3 text-[14.5px] leading-relaxed text-ink-3">
                <span aria-hidden="true" className="mt-[9px] h-px w-5 shrink-0 bg-ink-4" />
                {p.example}
              </p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
