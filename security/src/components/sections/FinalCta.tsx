import { Button } from "../ui/Button";
import { Reveal, RevealItem } from "../ui/Reveal";
import { LogoMark } from "../Logo";

export function FinalCta({
  title = "Your next release should be built on trust.",
  body = "Talk to Planorah Security to assess your privacy and security readiness.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="grain relative overflow-hidden py-28 md:py-40" aria-labelledby="cta-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(123_147_255/0.13),rgb(141_123_255/0.05)_60%,transparent)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-40" />
      <Reveal className="frame relative flex flex-col items-center text-center">
        <RevealItem>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_0_40px_-6px_rgb(123_147_255/0.45)]">
            <LogoMark className="h-6 w-6" />
          </span>
        </RevealItem>
        <RevealItem as="h2" className="display mt-10 text-[clamp(2.25rem,6vw,5.2rem)] md:max-w-[15ch] text-ink">
          <span id="cta-title">{title}</span>
        </RevealItem>
        <RevealItem as="p" className="mt-6 max-w-lg text-[17px] leading-relaxed text-ink-2 md:text-[18px]">
          {body}
        </RevealItem>
        <RevealItem className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact" arrow>
            Book a Free Consultation
          </Button>
          <Button href="/readiness-check" variant="secondary">
            Take the readiness check
          </Button>
        </RevealItem>
      </Reveal>
    </section>
  );
}
