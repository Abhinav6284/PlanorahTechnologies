import type React from "react";
import Link from "next/link";
import { HeroVisual } from "../HeroVisual";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="grain relative overflow-hidden pt-32 md:pt-40">
      {/* Low key light from above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-340px] h-[620px] w-[1100px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(123_147_255/0.10),transparent)]"
      />

      <div className="frame relative">
        <div className="rise">
          <p className="flex items-center gap-2 text-[14px] text-ink-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_rgb(123_147_255/0.9)]" />
            Security and privacy for software companies
          </p>
        </div>

        <h1 style={{ "--d": "60ms" } as React.CSSProperties} className="rise display mt-6 text-[clamp(3.1rem,8vw,6.6rem)] text-ink">
          Move fast.
          <br />
          <span className="text-ink/[0.62]">Stay protected.</span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-12 md:items-end">
          <div style={{ "--d": "160ms" } as React.CSSProperties} className="rise md:col-span-6">
            <p className="max-w-[34rem] text-[17px] leading-[1.6] text-ink-2 md:text-[18px]">
              Planorah Security helps software and SaaS companies understand, implement, and maintain data
              privacy and security readiness, without building an internal compliance team.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/readiness-check" arrow>
                Get Your Free Readiness Check
              </Button>
              <Button href="/solutions" variant="secondary">
                Explore Solutions
              </Button>
            </div>
            <p className="mt-6 text-[13px] text-ink-4">An initiative by Planorah Technologies</p>
          </div>

          <div style={{ "--d": "260ms" } as React.CSSProperties} className="rise md:col-span-5 md:col-start-8 md:justify-self-end">
            <Link
              href="/dpdp"
              className="group block max-w-sm rounded-2xl bg-white/[0.025] p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)] transition-[background-color,box-shadow] duration-300 hover:bg-white/[0.04] hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]"
            >
              <span className="flex items-center gap-2 text-[13px] text-accent-ink">
                <span className="h-1 w-1 rounded-full bg-accent" />
                DPDP Rules, 2025 are in force
              </span>
              <span className="mt-2.5 block text-[15px] leading-snug text-ink">
                Most obligations apply from May 2027. Here is what a software company needs to do before then.
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-ink-3 transition-colors group-hover:text-ink">
                Read the founder’s guide
                <svg viewBox="0 0 16 16" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div style={{ "--d": "320ms" } as React.CSSProperties} className="rise frame relative mt-16 md:mt-20">
        <HeroVisual />
      </div>
    </section>
  );
}
