import type { Metadata } from "next";
import { ReadinessCheck } from "@/components/ReadinessCheck";
import type React from "react";

export const metadata: Metadata = {
  title: "Free readiness check",
  description:
    "Ten questions, three minutes. See how ready your software company is for India's DPDP Act and where to start.",
};

export default function ReadinessPage() {
  return (
    <section className="grain relative overflow-hidden pb-28 pt-36 md:pb-32 md:pt-48">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-280px] h-[600px] w-[1000px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(123_147_255/0.10),transparent)]"
      />
      <div className="frame relative grid gap-14 lg:grid-cols-12">
        <div className="max-w-xl lg:col-span-4">
          <p className="rise flex items-center gap-2 text-[14px] text-ink-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Free readiness check
          </p>
          <h1 style={{ "--d": "60ms" } as React.CSSProperties} className="rise display mt-6 text-[clamp(2.4rem,3.6vw,3.4rem)] text-ink">
            Where do you
            <br />
            stand today?
          </h1>
          <p style={{ "--d": "140ms" } as React.CSSProperties} className="rise mt-8 text-[17px] leading-[1.6] text-ink-2">
            Ten questions about how your product handles personal data. Answer honestly; “not sure” is a useful answer.
            You will get a readiness level and the first things to fix.
          </p>
          <p style={{ "--d": "200ms" } as React.CSSProperties} className="rise mt-6 text-[14px] leading-relaxed text-ink-3">
            Your answers stay in your browser. Nothing is sent unless you choose to email us your results.
          </p>
        </div>
        <div style={{ "--d": "180ms" } as React.CSSProperties} className="rise lg:col-span-8">
          <ReadinessCheck />
        </div>
      </div>
    </section>
  );
}
