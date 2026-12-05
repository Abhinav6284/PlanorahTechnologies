import type React from "react";
import Link from "next/link";
import { Button, Arrow } from "../ui/Button";
import { ReadinessFragment } from "../FragmentsMore";
import { Countdown } from "./Countdown";
import { Photo } from "./Photo";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** The first screen: a two-by-two board of filled tiles under the navigation bar. */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="bg-bg px-2 pb-2 pt-[72px]">
      <div className="grid gap-2 lg:h-[calc(100svh-80px)] lg:min-h-[660px] lg:grid-cols-[7fr_5fr] lg:grid-rows-[1.3fr_1fr]">
        {/* Top left: the title on paper */}
        <div className="order-1 flex flex-col justify-end rounded-lg bg-paper p-6 pt-24 text-gunmetal md:p-10 md:pt-32 lg:pt-10">
          <h1 id="hero-title" style={d(40)} className="rise t-display">
            Move fast.
            <br />
            Stay protected.
          </h1>
          <p style={d(140)} className="rise t-lead mt-8 max-w-[36ch] text-slate">
            Privacy and security readiness for Indian software and SaaS companies, built around the DPDP Act, without
            hiring a compliance team.
          </p>
          <div style={d(220)} className="rise mt-8 flex flex-wrap gap-3">
            <Button href="/readiness-check" arrow>
              Get your free readiness check
            </Button>
            <Link
              href="/solutions"
              className="inline-flex h-11 items-center rounded-full bg-paper-2 px-5 text-[15px] font-[520] text-gunmetal transition-colors duration-200 hover:bg-silver/60 active:scale-[0.98]"
            >
              Explore solutions
            </Link>
          </div>
        </div>

        {/* Top right: the photograph, opening like a shutter */}
        <div className="shutter order-2 aspect-[4/3] overflow-hidden rounded-lg lg:aspect-auto">
          <Photo name="rack" eager />
        </div>

        {/* Bottom left: the product, cropped like a photograph */}
        <div
          style={d(300)}
          className="rise relative order-4 h-[380px] overflow-hidden rounded-lg bg-slate md:h-[460px] lg:order-3 lg:h-auto"
        >
          <div className="absolute left-5 top-5 w-[760px] md:left-10 md:top-10 md:w-[860px]">
            <ReadinessFragment />
          </div>
        </div>

        {/* Bottom right: the clock and the studio */}
        <div className="order-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:order-4">
          <div style={d(260)} className="rise flex flex-col justify-between gap-8 rounded-lg bg-bg-2 p-6 md:p-8">
            <Countdown />
            <Link href="/dpdp" className="group/btn t-small inline-flex items-center gap-2 font-[520] text-ink transition-colors hover:text-accent-ink">
              Read the founder’s guide <Arrow />
            </Link>
          </div>
          <div style={d(320)} className="rise flex flex-col justify-between gap-8 rounded-lg bg-accent p-6 text-gunmetal md:p-8">
            <p className="t-lead font-[520]">
              Built by a software studio, so the fixes land in your code, not in a binder.
            </p>
            <Link href="/about" className="group/btn t-small inline-flex items-center gap-2 font-[560] text-gunmetal">
              <span className="underline decoration-gunmetal/40 underline-offset-4 transition-colors group-hover/btn:decoration-gunmetal">
                About Planorah Security
              </span>
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
