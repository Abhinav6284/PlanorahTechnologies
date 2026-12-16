'use client';
import { useEffect, useState } from 'react';
import { sunNow } from '@/lib/sun';

/** Footer line that explains the light: worked out in the browser, since the site is static. */
export default function SunNote() {
  const [phase, setPhase] = useState('');
  useEffect(() => {
    const set = () => setPhase(sunNow().phase);
    set();
    const t = setInterval(set, 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="ft-sun">
      <i aria-hidden="true" />
      The light on this site follows the sun over Ludhiana.{phase && ` It is ${phase} there now.`}
    </p>
  );
}
