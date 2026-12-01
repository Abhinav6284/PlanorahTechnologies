import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80dvh] items-center overflow-hidden pt-24">
      <div className="frame">
        <p className="text-[14px] text-ink-3">Error 404</p>
        <h1 className="display mt-5 text-[clamp(2.75rem,6.4vw,5.6rem)] text-ink">This page was never collected.</h1>
        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">
          The link may be old or mistyped. Everything else is where it should be.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" arrow>
            Back to home
          </Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
