import type { Metadata } from "next";
import type React from "react";
import Link from "next/link";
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
    <section className="grain relative overflow-hidden pb-28 pt-36 md:pb-32 md:pt-48">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[25%] top-[-300px] h-[560px] w-[900px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(123_147_255/0.09),transparent)]"
      />
      <div className="frame relative grid gap-16 lg:grid-cols-12">
        <div className="max-w-xl lg:col-span-5">
          <p className="rise flex items-center gap-2 text-[14px] text-ink-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Contact
          </p>
          <h1 style={{ "--d": "60ms" } as React.CSSProperties} className="rise display mt-6 text-[clamp(2.6rem,4.4vw,4rem)] text-ink">
            Start with a
            <br />
            conversation.
          </h1>
          <p style={{ "--d": "140ms" } as React.CSSProperties} className="rise mt-8 max-w-md text-[17px] leading-[1.6] text-ink-2">
            Book a free consultation to assess your privacy and security readiness. Bring your questions about DPDP,
            customer security reviews or anything in between.
          </p>

          <div style={{ "--d": "200ms" } as React.CSSProperties} className="rise">
            <h2 className="mt-14 text-[15px] font-[520] text-ink">What happens next</h2>
            <ol className="mt-5 space-y-5">
              {next.map((n, i) => (
                <li key={n.t} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-accent shadow-[0_0_10px_rgb(123_147_255/0.9)]" : "bg-ink-4"}`}
                  />
                  <span>
                    <span className="block text-[15.5px] text-ink">{n.t}</span>
                    <span className="mt-0.5 block text-[14.5px] leading-snug text-ink-3">{n.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div style={{ "--d": "260ms" } as React.CSSProperties} className="rise">
            <dl className="mt-14 space-y-4 text-[15px]">
              <div>
                <dt className="text-[13px] text-ink-3">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="text-ink transition-colors hover:text-accent-ink">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-ink-3">Phone and WhatsApp</dt>
                <dd className="mt-1">
                  <a href={site.phoneHref} className="text-ink transition-colors hover:text-accent-ink">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-ink-3">Office</dt>
                <dd className="mt-1 text-ink-2">{site.address}</dd>
              </div>
            </dl>
          </div>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <RevealItem className="relative rounded-3xl bg-surface/60 p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)] md:p-10">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-50" />
            <h2 className="text-[22px] font-[540] tracking-[-0.025em] text-ink">Book a free consultation</h2>
            <p className="mb-8 mt-2 text-[15px] text-ink-3">
              Prefer to start on your own?{" "}
              <Link href="/readiness-check" className="text-ink-2 underline decoration-white/20 underline-offset-4 hover:text-ink">
                Take the readiness check
              </Link>
              .
            </p>
            <ContactForm />
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
