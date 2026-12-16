'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import credits from '@/public/assets/img/credits.json';

type Credit = { file: string; title: string; creator: string | null; license: string; page: string };

/** A credit line for every photograph on the current page, as their licences ask. */
export default function Credits() {
  const path = usePathname();
  const [used, setUsed] = useState<Credit[]>([]);
  useEffect(() => {
    const names = new Set(
      Array.from(document.querySelectorAll('main img, main video')).map((el) =>
        ((el as HTMLImageElement).currentSrc || (el as HTMLImageElement).src || (el as HTMLVideoElement).poster || '')
          .split('/').pop()!.replace(/-\d+\.webp$/, '').replace(/\.(jpg|webp|webm)$/, '')),
    );
    const seen = new Set<string>();
    setUsed((credits as Credit[]).filter((c) => {
      const base = c.file.split('/').pop()!.replace(/\.(jpg|webp|webm)$/, '');
      if (!names.has(base) || seen.has(c.title)) return false;
      seen.add(c.title);
      return true;
    }));
  }, [path]);
  if (!used.length) return null;
  return (
    <div className="ft-credits">
      <p>
        Pictures on this page, via Wikimedia Commons:{' '}
        {used.map((c, i) => (
          <span key={c.page}>
            <a href={c.page} rel="noopener">{c.title}</a> by {c.creator || 'unknown'}, {c.license}{i < used.length - 1 ? '; ' : '.'}
          </span>
        ))}
      </p>
    </div>
  );
}
