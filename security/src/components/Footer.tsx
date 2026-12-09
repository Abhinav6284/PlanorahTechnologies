import Link from "next/link";
import { LogoMark } from "./Logo";
import { nav, services, site } from "@/lib/site";
import { resources } from "@/lib/content/dpdp";

export function Footer() {
  return (
    <footer className="relative mt-auto bg-bg-2">
      <div className="frame grid gap-12 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2.5 text-ink">
            <LogoMark />
            <span className="text-[15px] font-[560] tracking-[-0.02em]">
              Planorah <span className="text-ink-3">Security</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-ink-3">
            Privacy and security readiness for software companies. An initiative by{" "}
            <a href={site.parentUrl} className="text-ink-2 transition-colors hover:text-ink">
              Planorah Technologies
            </a>
            .
          </p>
        </div>

        <FooterCol title="Company" links={[...nav, { href: "/readiness-check", label: "Readiness check" }]} />
        <FooterCol
          title="Solutions"
          links={services.map((s) => ({ href: `/solutions/${s.slug}`, label: s.title }))}
          className="lg:col-span-3"
        />
        <FooterCol
          title="DPDP"
          links={[{ href: "/dpdp", label: "Founder’s guide" }, ...resources.map((x) => ({ href: x.href, label: x.title }))]}
        />
        <div className="lg:col-span-2">
          <h2 className="text-[13px] font-[520] text-ink">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[14px] text-ink-3 [overflow-wrap:anywhere]">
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

      <div className="frame" aria-hidden="true">
        <svg viewBox="0 0 1000 118" className="block w-full text-ink" role="presentation">
          <text x="0" y="96" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor" style={{ fontFamily: "var(--font-sans)", fontWeight: 560, fontSize: 124, letterSpacing: "-0.04em" }}>
            Planorah Security
          </text>
        </svg>
      </div>

      <div className="frame space-y-2 pt-6 text-[13px] leading-relaxed text-ink-3">
        <p>
          Planorah Technologies · {site.entityType} · GSTIN {site.gstin}
        </p>
        <p className="max-w-[90ch]">
          Planorah Technologies provides technical compliance and engineering services. Legal advice is provided
          independently by an enrolled advocate. Nothing on this site is legal advice or solicitation of legal work.
        </p>
      </div>

      <div className="frame flex flex-col gap-3 py-6 text-[13px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Planorah Technologies. All rights reserved.</p>
        <div className="flex gap-5">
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
  className = "lg:col-span-2",
}: {
  title: string;
  links: { href: string; label: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-[13px] font-[520] text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[14px]">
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
