'use client';
import { ViewTransition, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Pages change with a short fade (section 42): the new page comes in over the old one.
 * Keyed on the path, so /services/ to /services/x animates too (a root template.tsx would not remount there).
 * Browsers without view transitions just swap the page.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition key={usePathname()} enter="page-in" exit="page-out" default="none">
      <div className="pg">{children}</div>
    </ViewTransition>
  );
}
