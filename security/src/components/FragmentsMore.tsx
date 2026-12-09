/* More interface fragments of the Planorah Security workspace, used on solution pages. */
import type { ReactNode } from "react";
import { DataMapFragment, RightsFlowFragment, SampleTag } from "./Fragments";
import type { Fragment } from "@/lib/content/solutions";

function Frame({ title, badge, children, caption }: { title: string; badge?: ReactNode; children: ReactNode; caption: string }) {
  return (
    <figure data-ui className="relative overflow-hidden rounded-2xl bg-[#24273A] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-60" />
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5 text-[12.5px]">
        <span className="text-ink">{title}</span>
        {badge}
      </div>
      {children}
      <figcaption className="border-t border-white/[0.06] px-5 py-3.5 text-[12.5px] text-ink-3">
        {caption}
        <SampleTag />
      </figcaption>
    </figure>
  );
}

const dot = { ok: "bg-ok", progress: "bg-accent", review: "bg-warn", gap: "bg-risk" } as const;
type Tone = keyof typeof dot;
const label: Record<Tone, string> = { ok: "Ready", progress: "In progress", review: "In review", gap: "Gap" };

function Status({ s }: { s: Tone }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-ink-2">
      <span className={`h-1.5 w-1.5 rounded-full ${dot[s]}`} />
      {label[s]}
    </span>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11.5px] text-accent-ink">{children}</span>;
}

export function ReadinessFragment() {
  const rows: [string, string, Tone, string][] = [
    ["Notice to data principals", "Sec. 5", "progress", "Notice is one combined policy; purposes not itemised"],
    ["Consent and withdrawal", "Sec. 6", "gap", "Analytics loads before consent is captured"],
    ["Security safeguards", "Sec. 8(5)", "review", "MFA enforced; access logging partial"],
    ["Breach notification", "Sec. 8(6)", "gap", "No playbook or named owner"],
    ["Rights of data principals", "Sec. 11–14", "progress", "Erasure does not reach support tool"],
    ["Processors and transfers", "Sec. 8(2)", "ok", "All processor contracts reviewed"],
  ];
  return (
    <Frame title="Assessment · obligation coverage" badge={<Pill>Week 3 of 4</Pill>} caption="Each obligation is rated with the evidence behind it, so the remediation plan starts from facts.">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[13px]">
          <thead>
            <tr className="text-[11.5px] text-ink-4">
              <th className="px-5 pb-2 pt-4 font-normal">Obligation</th>
              <th className="pb-2 pt-4 font-normal">Status</th>
              <th className="px-5 pb-2 pt-4 font-normal">Evidence</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([n, ref, s, e]) => (
              <tr key={n} className="border-t border-white/[0.045]">
                <td className="px-5 py-3">
                  <span className="text-ink">{n}</span> <span className="ml-1.5 text-[11.5px] text-ink-3">{ref}</span>
                </td>
                <td className="py-3">
                  <Status s={s} />
                </td>
                <td className="px-5 py-3 text-ink-3">{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

export function ConsentFragment() {
  const purposes: [string, string, boolean][] = [
    ["Account and service delivery", "Necessary for the service", true],
    ["Product analytics", "Usage events, device type", true],
    ["Marketing emails", "Email address, name", false],
    ["Personalised recommendations", "Viewing and purchase history", true],
  ];
  return (
    <Frame title="Consent record · user 48213" badge={<Pill>Notice v3.2</Pill>} caption="Consent stored per purpose, with the notice version shown and a withdrawal path that reaches every processor.">
      <ul className="px-5 py-2">
        {purposes.map(([p, d, on]) => (
          <li key={p} className="flex items-center justify-between gap-6 border-t border-white/[0.045] py-3.5 first:border-t-0">
            <span>
              <span className="block text-[13.5px] text-ink">{p}</span>
              <span className="block text-[12px] text-ink-3">{d}</span>
            </span>
            <span className={`relative h-5 w-9 shrink-0 rounded-full ${on ? "bg-accent/80" : "bg-white/[0.1]"}`} aria-label={on ? "Granted" : "Not granted"}>
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-ink transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-white/[0.06] px-5 py-3 text-[12px] text-ink-3">
        <span>Captured 12 Nov 2026, 10:42 IST</span>
        <span>Method: sign-up screen</span>
        <span>Language: Hindi</span>
      </div>
    </Frame>
  );
}

export function SafeguardsFragment() {
  const rows: [string, string, Tone][] = [
    ["MFA on production and admin tools", "Enforced for 14 of 14 accounts", "ok"],
    ["Database access", "3 shared credentials to retire", "gap"],
    ["Encryption at rest", "Enabled on all stores", "ok"],
    ["Masking in admin panel", "Phone and email masked; ID numbers visible", "review"],
    ["Access logging for personal data", "Enabled for API; missing for warehouse", "progress"],
    ["Backup restore test", "Last tested 41 days ago", "ok"],
  ];
  return (
    <Frame title="Safeguards baseline" badge={<Pill>Review in progress</Pill>} caption="A practical baseline across access, protection and detection, with evidence for every line.">
      <ul className="px-5 py-2">
        {rows.map(([c, e, s]) => (
          <li key={c} className="grid grid-cols-[1fr_auto] items-center gap-6 border-t border-white/[0.045] py-3 first:border-t-0 sm:grid-cols-[1.1fr_1.3fr_auto]">
            <span className="text-[13.5px] text-ink">{c}</span>
            <span className="hidden text-[12.5px] text-ink-3 sm:block">{e}</span>
            <Status s={s} />
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function TasksFragment() {
  const items: [string, string, string, Tone][] = [
    ["Review new SDK: in-app chat", "Vendor review", "Due Dec 04", "progress"],
    ["Security questionnaire: enterprise prospect", "Customer", "Due Dec 06", "progress"],
    ["Update notice for referral feature", "Notice", "Due Dec 10", "review"],
    ["Quarterly readiness check-in", "Programme", "Jan 15", "progress"],
    ["Processor contract: email provider renewal", "Sec. 8(2)", "Done", "ok"],
  ];
  return (
    <Frame title="This month · ongoing support" badge={<Pill>December</Pill>} caption="Launch reviews, vendor checks and customer questionnaires, handled in the same queue as your roadmap.">
      <ul className="px-5 py-2">
        {items.map(([t, tag, due, s]) => (
          <li key={t} className="flex items-center justify-between gap-6 border-t border-white/[0.045] py-3.5 first:border-t-0">
            <span className="flex items-center gap-3">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dot[s]}`} />
              <span className={`text-[13.5px] ${s === "ok" ? "text-ink-3 line-through decoration-white/20" : "text-ink"}`}>{t}</span>
            </span>
            <span className="flex shrink-0 items-center gap-3 text-[12px] text-ink-3">
              <span className="hidden rounded-[5px] bg-white/[0.045] px-1.5 py-0.5 sm:inline">{tag}</span>
              {due}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function SolutionFragment({ kind }: { kind: Fragment }) {
  switch (kind) {
    case "overview":
      return <ReadinessFragment />;
    case "datamap":
      return <DataMapFragment />;
    case "implementation":
      return <ConsentFragment />;
    case "rights":
      return <RightsFlowFragment />;
    case "safeguards":
      return <SafeguardsFragment />;
    case "tasks":
      return <TasksFragment />;
  }
}
