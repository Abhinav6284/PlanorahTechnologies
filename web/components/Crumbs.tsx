import Link from 'next/link';
import { Fragment } from 'react';
import JsonLd from './JsonLd';
import { url } from '@/lib/seo';

type Crumb = { label: string; href: string };

/** The breadcrumb at the top of an inner page, and the same trail for search engines. */
export default function Crumbs({ items, current, path }: { items: Crumb[]; current: string; path: string }) {
  const trail = [...items.map((c) => ({ name: c.label, item: url(c.href) })), { name: current, item: url(path) }];
  return (
    <>
      <JsonLd graph={[{
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, ...t })),
      }]} />
      <nav className="crumb" aria-label="Breadcrumb" data-in="">
        {items.map((c) => (
          <Fragment key={c.href}>
            <Link href={c.href}>{c.label}</Link>
            <span aria-hidden="true">/</span>
          </Fragment>
        ))}
        <span aria-current="page">{current}</span>
      </nav>
    </>
  );
}
