/* Product interface fragments: drawn as real pieces of the Planorah Security workspace. */

type Node = { id: string; x: number; y: number; label: string; sub: string; risk?: boolean };

const W = 1010;
const H = 412;
const NW = 176;
const NH = 54;

const nodes: Node[] = [
  { id: "signup", x: 10, y: 40, label: "Sign-up form", sub: "Name, email, phone" },
  { id: "mobile", x: 10, y: 136, label: "Mobile app", sub: "Device ID, location" },
  { id: "support", x: 10, y: 232, label: "Support widget", sub: "Messages, email" },
  { id: "checkout", x: 10, y: 328, label: "Checkout", sub: "Billing details" },
  { id: "api", x: 417, y: 112, label: "API", sub: "Processing layer" },
  { id: "pg", x: 417, y: 246, label: "Postgres", sub: "Primary store" },
  { id: "segment", x: 824, y: 8, label: "Segment", sub: "Usage, device", risk: true },
  { id: "bq", x: 824, y: 92, label: "BigQuery", sub: "Exports", risk: true },
  { id: "intercom", x: 824, y: 176, label: "Intercom", sub: "Support history" },
  { id: "s3", x: 824, y: 260, label: "S3 backups", sub: "35-day expiry" },
  { id: "stripe", x: 824, y: 344, label: "Stripe", sub: "Processor" },
];

const edges: [string, string, boolean?][] = [
  ["signup", "api"],
  ["mobile", "api"],
  ["support", "intercom"],
  ["checkout", "stripe"],
  ["api", "pg"],
  ["api", "segment", true],
  ["pg", "bq", true],
  ["pg", "s3"],
];

function find(id: string) {
  return nodes.find((n) => n.id === id)!;
}

function path(a: Node, b: Node) {
  // vertical link inside the middle column
  if (Math.abs(a.x - b.x) < 2) {
    const x = a.x + NW / 2;
    return `M${x},${a.y + NH} L${x},${b.y}`;
  }
  const x1 = a.x + NW;
  const y1 = a.y + NH / 2;
  const x2 = b.x;
  const y2 = b.y + NH / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
}

/** The visible label every mock-up carries: none of these screens show a real client. */
export function SampleTag({ className = "mt-1 block text-ink-4" }: { className?: string }) {
  return <span className={className}>Illustration · sample data</span>;
}

export function DataMapFragment() {
  return (
    <figure data-ui className="relative overflow-hidden rounded-2xl bg-[#24273A] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-60" />
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5 text-[12.5px]">
        <span className="text-ink">Personal data map</span>
        <span className="flex items-center gap-4 text-ink-4">
          <span className="flex items-center gap-1.5">
            <span className="h-px w-4 bg-ink-3" /> Flow
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-px w-4 bg-risk" /> No retention rule
          </span>
        </span>
      </div>
      <div className="overflow-x-auto px-5 py-6 [scrollbar-width:none]">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full min-w-[720px]" role="img" aria-label="Diagram of personal data flowing from sign-up, mobile, support and checkout into the API, Postgres and five downstream systems; Segment and BigQuery have no retention rule.">
          <defs>
            <style>{`
              .flow { stroke-dasharray: 3 7; animation: flow 1.6s linear infinite; }
              @keyframes flow { to { stroke-dashoffset: -20; } }
              @media (prefers-reduced-motion: reduce) { .flow { animation: none; } }
            `}</style>
          </defs>
          {edges.map(([a, b, risk]) => {
            const d = path(find(a), find(b));
            return (
              <g key={a + b}>
                <path d={d} fill="none" stroke="rgb(255 255 255 / 0.10)" strokeWidth="1.2" />
                <path d={d} fill="none" className="flow" stroke={risk ? "#E0504A" : "rgb(242 154 116 / 0.65)"} strokeWidth="1.2" />
              </g>
            );
          })}
          {nodes.map((n) => (
            <g key={n.id} transform={`translate(${n.x},${n.y})`}>
              <rect width={NW} height={NH} rx="10" fill="#2F3346" stroke={n.risk ? "rgb(224 80 74 / 0.45)" : "rgb(255 255 255 / 0.08)"} />
              <circle cx="16" cy={NH / 2} r="3" fill={n.risk ? "#E0504A" : n.id === "api" || n.id === "pg" ? "#EF8354" : "#6E7488"} />
              <text x="30" y="23" fill="#FFFFFF" fontSize="13" fontFamily="inherit">
                {n.label}
              </text>
              <text x="30" y="40" fill="#A9ADB8" fontSize="11.5" fontFamily="inherit">
                {n.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="border-t border-white/[0.06] px-5 py-3.5 text-[12.5px] text-ink-3">
        An illustrative data map, using sample data.
        <SampleTag />
      </figcaption>
    </figure>
  );
}

const steps = [
  { t: "Request received", d: "Erasure · via privacy centre", s: "done" },
  { t: "Identity verified", d: "Email link confirmed", s: "done" },
  { t: "Routed to 6 systems", d: "Owner: Platform team", s: "done" },
  { t: "Principal notified", d: "Template E-2 · pending", s: "next" },
] as const;

const systems = [
  { name: "Postgres", result: "Deleted", tone: "ok" },
  { name: "Intercom", result: "Deleted via API", tone: "ok" },
  { name: "Segment", result: "Deletion request queued", tone: "progress" },
  { name: "BigQuery", result: "Rows purged", tone: "ok" },
  { name: "S3 backups", result: "Expires with 35-day cycle", tone: "progress" },
  { name: "Stripe", result: "Retained: legal obligation", tone: "muted" },
] as const;

const tone = {
  ok: "bg-ok",
  progress: "bg-accent",
  muted: "bg-ink-4",
};

export function RightsFlowFragment() {
  return (
    <figure data-ui className="relative overflow-hidden rounded-2xl bg-[#24273A] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-60" />
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5 text-[12.5px]">
        <span className="text-ink">Erasure request · REQ-0418</span>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11.5px] text-accent-ink">In progress</span>
      </div>
      <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
        <ol className="border-b border-white/[0.06] p-5 md:border-b-0 md:border-r">
          {steps.map((s, i) => (
            <li key={s.t} className="relative flex gap-3.5 pb-6 last:pb-0">
              {i < steps.length - 1 && <span className="absolute left-[6px] top-4 h-full w-px bg-white/[0.08]" />}
              <span
                className={`relative mt-1 h-[13px] w-[13px] shrink-0 rounded-full ${
                  s.s === "done" ? "bg-ok/90" : "bg-[#24273A] shadow-[inset_0_0_0_1.5px_rgb(239_131_84)]"
                }`}
              />
              <span>
                <span className="block text-[13.5px] text-ink">{s.t}</span>
                <span className="block text-[12px] text-ink-4">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="p-5">
          <p className="pb-2 text-[11.5px] text-ink-4">Propagation</p>
          <ul>
            {systems.map((s) => (
              <li key={s.name} className="flex h-11 items-center justify-between border-t border-white/[0.045] text-[13px]">
                <span className="text-ink">{s.name}</span>
                <span className="flex items-center gap-2 text-ink-3">
                  <span className={`h-1.5 w-1.5 rounded-full ${tone[s.tone]}`} />
                  {s.result}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="border-t border-white/[0.06] px-5 py-3.5 text-[12.5px] text-ink-3">
        An illustrative erasure request, using sample data.
        <SampleTag />
      </figcaption>
    </figure>
  );
}
