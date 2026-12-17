import { Fragment, type ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { Words } from '@/components/Blocks';
import { Photo } from '@/components/Pic';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { ARTICLES, wordsIn, type Block } from '@/lib/content/articles';
import { INSIGHTS } from '@/lib/content/insights';
import { serviceBySlug } from '@/lib/content/services';

/* Guides written as data in lib/content/articles.ts. The four older guides keep their own folders beside this one. */
export const dynamicParams = false;
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }

const find = (slug: string) => ARTICLES.find((a) => a.slug === slug);
const info = (slug: string): PageInfo | null => {
  const a = find(slug);
  return a ? {
    path: `/insights/${a.slug}/`, title: a.metaTitle, description: a.description, image: `${a.image.src}.jpg`,
    article: { headline: a.title, date: a.date, section: a.section, keywords: a.keywords, words: wordsIn(a) },
  } : null;
};
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = info((await params).slug);
  return i ? pageMeta(i) : {};
}

/** [words](/address/) becomes a link, **words** becomes bold. */
function rich(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((t, k) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(t);
    if (link) return link[2].startsWith('/') ? <Link key={k} href={link[2]}>{link[1]}</Link> : <a key={k} href={link[2]} target="_blank" rel="noopener">{link[1]}</a>;
    return t.startsWith('**') ? <strong key={k}>{t.slice(2, -2)}</strong> : <Fragment key={k}>{t}</Fragment>;
  });
}

function Piece({ b }: { b: Block }) {
  if (typeof b === 'string') return <p>{rich(b)}</p>;
  if ('ul' in b) return <ul>{b.ul.map((t) => <li key={t}>{rich(t)}</li>)}</ul>;
  if ('ol' in b) return <ol>{b.ol.map((t) => <li key={t}>{rich(t)}</li>)}</ol>;
  if ('tip' in b) return <p className="callout"><b>Tip:</b> {rich(b.tip)}</p>;
  return (
    <div className="tbl" tabIndex={0} role="region" aria-label="Table">
      <table>
        <thead><tr>{b.head.map((h, k) => (h ? <th key={k} scope="col">{h}</th> : <td key={k} />))}</tr></thead>
        <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => <td key={k}>{k ? rich(c) : <strong>{c}</strong>}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = find(slug); const i = info(slug);
  if (!a || !i) notFound();
  const service = serviceBySlug(a.services[0])!;
  const more = INSIGHTS.filter((x) => x.slug !== slug).map((x) => ({ x, n: x.services.filter((s) => a.services.includes(s)).length })).sort((p, q) => q.n - p.n).slice(0, 3).map((p) => p.x);
  return (
    <>
      <JsonLd graph={pageGraph(i)} />
      <section className="street" data-view>
        <div className="wrap"><div className="card card--wide">
          <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights/' }]} current={a.crumb} path={i.path} />
          <h1><Words text={a.title} /></h1>
          <p className="lead">{a.summary}</p>
          <p className="post-meta"><span>Planorah Technologies</span><span>{new Date(a.date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span><span>{Math.ceil(wordsIn(a) / 190)} min read</span></p>
        </div></div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="post" data-scroll="read">
          <nav className="toc" aria-label="On this page">
            <p>On this page</p>
            {a.parts.map((p) => <a key={p.id} href={`#${p.id}`}>{p.h}</a>)}
            <a href="#questions">Common questions</a>
          </nav>
          <article className="post-body">
            <figure className="photo mask">
              <Photo src={a.image.src} w={a.image.w} h={a.image.h} alt={a.image.alt} sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>{a.image.caption}</figcaption>
            </figure>
            {a.parts.map((p) => <Fragment key={p.id}><h2 id={p.id}>{p.h}</h2>{p.body.map((b, k) => <Piece key={k} b={b} />)}</Fragment>)}
            <h2 id="questions">Common questions</h2>
            <div className="qs"><Faq items={a.faqs} /></div>
            <div className="post-cta">
              <p>{a.cta}</p>
              <Link className="btn" href={`/contact/?service=${encodeURIComponent(service.name)}`} data-quote data-event="service_cta_click" data-label={`${slug}:article`}>Get a quote <Arrow /></Link>
            </div>
            <h2>Read next</h2>
            <ul>{more.map((x) => <li key={x.slug}><Link href={`/insights/${x.slug}/`}>{x.title}</Link></li>)}</ul>
          </article>
        </div>
      </section>
    </>
  );
}
