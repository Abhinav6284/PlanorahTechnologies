"use client";

import { useEffect, useState } from "react";

// Eighteen months after the DPDP Rules were notified in November 2025.
const DEADLINE = Date.parse("2027-05-13T00:00:00+05:30");

function parts(now: number) {
  const ms = Math.max(0, DEADLINE - now);
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hms: [Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":"),
  };
}

/** Days until most DPDP obligations apply, counting down live. Without script it shows the count at build time. */
export function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const { days, hms } = parts(now);
  return (
    <p className="text-ink">
      <span className="t-heading tabular block" suppressHydrationWarning>
        {days} days
      </span>
      <span className="t-small tabular mt-1 block text-ink-2" suppressHydrationWarning aria-hidden="true">
        and {hms}
      </span>
      <span className="t-body mt-4 block text-ink-2">until May 2027, when most DPDP obligations apply.</span>
    </p>
  );
}
