import Link from "next/link";
import { BrandMark } from "./Logo";
import { MotionToggle } from "./Effects";
import { nav, services, site } from "@/lib/site";
import { resources } from "@/lib/content/dpdp";

export function Footer() {
  return (
    <footer className="on-dark relative mt-auto bg-deep">
      <picture className="sign">
        <source media="(max-width: 819px)" srcSet="/security/img/gate-small.webp" />
        <img src="/security/img/gate.webp" alt="A paper model of a red fort gate, its green doors shut with a large gold padlock, a Security sign on top and a person arriving by bicycle" width={2400} height={1000} loading="lazy" />
      </picture>
      <div className="frame grid gap-12 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-[1.35fr_.8fr_1.3fr_.85fr_1.6fr]">
        <div>
          <div className="flex items-center gap-2.5 text-ink">
            <BrandMark className="h-10 w-10 rounded-[10px] bg-white p-1" />
            <span className="pt-1 text-[24px] font-extrabold leading-none tracking-[-0.02em]">Planorah Security</span>
          </div>
          <p className="mt-5 max-w-xs text-[17px] leading-relaxed text-ink-3">
            Privacy and security readiness for software companies. An initiative by{" "}
            <a href={site.parentUrl} className="text-ink-2 underline underline-offset-4 hover:text-ink">
              Planorah Technologies
            </a>
            .
          </p>
        </div>

        <FooterCol title="Company" links={[...nav, { href: "/readiness-check", label: "Readiness check" }]} />
        <FooterCol
          title="Solutions"
          links={services.map((s) => ({ href: `/solutions/${s.slug}`, label: s.title }))}
        />
        <FooterCol
          title="DPDP"
          links={[{ href: "/dpdp", label: "Founder’s guide" }, ...resources.map((x) => ({ href: x.href, label: x.title }))]}
        />
        <div>
          <h2 className="text-[18px] font-bold text-ink">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[16px] text-ink-3 [overflow-wrap:anywhere]">
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="transition-colors hover:text-ink">
                {site.phone}
              </a>
            </li>
            <li className="leading-relaxed">{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="frame space-y-2 pt-6 text-[17px] leading-relaxed text-ink-3">
        <p>
          {["Planorah Technologies", site.entityType, site.gstin && `GSTIN ${site.gstin}`].filter(Boolean).join(" · ")}
        </p>
        <p className="max-w-[90ch]">
          Planorah Technologies provides technical compliance and engineering services. Legal advice is provided
          independently by an enrolled advocate. Nothing on this site is legal advice or solicitation of legal work.
        </p>
      </div>

      <div className="frame flex flex-col gap-3 py-6 text-[16px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Planorah Technologies. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">
          <MotionToggle />
          <Link href="/privacy" className="transition-colors hover:text-ink-2">
            Privacy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-ink-2">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="text-[18px] font-bold text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[16px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-ink-3 transition-colors hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
