import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="pb-28 pt-36 md:pb-40 md:pt-48">
      <div className="frame grid gap-12 md:grid-cols-12">
        <header className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <h1 className="display text-[clamp(2.6rem,4.6vw,4rem)] text-ink">{title}</h1>
            <p className="mt-5 text-[14px] text-ink-3">Last updated {updated}</p>
          </div>
        </header>
        <div className="prose-legal max-w-[44rem] md:col-span-7 md:col-start-6 [&>h2:first-child]:mt-0">{children}</div>
      </div>
    </article>
  );
}
