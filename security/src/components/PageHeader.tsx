import Link from "next/link";
import type { ReactNode } from "react";
import { GlassWall } from "./GlassWall";

export type Crumb = { href: string; label: string };

export function PageHeader({
  kicker,
  crumbs,
  title,
  intro,
  aside,
  meta,
}: {
  kicker?: string;
  crumbs?: Crumb[];
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <section className="wall pb-24 pt-28 md:pb-28 md:pt-36">
      <GlassWall />
      <div className="frame grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="stand lift lg:col-span-8">
          <div className="fold px-6 pb-8 pt-8 md:px-12 md:pb-12 md:pt-11">
            {crumbs ? (
              <nav aria-label="Breadcrumb" className="pr-10">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[17px] font-semibold text-accent-ink">
                  {crumbs.map((c) => (
                    <li key={c.href} className="flex items-center gap-2">
                      <Link href={c.href} className="underline-offset-4 hover:underline">
                        {c.label}
                      </Link>
                      <span aria-hidden="true" className="text-ink-4">
                        /
                      </span>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : (
              kicker && <p className="pr-10 text-[17px] font-semibold text-accent-ink">{kicker}</p>
            )}
            <h1 className="display mt-4 text-[clamp(2.3rem,1.2rem+4.6vw,5.4rem)] text-ink">{title}</h1>
            <p className="t-lead mt-6 max-w-[38rem] text-ink-2">{intro}</p>
            {meta && <div className="mt-8">{meta}</div>}
          </div>
        </div>
        {aside && <div className="on-dark rounded-3xl bg-deep p-6 md:p-7 lg:col-span-4">{aside}</div>}
      </div>
    </section>
  );
}
