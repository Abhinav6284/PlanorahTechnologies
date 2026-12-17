"use client";

import { useEffect, useState } from "react";

// Eighteen months after the DPDP Rules were notified in November 2025. The offset fixes the
// instant at midnight IST, so the count is the same whatever the visitor's timezone.
const DEADLINE = Date.parse("2027-05-13T00:00:00+05:30");

/** Days until most DPDP obligations apply, counting down live. Without script it shows the count at build time. */
export function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.max(0, Math.floor((DEADLINE - now) / 1000));
  const days = Math.floor(s / 86400);
  const clock = [Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return (
    <div className="lift on-light w-fit max-w-full">
      <p className="fold t-body px-6 pb-5 pt-5 text-ink-2">
        <span className="heading tabular block pr-10 text-[44px] text-ink" suppressHydrationWarning>
          {days} days
        </span>
        <span className="tabular block font-semibold text-accent-ink" suppressHydrationWarning aria-hidden="true">
          {clock}
        </span>{" "}
        until 13 May 2027, when most DPDP obligations apply.
      </p>
    </div>
  );
}
