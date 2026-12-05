import { Reveal, RevealItem } from "../ui/Reveal";
import { Photo } from "./Photo";

/** A photograph with two figure tiles, butted together without gutters. */
export function Stakes() {
  return (
    <section aria-labelledby="stakes-title" className="bg-paper pt-28 text-gunmetal md:pt-40">
      <Reveal className="frame grid gap-6 pb-10 md:grid-cols-12 md:items-end md:pb-12">
        <RevealItem as="h2" className="t-heading md:col-span-6">
          <span id="stakes-title">What one breach can cost</span>
        </RevealItem>
        <RevealItem as="p" className="t-body max-w-[46ch] text-slate md:col-span-5 md:col-start-8">
          An exchange like this one put each number on one line. Today one customer’s phone number sits in eleven
          places: your database, warehouse, analytics, support inbox, logs and backups.
        </RevealItem>
      </Reveal>

      <div className="grid lg:h-[min(62vw,860px)] lg:grid-cols-[2fr_1fr]">
        <div className="aspect-[4/3] overflow-hidden lg:aspect-auto">
          <Photo name="exchange" className="drift" />
        </div>
        <Reveal className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2" stagger={0.12}>
          <RevealItem className="min-h-[50vw] bg-accent p-5 text-gunmetal sm:p-7 lg:min-h-0 lg:p-8">
            <p className="t-display">₹250 crore</p>
            <p className="t-body mt-4 max-w-[26ch]">
              The maximum penalty for failing to keep reasonable security safeguards.
            </p>
          </RevealItem>
          <RevealItem className="min-h-[50vw] bg-slate p-5 text-ink sm:p-7 lg:min-h-0 lg:p-8">
            <p className="t-display">72 hours</p>
            <p className="t-body mt-4 max-w-[26ch]">
              To send the Data Protection Board a detailed report after you learn of a breach.
            </p>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
