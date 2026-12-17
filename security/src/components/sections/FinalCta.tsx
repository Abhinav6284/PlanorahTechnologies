import { Button } from "../ui/Button";
import { Reveal, RevealItem } from "../ui/Reveal";

export function FinalCta({
  title = "Your next release should be built on trust.",
  body = "Talk to Planorah Security to assess your privacy and security readiness.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="wall on-dark py-28 md:py-40" aria-labelledby="cta-title">
      <Reveal className="frame">
        <RevealItem as="h2" className="display max-w-[15ch] text-[clamp(2.7rem,1.2rem+5.6vw,6.6rem)] text-ink">
          <span id="cta-title">{title}</span>
        </RevealItem>
        <RevealItem as="p" className="t-lead mt-7 max-w-[40ch] text-ink">
          {body}
        </RevealItem>
        <RevealItem className="mt-9 flex flex-wrap gap-3">
          <Button href="/contact" arrow>
            Book a free consultation
          </Button>
          <Button href="/readiness-check" variant="secondary" className="bg-white! text-[#12302e]! hover:bg-[#eaf4f1]!">
            Take the readiness check
          </Button>
        </RevealItem>
      </Reveal>
    </section>
  );
}
