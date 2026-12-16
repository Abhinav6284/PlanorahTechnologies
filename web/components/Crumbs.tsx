import Link from 'next/link';
import JsonLd from './JsonLd';
import { SITE } from '@/lib/site';

type Crumb = { label: string; href: string };

/** Visible breadcrumb trail plus its BreadcrumbList structured data. */
export default function Crumbs({ items, current, path }: { items: Crumb[]; current: string; path: string }) {
  const all = [...items, { label: current, href: path }];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <JsonLd graph={[{
        '@type': 'BreadcrumbList',
        itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: SITE + c.href })),
      }]} />
      <ol>
        {items.map((c) => <li key={c.href}><Link href={c.href}>{c.label}</Link></li>)}
        <li><span aria-current="page">{current}</span></li>
      </ol>
    </nav>
  );
}
