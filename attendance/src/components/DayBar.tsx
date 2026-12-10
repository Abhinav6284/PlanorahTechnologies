/**
 * One person's day on the office-hours axis (8 AM to 8 PM, India time):
 * the orange bar runs from check-in to checkout, or to now while they are still in.
 * A missed checkout on an earlier day shows the check-in and a dashed open end.
 */
export const DAY_START = 8 * 60;
export const DAY_END = 20 * 60;
export const DAY_TICKS = [8, 12, 16, 20];

const pct = (min: number) => ((Math.min(Math.max(min, DAY_START), DAY_END) - DAY_START) / (DAY_END - DAY_START)) * 100;

export function toMinutes(hhmm: string): number | null {
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm);
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

export function DayBar({
  inHHMM,
  outHHMM,
  nowMin,
  home = false,
}: {
  inHHMM: string;
  outHHMM: string;
  nowMin: number | null;
  /** Work from home: drawn in slate instead of the office orange. */
  home?: boolean;
}) {
  const fill = home ? "bg-ink" : "bg-accent";
  const start = toMinutes(inHHMM);
  const end = toMinutes(outHHMM);
  return (
    <div className="relative h-6" aria-hidden>
      {DAY_TICKS.slice(1, -1).map((h) => (
        <span key={h} className="absolute inset-y-0 w-px bg-rule" style={{ left: `${pct(h * 60)}%` }} />
      ))}
      <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-raised" />
      {start !== null && end !== null && (
        <span
          className={`absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full ${fill}`}
          style={{ left: `${pct(start)}%`, width: `${Math.max(pct(end) - pct(start), 1)}%` }}
        />
      )}
      {start !== null && end === null && nowMin !== null && (
        <>
          <span
            className={`absolute top-1/2 h-1.5 -translate-y-1/2 rounded-l-full ${fill}`}
            style={{ left: `${pct(start)}%`, width: `${Math.max(pct(nowMin) - pct(start), 1)}%` }}
          />
          <span className={`absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-sheet ${fill}`} style={{ left: `${pct(nowMin)}%` }} />
        </>
      )}
      {start !== null && end === null && nowMin === null && (
        <>
          <span className={`absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${fill}`} style={{ left: `${pct(start)}%` }} />
          <span className="absolute top-1/2 border-t border-dashed border-[#92400e]/60" style={{ left: `${pct(start)}%`, right: 0 }} />
        </>
      )}
    </div>
  );
}

export function DayAxis() {
  return (
    <div className="relative h-4 text-[12px] font-normal text-muted">
      {DAY_TICKS.map((h, i) => (
        <span
          key={h}
          className={`absolute top-0 whitespace-nowrap ${i === 0 ? "" : i === DAY_TICKS.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
          style={{ left: `${pct(h * 60)}%` }}
        >
          {h === 12 ? "12 PM" : h > 12 ? `${h - 12} PM` : `${h} AM`}
        </span>
      ))}
    </div>
  );
}

/** Legend for the bars: each swatch is the bar itself, scaled down. */
export function DayLegend() {
  return (
    <span className="flex items-center gap-3 text-[12px] text-muted">
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-3 rounded-full bg-accent" />
        Office
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-3 rounded-full bg-ink" />
        From home
      </span>
    </span>
  );
}
