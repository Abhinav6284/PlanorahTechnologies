"use client";

import { motion } from "framer-motion";

// Positions are proportional to real time between Aug 2023 and May 2027 (45 months).
const milestones = [
  { at: 0, date: "Aug 2023", title: "Act passed", body: "The DPDP Act, 2023 receives assent." },
  { at: 60, date: "Nov 2025", title: "Rules notified", body: "DPDP Rules, 2025 published. The Data Protection Board is constituted." },
  { at: 86.7, date: "Nov 2026", title: "Consent managers", body: "Registration of consent managers begins." },
  { at: 100, date: "May 2027", title: "Full obligations", body: "Notice, consent, safeguards, breach, rights and retention apply." },
];
const TODAY = 87.8; // 30 Nov 2026

export function DpdpTimeline() {
  return (
    <div className="relative">
      {/* Desktop: proportional track */}
      <div className="relative hidden h-[230px] md:block">
        <div className="absolute inset-x-0 top-[44px] h-px bg-white/[0.08]" />
        <motion.div
          className="absolute left-0 top-[44px] h-px origin-left bg-[linear-gradient(90deg,rgb(123_147_255/0.15),rgb(123_147_255/0.9))]"
          style={{ width: `${TODAY}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        {milestones.map((m, i) => (
          <span
            key={m.date + "dot"}
            className={`absolute top-[39px] h-[11px] w-[11px] -translate-x-1/2 rounded-full ${
              i < 3 ? "bg-ink" : "bg-bg-2 shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.55)]"
            }`}
            style={{ left: `${m.at}%`, marginLeft: i === 0 ? 5.5 : i === 3 ? -5.5 : 0 }}
          />
        ))}

        <div className="absolute top-[3px] -translate-x-1/2 text-center" style={{ left: `${TODAY}%` }}>
          <span className="block rounded-full bg-accent/15 px-2 py-0.5 text-[11.5px] text-accent-ink shadow-[inset_0_0_0_1px_rgb(123_147_255/0.35)]">
            Today
          </span>
        </div>
        <span
          className="absolute top-[41px] h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(123_147_255/0.18),0_0_18px_rgb(123_147_255/0.9)]"
          style={{ left: `${TODAY}%` }}
        />

        {/* Labels: placed in a grid so they never collide */}
        <div className="absolute inset-x-0 top-[76px] grid grid-cols-4 gap-8">
          {milestones.map((m, i) => (
            <div key={m.date} className={i === 3 ? "text-right" : ""}>
              <p className="tabular text-[13px] text-ink-3">{m.date}</p>
              <p className="mt-1 text-[16px] font-[520] tracking-[-0.015em] text-ink">{m.title}</p>
              <p className="mt-1.5 max-w-[15rem] text-[14px] leading-snug text-ink-3 [.text-right>&]:ml-auto">{m.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Phone: vertical */}
      <ol className="relative space-y-8 border-l border-white/[0.1] pl-6 md:hidden">
        {milestones.map((m, i) => (
          <li key={m.date} className="relative">
            <span
              className={`absolute -left-[30.5px] top-1 h-[11px] w-[11px] rounded-full ${
                i < 3 ? "bg-ink" : "bg-bg-2 shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.5)]"
              }`}
            />
            <p className="tabular text-[13px] text-ink-3">
              {m.date}
              {i === 2 && <span className="ml-2 rounded-full bg-accent/15 px-2 py-0.5 text-[11.5px] text-accent-ink">We are here</span>}
            </p>
            <p className="mt-1 text-[16px] font-[520] text-ink">{m.title}</p>
            <p className="mt-1 text-[14px] leading-snug text-ink-3">{m.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
