"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "./ui/Motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LogoMark } from "./Logo";

const DESIGN_W = 1200;
const DESIGN_H = 724;

type View = "overview" | "inventory" | "remediation";

export function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [view, setView] = useState<View>("overview");
  const reduce = useReducedMotionSafe();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setScale(Math.min(1, Math.max(w / DESIGN_W, 0.52)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start end", "start 0.25"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, 0]);
  const scaleIn = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.94, 1]);
  const glow = useTransform(scrollYProgress, [0, 1], [0.55, 1]);

  return (
    <div className="relative" style={{ perspective: 1800 }}>
      {/* Light source behind the product */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glow }}
        className="pointer-events-none absolute -inset-x-[10%] -top-[22%] h-[70%]"
      >
        <div className="absolute left-1/2 top-[30%] h-[60%] w-[70%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(123_147_255/0.22),rgb(141_123_255/0.08)_55%,transparent)] blur-2xl" />
        <div className="absolute left-1/2 top-[52%] h-px w-[56%] -translate-x-1/2 edge-light opacity-70" />
      </motion.div>

      <motion.div
        ref={wrapRef}
        style={{ rotateX, scale: scaleIn, transformOrigin: "50% 0%" }}
        className="relative will-change-transform"
      >
        <div
          className="relative overflow-hidden rounded-[14px] md:rounded-[18px]"
          style={{ height: DESIGN_H * scale }}
        >
          <div
            data-ui
            role="img"
            aria-label="Planorah Security readiness workspace concept showing DPDP obligations, open gaps, a data inventory and remediation tasks"
            className="absolute left-0 top-0 origin-top-left"
            style={{ width: DESIGN_W, height: DESIGN_H, transform: `scale(${scale})` }}
          >
            <Window view={view} setView={setView} />
          </div>
        </div>
        {/* Fade the bottom of the product into the page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(to_bottom,transparent,var(--color-bg)_92%)]"
        />
        <ViewSwitch view={view} setView={setView} />
      </motion.div>
    </div>
  );
}

/* --------------------------------------------------------------------------------
   The window
   -------------------------------------------------------------------------------- */

function Window({ view, setView }: { view: View; setView: (v: View) => void }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[18px] bg-[#0b0d11] text-[13px] text-ink-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_40px_120px_-40px_rgb(0_0_0/0.9)]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light" />
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar view={view} setView={setView} />
        <main className="relative min-w-0 flex-1 bg-[#0d0f14]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {view === "overview" && <Overview />}
              {view === "inventory" && <Inventory />}
              {view === "remediation" && <Remediation />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/[0.06] px-4">
      <div className="flex items-center gap-2 text-[12.5px]">
        <span className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-white/[0.06] text-ink">
          <LogoMark className="h-3 w-3" />
        </span>
        <span className="text-ink">Sample SaaS</span>
        <span className="text-ink-4">/</span>
        <span className="text-ink-3">DPDP readiness</span>
      </div>
      <div className="flex h-7 w-[300px] items-center justify-between rounded-md bg-white/[0.035] px-2.5 text-[12px] text-ink-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]">
        <span>Search systems, gaps, tasks</span>
        <span className="font-mono text-[10.5px]">⌘K</span>
      </div>
      <div className="flex items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 text-ink-3">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Assessment in progress
        </span>
        <div className="flex -space-x-1.5">
          {["AK", "RS", "PS"].map((i, n) => (
            <span
              key={i}
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[9.5px] font-medium text-ink ring-2 ring-[#0b0d11] ${
                n === 2 ? "bg-[#2a3150]" : "bg-surface-3"
              }`}
            >
              {i}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function NavIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" className="h-[15px] w-[15px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const icons = {
  overview: "M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z",
  inventory: "M2.5 4c0-1 2.5-1.8 5.5-1.8S13.5 3 13.5 4s-2.5 1.8-5.5 1.8S2.5 5 2.5 4zm0 0v8c0 1 2.5 1.8 5.5 1.8s5.5-.8 5.5-1.8V4M2.5 8c0 1 2.5 1.8 5.5 1.8S13.5 9 13.5 8",
  gaps: "M8 2.2l6 10.6H2zM8 6.5v3M8 11.3v.2",
  safeguards: "M8 1.8l5 2v4c0 3-2.2 5.2-5 6.4-2.8-1.2-5-3.4-5-6.4v-4z",
  rights: "M8 7.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM3 13.8c.5-2.6 2.6-4.1 5-4.1s4.5 1.5 5 4.1",
  remediation: "M3 4.5l1.5 1.5L7 3.5M3 10.5l1.5 1.5L7 9.5M9.5 5h4M9.5 11h4",
};

function Sidebar({ view, setView }: { view: View; setView: (v: View) => void }) {
  const items: { id: string; label: string; icon: keyof typeof icons; view?: View; count?: string }[] = [
    { id: "overview", label: "Overview", icon: "overview", view: "overview" },
    { id: "inventory", label: "Data inventory", icon: "inventory", view: "inventory" },
    { id: "gaps", label: "Gaps", icon: "gaps", count: "7" },
    { id: "safeguards", label: "Safeguards", icon: "safeguards" },
    { id: "rights", label: "Rights requests", icon: "rights" },
    { id: "remediation", label: "Remediation", icon: "remediation", view: "remediation" },
  ];
  return (
    <aside className="flex w-[216px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0b0d11] px-2.5 py-3">
      <p className="px-2 pb-1.5 text-[11.5px] text-ink-4">Workspace</p>
      <ul className="space-y-px">
        {items.map((it) => {
          const active = it.view === view;
          const clickable = Boolean(it.view);
          return (
            <li key={it.id}>
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                disabled={!clickable}
                onClick={() => it.view && setView(it.view)}
                className={`flex h-[30px] w-full items-center gap-2.5 rounded-md px-2 text-left text-[13px] transition-colors duration-150 ${
                  active
                    ? "bg-white/[0.06] text-ink"
                    : clickable
                      ? "cursor-pointer text-ink-3 hover:bg-white/[0.035] hover:text-ink-2"
                      : "cursor-default text-ink-3"
                }`}
              >
                <span className={active ? "text-ink" : "text-ink-4"}>
                  <NavIcon d={icons[it.icon]} />
                </span>
                <span className="flex-1">{it.label}</span>
                {it.count && <span className="tabular text-[11.5px] text-ink-4">{it.count}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 px-2 pb-1.5 text-[11.5px] text-ink-4">Frameworks</p>
      <ul className="space-y-px">
        <li className="flex h-[30px] items-center gap-2.5 px-2 text-ink-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          DPDP Act, 2023
        </li>
        <li className="flex h-[30px] items-center gap-2.5 px-2 text-ink-3">
          <span className="h-1.5 w-1.5 rounded-full bg-ink-4" />
          ISO/IEC 27001
          <span className="ml-auto text-[11px] text-ink-4">Planned</span>
        </li>
        <li className="flex h-[30px] items-center gap-2.5 px-2 text-ink-3">
          <span className="h-1.5 w-1.5 rounded-full bg-ink-4" />
          Customer DPAs
        </li>
      </ul>

      <div className="mt-auto rounded-lg bg-white/[0.03] p-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-ink-2">Assessment</span>
          <span className="text-ink-4">Week 3 of 4</span>
        </div>
        <div className="mt-2.5 flex gap-1">
          {[1, 1, 1, 0].map((f, i) => (
            <span key={i} className={`h-1 flex-1 rounded-full ${f ? "bg-accent/80" : "bg-white/[0.08]"}`} />
          ))}
        </div>
        <p className="mt-2.5 text-[11.5px] leading-snug text-ink-4">Remediation plan due Friday</p>
      </div>
    </aside>
  );
}

/* --------------------------------------------------------------------------------
   Shared bits
   -------------------------------------------------------------------------------- */

type Status = "ready" | "progress" | "gap" | "review";
const statusMap: Record<Status, { label: string; dot: string; text: string }> = {
  ready: { label: "Ready", dot: "bg-ok", text: "text-ok" },
  progress: { label: "In progress", dot: "bg-accent", text: "text-accent-ink" },
  review: { label: "In review", dot: "bg-warn", text: "text-warn" },
  gap: { label: "Gap", dot: "bg-risk", text: "text-risk" },
};

function StatusPill({ s }: { s: Status }) {
  const m = statusMap[s];
  return (
    <span className="inline-flex h-[22px] items-center gap-1.5 rounded-full bg-white/[0.04] px-2 text-[11.5px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]">
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} />
      <span className="text-ink-2">{m.label}</span>
    </span>
  );
}

function Segments({ filled, s }: { filled: number; s: Status }) {
  return (
    <span className="flex gap-[3px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-[5px] w-[14px] rounded-[2px] ${i < filled ? statusMap[s].dot + " opacity-80" : "bg-white/[0.07]"}`}
        />
      ))}
    </span>
  );
}

function Header({ title, sub, actions }: { title: string; sub: string; actions?: ReactNode }) {
  return (
    <div className="flex items-end justify-between border-b border-white/[0.06] px-6 pb-4 pt-5">
      <div>
        <h3 className="text-[17px] font-[560] tracking-[-0.02em] text-ink">{title}</h3>
        <p className="mt-1 text-[12.5px] text-ink-4">{sub}</p>
      </div>
      <div className="flex gap-2">{actions}</div>
    </div>
  );
}

function Chip({ children, strong }: { children: ReactNode; strong?: boolean }) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-md px-2.5 text-[12px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)] ${
        strong ? "bg-ink text-bg shadow-none" : "bg-white/[0.03] text-ink-2"
      }`}
    >
      {children}
    </span>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-5 items-center rounded-[5px] bg-white/[0.045] px-1.5 text-[11px] text-ink-3">{children}</span>
  );
}

/* --------------------------------------------------------------------------------
   Views
   -------------------------------------------------------------------------------- */

const obligations: { name: string; ref: string; s: Status; f: number }[] = [
  { name: "Notice to data principals", ref: "Sec. 5", s: "progress", f: 3 },
  { name: "Consent and withdrawal", ref: "Sec. 6", s: "gap", f: 1 },
  { name: "Purpose and retention limits", ref: "Sec. 8(7)", s: "progress", f: 2 },
  { name: "Reasonable security safeguards", ref: "Sec. 8(5)", s: "review", f: 4 },
  { name: "Breach notification", ref: "Sec. 8(6)", s: "gap", f: 1 },
  { name: "Rights of data principals", ref: "Sec. 11–14", s: "progress", f: 3 },
  { name: "Processors and vendors", ref: "Sec. 8(2)", s: "ready", f: 5 },
  { name: "Children’s personal data", ref: "Sec. 9", s: "review", f: 4 },
];

const gaps: { sev: "High" | "Medium" | "Low"; title: string; where: string[]; owner: string }[] = [
  { sev: "High", title: "Analytics SDK loads before consent is captured", where: ["web-app", "Segment"], owner: "AK" },
  { sev: "High", title: "No breach notification runbook or owner", where: ["Incident response"], owner: "PS" },
  { sev: "Medium", title: "users.phone kept indefinitely after account closure", where: ["Postgres"], owner: "RS" },
  { sev: "Medium", title: "Erasure requests do not reach the support tool", where: ["Intercom"], owner: "RS" },
  { sev: "Low", title: "Privacy notice offered in English only", where: ["Marketing site"], owner: "PS" },
];

const sevDot = { High: "bg-risk", Medium: "bg-warn", Low: "bg-ink-4" };

function Overview() {
  return (
    <div className="flex h-full flex-col">
      <Header
        title="Readiness overview"
        sub="DPDP Act, 2023 and DPDP Rules, 2025 · Reviewed by Planorah Security"
        actions={
          <>
            <Chip>Share</Chip>
            <Chip strong>Export founder brief</Chip>
          </>
        }
      />
      <div className="grid min-h-0 flex-1 grid-cols-[1.25fr_1fr]">
        <section className="border-r border-white/[0.06] px-6 py-4">
          <div className="flex items-center justify-between pb-2 text-[11.5px] text-ink-4">
            <span>Obligation</span>
            <span className="mr-[2px] flex gap-[86px]">
              <span>Status</span>
              <span>Coverage</span>
            </span>
          </div>
          <ul>
            {obligations.map((o) => (
              <li key={o.name} className="flex h-[46px] items-center justify-between border-t border-white/[0.045]">
                <span className="flex items-baseline gap-2.5">
                  <span className="text-[13px] text-ink">{o.name}</span>
                  <span className="text-[11.5px] text-ink-4">{o.ref}</span>
                </span>
                <span className="flex items-center gap-6">
                  <span className="w-[96px]">
                    <StatusPill s={o.s} />
                  </span>
                  <Segments filled={o.f} s={o.s} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex min-h-0 flex-col px-6 py-4">
          <div className="flex items-center justify-between pb-2">
            <span className="text-[13px] text-ink">Open gaps</span>
            <span className="text-[11.5px] text-ink-4">Sorted by risk</span>
          </div>
          <ul className="space-y-2">
            {gaps.map((g) => (
              <li
                key={g.title}
                className="rounded-lg bg-white/[0.025] px-3.5 py-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.045)] transition-colors hover:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex items-start gap-2.5">
                    <span className={`mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full ${sevDot[g.sev]}`} />
                    <span className="text-[13px] leading-snug text-ink">{g.title}</span>
                  </span>
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-3 text-[9px] text-ink-2">
                    {g.owner}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 pl-4">
                  <span className="text-[11.5px] text-ink-4">{g.sev}</span>
                  <span className="text-ink-4">·</span>
                  {g.where.map((w) => (
                    <Tag key={w}>{w}</Tag>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

const inventory: { system: string; kind: string; cats: string[]; purpose: string; retention: string; region: string; s: Status }[] = [
  { system: "Postgres", kind: "Primary database", cats: ["Contact", "Identity"], purpose: "Account and service delivery", retention: "Undefined", region: "ap-south-1", s: "gap" },
  { system: "S3 backups", kind: "Object storage", cats: ["Contact", "Identity"], purpose: "Disaster recovery", retention: "35 days", region: "ap-south-1", s: "ready" },
  { system: "Segment", kind: "Analytics pipeline", cats: ["Usage", "Device"], purpose: "Product analytics", retention: "Vendor default", region: "us-west-2", s: "gap" },
  { system: "Intercom", kind: "Support", cats: ["Contact", "Messages"], purpose: "Customer support", retention: "24 months", region: "us-east-1", s: "progress" },
  { system: "Stripe", kind: "Payments", cats: ["Financial"], purpose: "Billing", retention: "Statutory", region: "Processor", s: "ready" },
  { system: "BigQuery", kind: "Warehouse", cats: ["Usage", "Contact"], purpose: "Reporting", retention: "Undefined", region: "asia-south1", s: "review" },
  { system: "App logs", kind: "Observability", cats: ["IP address", "Email"], purpose: "Debugging", retention: "90 days", region: "ap-south-1", s: "progress" },
];

function Inventory() {
  return (
    <div className="flex h-full flex-col">
      <Header
        title="Data inventory"
        sub="Where personal data lives, why it is held and for how long"
        actions={
          <>
            <Chip>Filter</Chip>
            <Chip strong>Add system</Chip>
          </>
        }
      />
      <div className="px-6 pt-3">
        <div className="grid grid-cols-[1.15fr_1.2fr_1.4fr_0.9fr_0.9fr_0.9fr] gap-4 pb-2 text-[11.5px] text-ink-4">
          <span>System</span>
          <span>Categories</span>
          <span>Purpose</span>
          <span>Retention</span>
          <span>Region</span>
          <span>Status</span>
        </div>
        <ul>
          {inventory.map((r) => (
            <li
              key={r.system}
              className="grid h-[52px] grid-cols-[1.15fr_1.2fr_1.4fr_0.9fr_0.9fr_0.9fr] items-center gap-4 border-t border-white/[0.045]"
            >
              <span>
                <span className="block text-[13px] text-ink">{r.system}</span>
                <span className="block text-[11.5px] text-ink-4">{r.kind}</span>
              </span>
              <span className="flex flex-wrap gap-1">
                {r.cats.map((c) => (
                  <Tag key={c}>{c}</Tag>
                ))}
              </span>
              <span className="text-ink-2">{r.purpose}</span>
              <span className={r.retention === "Undefined" ? "text-risk" : "text-ink-2"}>{r.retention}</span>
              <span className="font-mono text-[11.5px] text-ink-3">{r.region}</span>
              <span>
                <StatusPill s={r.s} />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 rounded-lg bg-white/[0.025] px-3.5 py-3 text-[12.5px] text-ink-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.045)]">
          <span className="h-1.5 w-1.5 rounded-full bg-warn" />
          Two systems hold personal data with no retention rule. Erasure cannot be guaranteed until they have one.
        </p>
      </div>
    </div>
  );
}

const columns: { title: string; tasks: { t: string; tag: string; who: string; due?: string }[] }[] = [
  {
    title: "To do",
    tasks: [
      { t: "Draft breach notification runbook", tag: "Sec. 8(6)", who: "PS", due: "Dec 12" },
      { t: "Offer privacy notice in Hindi and Punjabi", tag: "Notice", who: "PS" },
      { t: "Set retention rule for BigQuery exports", tag: "Retention", who: "RS" },
    ],
  },
  {
    title: "In progress",
    tasks: [
      { t: "Gate analytics SDK behind consent state", tag: "Consent", who: "AK", due: "Dec 05" },
      { t: "Propagate erasure to Intercom via API", tag: "Rights", who: "RS" },
    ],
  },
  {
    title: "Done",
    tasks: [
      { t: "Map personal data across 7 systems", tag: "Inventory", who: "PS" },
      { t: "Review processor contracts for Stripe and AWS", tag: "Sec. 8(2)", who: "PS" },
      { t: "Enforce MFA on production access", tag: "Safeguards", who: "AK" },
    ],
  },
];

function Remediation() {
  return (
    <div className="flex h-full flex-col">
      <Header
        title="Remediation"
        sub="Every gap becomes an owned, reviewable task"
        actions={
          <>
            <Chip>Sync to issue tracker</Chip>
            <Chip strong>New task</Chip>
          </>
        }
      />
      <div className="grid flex-1 grid-cols-3 gap-4 px-6 py-4">
        {columns.map((c) => (
          <div key={c.title} className="flex flex-col">
            <div className="flex items-center gap-2 pb-3 text-[12.5px]">
              <span className="text-ink">{c.title}</span>
              <span className="tabular text-ink-4">{c.tasks.length}</span>
            </div>
            <ul className="space-y-2">
              {c.tasks.map((t) => (
                <li
                  key={t.t}
                  className="rounded-lg bg-white/[0.03] p-3.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)] transition-colors hover:bg-white/[0.045]"
                >
                  <p className={`text-[13px] leading-snug ${c.title === "Done" ? "text-ink-3 line-through decoration-white/20" : "text-ink"}`}>
                    {t.t}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Tag>{t.tag}</Tag>
                      {t.due && <span className="text-[11px] text-ink-4">Due {t.due}</span>}
                    </span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface-3 text-[9px] text-ink-2">{t.who}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ViewSwitch({ view, setView }: { view: View; setView: (v: View) => void }) {
  const opts: { id: View; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "inventory", label: "Data inventory" },
    { id: "remediation", label: "Remediation" },
  ];
  return (
    <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center md:bottom-8">
      <div
        role="tablist"
        aria-label="Preview the readiness workspace"
        className="flex gap-0.5 rounded-full bg-surface/90 p-1 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_12px_40px_-12px_rgb(0_0_0/0.8)] backdrop-blur"
      >
        {opts.map((o) => {
          const active = o.id === view;
          return (
            <button
              key={o.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setView(o.id)}
              className={`relative h-8 rounded-full px-3.5 text-[12.5px] transition-colors duration-200 ${
                active ? "text-ink" : "text-ink-3 hover:text-ink-2"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="view-pill"
                  className="absolute inset-0 rounded-full bg-white/[0.08]"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative">{o.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
