'use client';

import { useEffect, useState } from 'react';

const time = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true });
const day = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', hour12: false });

/** The time in Ludhiana, and whether the studio is open right now. */
export default function LudhianaNow() {
  const [now, setNow] = useState<{ t: string; open: boolean } | null>(null);
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      let wd = '', h = 0;
      for (const p of day.formatToParts(d)) { if (p.type === 'weekday') wd = p.value; if (p.type === 'hour') h = +p.value; }
      setNow({ t: time.format(d), open: wd !== 'Sat' && wd !== 'Sun' && h >= 10 && h < 19 });
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <p>{now ? now.t : 'IST'}</p>
      <p className="small soft">
        {now ? (now.open ? 'In the studio now — replies within the hour' : 'Out of hours — we reply from 10am IST') : 'Mon–Fri, 10am–7pm IST'}
      </p>
    </>
  );
}
