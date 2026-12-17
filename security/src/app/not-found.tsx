import { GlassWall } from "@/components/GlassWall";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="wall flex min-h-[92svh] items-center pb-24 pt-28">
      <GlassWall />
      <div className="frame">
        <div className="stand lift max-w-[820px]">
          <div className="fold px-6 py-9 md:px-12 md:py-12">
            <p className="text-[17px] font-semibold text-accent-ink">Error 404</p>
            <h1 className="display mt-4 pr-6 text-[clamp(2.7rem,1.4rem+4.4vw,5.4rem)] text-ink">This page was never collected.</h1>
            <p className="t-lead mt-6 max-w-md text-ink-2">The link may be old or mistyped. Everything else is where it should be.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/" arrow>
                Back to home
              </Button>
              <Button href="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
