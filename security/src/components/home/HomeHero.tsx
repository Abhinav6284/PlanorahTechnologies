import { Button } from "../ui/Button";
import { GlassWall } from "../GlassWall";
import { HeroVisual } from "../HeroVisual";
import { Countdown } from "./Countdown";

/** The first screen: the glass wall closing in front of the gate, one strong line, one action. The product itself follows. */
export function HomeHero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="wall on-dark flex min-h-[100svh] flex-col justify-end pb-24 pt-32 md:pb-28">
        <GlassWall />
        <div className="frame">
          <h1 id="hero-title" className="stand t-display text-ink">
            Move fast.
            <br />
            Stay protected.
          </h1>
          <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-lead max-w-[36ch] text-ink">
                Privacy and security readiness for Indian software and SaaS companies, built around the DPDP Act.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/readiness-check" arrow>
                  Get your free readiness check
                </Button>
                <Button href="/solutions" variant="secondary" className="bg-white! text-[#12302e]! hover:bg-[#eaf4f1]!">
                  Explore solutions
                </Button>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Countdown />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="see-title" className="pb-20 md:pb-28">
        <div className="frame">
          <h2 id="see-title" className="t-heading max-w-[20ch]">
            See every gap, and who is closing it
          </h2>
          <div className="mt-10 md:mt-14">
            <HeroVisual />
          </div>
          <p className="t-small mt-4 text-ink-3">Illustration · sample data</p>
        </div>
      </section>
    </>
  );
}
