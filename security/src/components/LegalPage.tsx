import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={`Last updated ${updated}`} />
      <section className="pb-24 md:pb-32">
        <div className="frame">
          <div className="prose-legal max-w-[44rem] [&>h2:first-child]:mt-0">{children}</div>
        </div>
      </section>
    </>
  );
}
