import type React from "react";
import { Button } from "../ui/Button";
import { HeroVisual } from "../HeroVisual";
import { Countdown } from "./Countdown";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** The first screen: one strong line, what it is, one action, and the product itself. */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="bg-bg pt-32 md:pt-40">
      <div className="frame">
        <h1 id="hero-title" style={d(40)} className="rise t-display text-ink">
          Move fast.
          <br />
          Stay protected.
        </h1>
        <div style={d(140)} className="rise mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
          <p className="t-lead max-w-[34ch] text-ink-2">
            Privacy and security readiness for Indian software and SaaS companies, built around the DPDP Act.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/readiness-check" arrow className="h-12 px-6 text-[16px]">
              Get your free readiness check
            </Button>
            <Button href="/solutions" variant="secondary" className="h-12 px-6 text-[16px]">
              Explore solutions
            </Button>
          </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Countdown />
          </div>
        </div>
      </div>

      <div style={d(300)} className="rise frame mt-14 md:mt-20">
        <HeroVisual />
        <p className="t-small mt-4 text-ink-3">Illustration · sample data</p>
      </div>
    </section>
  );
}
