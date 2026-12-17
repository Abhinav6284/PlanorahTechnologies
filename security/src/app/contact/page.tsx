import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 30-minute consultation with Planorah Security about privacy, security and DPDP readiness.",
};

const next = [
  { t: "We reply to arrange a call", d: "A 30-minute video call at a time that suits you." },
  { t: "We listen to how you build", d: "Your product, your stack, your users, and what is prompting the conversation." },
  { t: "You leave with next steps", d: "Your most important gaps and what to do first, whether or not you work with us." },
];

export default function ContactPage() {
  return (
    <>
    <PageHeader
      kicker="Contact"
      title="Start with a conversation."
      intro="Book a free consultation to assess your privacy and security readiness. Bring your questions about DPDP, customer security reviews or anything in between."
    />
    <section className="pb-24 md:pb-32">
      <div className="frame grid gap-16 lg:grid-cols-12">
        <div className="max-lg:order-2 lg:col-span-5">
          <div>
            <h2 className="heading text-[28px] text-ink">What happens next</h2>
            <ol className="mt-5 space-y-5">
              {next.map((n, i) => (
                <li key={n.t} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-accent" : "bg-ink-4"}`}
                  />
                  <span>
                    <span className="block text-[16px] text-ink">{n.t}</span>
                    <span className="mt-0.5 block text-[17px] leading-snug text-ink-3">{n.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <dl className="mt-14 space-y-4 text-[16px]">
              <div>
                <dt className="text-[16px] text-ink-3">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="text-ink transition-colors hover:text-accent-ink">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[16px] text-ink-3">Phone and WhatsApp</dt>
                <dd className="mt-1">
                  <a href={site.phoneHref} className="text-ink transition-colors hover:text-accent-ink">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[16px] text-ink-3">Office</dt>
                <dd className="mt-1 text-ink-2">{site.address}</dd>
              </div>
            </dl>
          </div>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <RevealItem className="relative rounded-3xl bg-bg-2 p-6 md:p-10">
            <h2 className="heading text-[32px] text-ink">Book a free consultation</h2>
            <p className="mb-8 mt-2 text-[16px] text-ink-3">
              Prefer to start on your own?{" "}
              <Link href="/readiness-check" className="text-ink-2 underline decoration-ink/30 underline-offset-4 hover:text-ink">
                Take the readiness check
              </Link>
              .
            </p>
            <ContactForm />
          </RevealItem>
        </Reveal>
      </div>
    </section>
    </>
  );
}
