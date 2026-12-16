'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Each page fades in over the town. Keyed on the path, so moving within a section counts as a new page. */
export default function Page({ children }: { children: ReactNode }) {
  return <div key={usePathname()} className="pg">{children}</div>;
}
