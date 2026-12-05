import { Button } from "../ui/Button";
import { Reveal, RevealItem } from "../ui/Reveal";
import { photoCredits } from "./Photo";

/** The close: the opening line returns on the inverted field, with one sentence and one button. */
export function Close() {
  return (
    <section aria-labelledby="close-title" className="bg-bg text-ink">
      <div className="frame flex flex-col justify-between gap-16 py-24 md:min-h-[88svh] md:py-32">
        <Reveal>
          <RevealItem as="h2" className="t-display max-w-[14ch]">
            <span id="close-title">Keep shipping. Stay protected.</span>
          </RevealItem>
        </Reveal>

        <div>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <p className="t-lead max-w-[38ch] text-ink-2 md:col-span-6">
              Book a free consultation and we will tell you, in plain terms, what your product needs before May 2027.
            </p>
            <div className="md:col-span-4 md:col-start-9 md:justify-self-end">
              <Button href="/contact" arrow className="h-14 w-full px-7 text-[16px] sm:w-auto">
                Book a free consultation
              </Button>
            </div>
          </div>

          <p className="t-small mt-16 max-w-[110ch] text-ink-3">
            Photographs:{" "}
            {photoCredits.map((c, k) => (
              <span key={c.href}>
                <a href={c.href} target="_blank" rel="noopener" className="underline decoration-ink-4 underline-offset-2 hover:text-ink">
                  {c.what}
                </a>{" "}
                by {c.who}, {c.lic}
                {k < photoCredits.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
