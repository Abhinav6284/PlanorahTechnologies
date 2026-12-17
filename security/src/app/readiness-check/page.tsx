import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ReadinessCheck } from "@/components/ReadinessCheck";

export const metadata: Metadata = {
  title: "Free readiness check",
  description:
    "Ten questions, three minutes. See how ready your software company is for India's DPDP Act and where to start.",
};

export default function ReadinessPage() {
  return (
    <>
      <PageHeader
        kicker="Free readiness check"
        title="Where do you stand today?"
        intro="Ten questions about how your product handles personal data. Answer honestly; “not sure” is a useful answer. You will get a readiness level and the first things to fix."
      />
      <section className="pb-24 md:pb-32">
        <div className="frame">
          <ReadinessCheck />
          <p className="t-body mt-6 text-ink-3">
            Your answers stay in your browser. Nothing is sent unless you choose to email us your results.
          </p>
        </div>
      </section>
    </>
  );
}
