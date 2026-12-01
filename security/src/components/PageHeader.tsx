import type React from "react";
import type { ReactNode } from "react";

export function PageHeader({
  kicker,
  title,
  intro,
  aside,
}: {
  kicker: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[20%] top-[-300px] h-[560px] w-[900px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(123_147_255/0.09),transparent)]"
      />
      <div className="frame relative grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="rise flex items-center gap-2 text-[14px] text-ink-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {kicker}
          </p>
          <h1 style={{ "--d": "60ms" } as React.CSSProperties} className="rise display mt-6 text-[clamp(2.6rem,5.6vw,4.8rem)] text-ink">
            {title}
          </h1>
          <p style={{ "--d": "140ms" } as React.CSSProperties} className="rise mt-8 max-w-[38rem] text-[17px] leading-[1.6] text-ink-2 md:text-[18px]">
            {intro}
          </p>
        </div>
        {aside && (
          <div style={{ "--d": "220ms" } as React.CSSProperties} className="rise md:col-span-4 md:justify-self-end">
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
