"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { site } from "@/lib/site";
import { buttonClass, Arrow } from "./ui/Button";

type Answer = 2 | 1 | 0 | -1; // yes, partly, no, not sure

const questions: { area: string; q: string; help: string; fix: string; weight: 1 | 2 }[] = [
  {
    area: "Data inventory",
    q: "Do you have an up-to-date list of every system that stores personal data?",
    help: "Databases, warehouses, analytics, support and marketing tools, logs and backups.",
    fix: "Build a system-level personal data inventory, including vendors and backups.",
    weight: 2,
  },
  {
    area: "Notice",
    q: "Does your privacy notice explain, per purpose, what you collect and why?",
    help: "Itemised and in plain language, with how to withdraw consent and how to complain.",
    fix: "Rewrite your notice per purpose and make it available in English and Indian languages.",
    weight: 1,
  },
  {
    area: "Consent",
    q: "Is consent captured before analytics, marketing or tracking tools run?",
    help: "Not just a banner: the tools should stay off until consent is given.",
    fix: "Gate analytics and marketing SDKs behind recorded consent state.",
    weight: 2,
  },
  {
    area: "Consent",
    q: "Can users withdraw consent as easily as they gave it?",
    help: "And does withdrawal actually stop the processing downstream?",
    fix: "Add one-step consent withdrawal that propagates to every downstream tool.",
    weight: 1,
  },
  {
    area: "Retention",
    q: "Do you have retention periods, enforced by automated deletion?",
    help: "Including inactive accounts, logs, exports and backups.",
    fix: "Define retention per data category and schedule erasure jobs to enforce it.",
    weight: 2,
  },
  {
    area: "Rights",
    q: "Can you complete an access or erasure request across all your systems?",
    help: "Including third-party tools such as your CRM and support desk.",
    fix: "Design a rights workflow with identity checks and cross-system deletion runbooks.",
    weight: 2,
  },
  {
    area: "Safeguards",
    q: "Is production access restricted, protected by MFA and logged?",
    help: "Shared credentials and unlogged database access are the commonest gaps.",
    fix: "Enforce least-privilege access, MFA and access logging on production systems.",
    weight: 2,
  },
  {
    area: "Breach response",
    q: "Do you have a breach response plan with a named owner?",
    help: "Who decides, who investigates, and who notifies the Board and affected people.",
    fix: "Write and rehearse a breach response and notification playbook with named owners.",
    weight: 2,
  },
  {
    area: "Processors",
    q: "Do your contracts with vendors cover how they handle personal data?",
    help: "Cloud, email, analytics, support and AI providers.",
    fix: "Review processor contracts and add data protection terms where missing.",
    weight: 1,
  },
  {
    area: "Children",
    q: "If children could use your product, do you obtain verifiable parental consent?",
    help: "Answer yes if your product is clearly not for anyone under 18 and you enforce that.",
    fix: "Add age-gating and verifiable parental consent, and remove tracking for minors.",
    weight: 1,
  },
];

const options: { v: Answer; label: string }[] = [
  { v: 2, label: "Yes" },
  { v: 1, label: "Partly" },
  { v: 0, label: "No" },
  { v: -1, label: "Not sure" },
];

const label = (v: Answer) => options.find((o) => o.v === v)!.label;

