import { Reveal, RevealItem } from "../ui/Reveal";
import { Photo, type PhotoName } from "./Photo";

const problems: { title: string; body: string; example: string; photo: PhotoName; size: string }[] = [
  {
    title: "The requirements are unclear",
    body: "The DPDP Act is short; the Rules, guidance and customer expectations around it are not. Most teams cannot tell which obligations apply to them, or what “reasonable safeguards” means in a codebase.",
    example: "A founder reads the Act twice and still cannot say whether the product needs a consent manager.",
    photo: "fibre",
    size: "w-full max-w-[320px] aspect-[3/2]",
  },
  {
    title: "Personal data is everywhere",
    body: "Data collected at sign-up ends up in the primary database, the warehouse, analytics tools, support inboxes, logs and backups. Nobody owns the whole picture, so nobody can delete it on request.",
    example: "One phone number, stored in eleven places, including a CSV in someone’s downloads folder.",
    photo: "catalogue",
    size: "w-[200px] aspect-square",
  },
  {
    title: "No one in-house owns it",
    body: "Early teams rarely have a privacy lead or a security engineer. The work falls to a CTO already shipping the roadmap, and it waits until a customer questionnaire or an incident forces the issue.",
    example: "An enterprise deal stalls on a 300-question security review with no one to answer it.",
    photo: "keys",
    size: "w-[250px] aspect-[4/5]",
  },
  {
    title: "The workflows are fragile",
    body: "Access requests arrive by email, deletions are run by hand, access to production is shared, and there is no plan for the day something leaks. The gaps are invisible until they are expensive.",
    example: "An erasure request is marked done, but the user’s data still sits in the support tool.",
    photo: "mail",
    size: "w-[220px] aspect-[3/4]",
  },
];

/** Rows hung from one axis, each with a photograph in the right margin. */
export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="bg-paper py-28 text-gunmetal md:py-44">
      <Reveal className="frame md:grid md:grid-cols-12">
        <RevealItem as="h2" className="t-display md:col-span-8 md:col-start-5">
          <span id="problems-title">Trust breaks in four places.</span>
        </RevealItem>
        <RevealItem as="p" className="t-lead mt-8 max-w-[40ch] text-slate md:col-span-6 md:col-start-5">
          Software companies collect personal data from the first sign-up. The law, your customers and your investors
          now expect you to know where it goes and to protect it properly.
        </RevealItem>
      </Reveal>

      <ul className="frame mt-20 space-y-16 md:mt-32 md:space-y-28">
        {problems.map((p) => (
          <li key={p.title}>
            <Reveal className="grid gap-6 md:grid-cols-12 md:gap-x-6">
              <RevealItem className="md:col-span-5 md:col-start-5">
                <h3 className="t-heading">{p.title}</h3>
                <p className="t-body mt-5 max-w-[40ch]">{p.body}</p>
                <p className="t-body mt-4 max-w-[40ch] text-slate">{p.example}</p>
              </RevealItem>
              <RevealItem className="md:col-span-3 md:col-start-10 md:justify-self-end">
                <div className={`overflow-hidden ${p.size}`}>
                  <Photo name={p.photo} className="transition-transform duration-700 ease-out hover:scale-[1.04]" />
                </div>
              </RevealItem>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
