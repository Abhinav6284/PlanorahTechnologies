import { Button } from "../ui/Button";
import { Reveal, RevealItem } from "../ui/Reveal";

/** The close: the opening line returns, with one sentence and one button. */
export function Close() {
  return (
    <section aria-labelledby="close-title" className="bg-bg py-28 text-ink md:py-40">
      <div className="frame grid gap-10 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-12">
          <RevealItem as="h2" className="t-display">
            <span id="close-title">Keep shipping. Stay protected.</span>
          </RevealItem>
        </Reveal>
        <div className="lg:col-span-6">
          <p className="t-lead max-w-[34ch] text-ink-2">
            Book a free consultation. We will tell you, in plain terms, what your product needs before May 2027.
          </p>
          <Button href="/contact" arrow className="mt-8 h-12 px-6 text-[16px]">
            Book a free consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