export function ReadinessCheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(Answer | null)[]>(() => questions.map(() => null));
  const done = step >= questions.length;

  function choose(v: Answer) {
    setAnswers((a) => a.map((x, i) => (i === step ? v : x)));
    setTimeout(() => setStep((s) => s + 1), 180);
  }

  const result = useMemo(() => {
    let score = 0;
    let max = 0;
    const gaps: { area: string; fix: string; priority: "High" | "Medium"; ans: Answer }[] = [];
    questions.forEach((q, i) => {
      const a = answers[i] ?? 0;
      max += 2 * q.weight;
      score += Math.max(a, 0) * q.weight;
      if (a < 2) gaps.push({ area: q.area, fix: q.fix, priority: q.weight === 2 && a <= 0 ? "High" : "Medium", ans: a as Answer });
    });
    gaps.sort((x, y) => (x.priority === y.priority ? 0 : x.priority === "High" ? -1 : 1));
    const pct = score / max;
    const level =
      pct >= 0.8
        ? { t: "Strong foundation", d: "You have the core controls in place. The work now is evidence, edge cases and keeping pace with new features." }
        : pct >= 0.45
          ? { t: "Partially ready", d: "Some foundations exist, but there are gaps that would be hard to defend to a customer or the Data Protection Board." }
          : { t: "Early stage", d: "Most of the core controls are not yet in place. That is common, and very fixable before May 2027 if you start now." };
    return { pct, level, gaps };
  }, [answers]);

  const mailto = useMemo(() => {
    const body = [
      "Hello Planorah Security,",
      "",
      `I completed the readiness check. Result: ${result.level.t}.`,
      "",
      ...questions.map((q, i) => `${q.area}: ${q.q} — ${answers[i] === null ? "Skipped" : label(answers[i] as Answer)}`),
      "",
      "I would like to book a free consultation.",
    ].join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent("Readiness check results")}&body=${encodeURIComponent(body)}`;
  }, [answers, result.level.t]);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-surface/70 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-60" />

      {/* Progress */}
      <div className="flex items-center gap-4 px-6 pt-6 md:px-10 md:pt-8">
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                i < step ? "bg-accent/80" : i === step && !done ? "bg-white/25" : "bg-white/[0.07]"
              }`}
            />
          ))}
        </div>
        <span className="tabular text-[13px] text-ink-3" aria-live="polite">
          {done ? "Complete" : `${step + 1} of ${questions.length}`}
        </span>
      </div>

      <div className="min-h-[440px] px-6 pb-8 pt-10 md:min-h-[420px] md:px-10 md:pb-10">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[14px] text-accent-ink">{questions[step].area}</p>
              <p role="heading" aria-level={2} className="mt-3 max-w-[30ch] text-[clamp(1.35rem,2.6vw,2.1rem)] font-[540] leading-[1.15] tracking-[-0.03em] text-ink">
                {questions[step].q}
              </p>
              <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink-3">{questions[step].help}</p>

              <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="group" aria-label="Your answer">
                {options.map((o) => {
                  const on = answers[step] === o.v;
                  return (
                    <button
                      key={o.label}
                      type="button"
                      onClick={() => choose(o.v)}
                      aria-pressed={on}
                      className={`h-12 rounded-xl text-[15px] transition-[background-color,box-shadow,color,transform] duration-200 active:scale-[0.98] ${
                        on
                          ? "bg-accent/15 text-ink shadow-[inset_0_0_0_1px_rgb(123_147_255/0.7)]"
                          : "bg-surface-2 text-ink-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)] hover:bg-surface-3 hover:text-ink"
                      }`}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-between text-[14px]">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="text-ink-3 transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                >
                  ← Back
                </button>
                <button type="button" onClick={() => setStep((s) => s + 1)} className="text-ink-3 transition-colors hover:text-ink">
                  Skip
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[14px] text-ink-3">Your readiness</p>
              <h2 className="mt-2 text-[clamp(2rem,3.6vw,2.8rem)] font-[560] tracking-[-0.04em] text-ink">{result.level.t}</h2>
              <div className="mt-5 flex gap-1" aria-hidden="true">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.025 }}
                    className={`h-2 flex-1 rounded-[2px] ${i < Math.round(result.pct * 20) ? "bg-accent" : "bg-white/[0.07]"}`}
                  />
                ))}
              </div>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-2">{result.level.d}</p>

              {result.gaps.length > 0 && (
                <>
                  <h3 className="mt-10 text-[15px] font-[520] text-ink">Where to start</h3>
                  <ul className="mt-3">
                    {result.gaps.slice(0, 6).map((g) => (
                      <li key={g.fix} className="flex items-start gap-4 border-t border-line py-4">
                        <span
                          className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${g.priority === "High" ? "bg-risk" : "bg-warn"}`}
                          aria-hidden="true"
                        />
                        <span className="flex-1">
                          <span className="block text-[15px] leading-snug text-ink">{g.fix}</span>
                          <span className="mt-1 block text-[13px] text-ink-4">
                            {g.area} · {g.priority} priority{g.ans === -1 ? " · You were not sure" : ""}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  {result.gaps.length > 6 && (
                    <p className="text-[13px] text-ink-4">and {result.gaps.length - 6} more, which we can go through together.</p>
                  )}
                </>
              )}

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href={mailto} className={buttonClass("primary", "md")}>
                  Send results and book a call
                  <Arrow />
                </a>
                <Link href="/contact" className={buttonClass("secondary", "md")}>
                  Book without results
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers(questions.map(() => null));
                    setStep(0);
                  }}
                  className="ml-1 text-[14px] text-ink-3 transition-colors hover:text-ink"
                >
                  Start over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
