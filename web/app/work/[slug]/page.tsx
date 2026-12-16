import type { Metadata } from 'next';
import { lcFirst } from '@/lib/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import TrackView from '@/components/TrackView';
import { Lit, PageHead, CtaBand, at, of } from '@/components/Blocks';
import { Photo } from '@/components/Pic';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WORK, caseBySlug, UNVERIFIED_NOTE } from '@/lib/content/work';
import { serviceBySlug } from '@/lib/content/services';

export const dynamicParams = false;
export function generateStaticParams() { return WORK.map((c) => ({ slug: c.slug })); }

const info = (slug: string): PageInfo | null => {
  const c = caseBySlug(slug);
  return c ? { path: `/work/${c.slug}/`, title: `${c.title}: ${c.sector} project | Planorah Technologies`, description: `${c.context} Before: ${lcFirst(c.before)}. After: ${lcFirst(c.after)}.` } : null;
};
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = info((await params).slug); return i ? pageMeta(i) : {};
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseBySlug(slug); const i = info(slug);
  if (!c || !i) notFound();
  const k = WORK.findIndex((w) => w.slug === c.slug);
  const next = WORK[(k + 1) % WORK.length];
  return (
    <>
      <JsonLd graph={pageGraph(i)} />
      <TrackView event="case_study_view" params={{ case_study: c.slug }} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }, { label: 'Work', href: '/work/' }]} current={c.title} path={i.path}
        title={c.title} lead={`${c.context} ${c.sector}, ${c.weeks} weeks.`} />

      <section className="section tone-grey" aria-labelledby="ctx-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="ctx-h" data-rv>The problem, and what we built</h2>
            <dl className="ba ba--case" data-scroll="enter">
              <div><dt className="muted" style={{ fontWeight: 600 }}>Before</dt><dd className="lead">{c.before}</dd></div>
              <div><dt className="muted" style={{ fontWeight: 600 }}>After</dt><dd className="lead">{c.after}</dd></div>
            </dl>
          </div>
          <div className="r prose">
            <Lit text={c.body} />
            <div className="work-row" style={{ padding: '32px 0 0', display: 'flex', gap: 48 }}>
              <div className="figs" style={{ display: 'flex', gap: 48 }}>{c.figures.map((f) => <p key={f.label}><b>{f.value}</b><span>{f.label}</span></p>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="tech-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="tech-h" data-rv style={{ marginBottom: 24 }}>Technology and services</h2>
            <ul className="points" role="list" data-scroll="enter" style={of(c.technology.length)}>{c.technology.map((t, n) => <li key={t} style={at(n)}>{t}</li>)}</ul>
            <ul className="links-row" role="list" style={{ marginTop: 28 }}>
              {c.services.map((s) => { const sv = serviceBySlug(s); return sv && <li key={s}><Link href={`/services/${s}/`}>{sv.name}</Link></li>; })}
            </ul>
          </div>
          <div className="r">
            {c.image && (
              <figure className="photo mask">
                <Photo src={c.image.src} w={c.image.w} h={c.image.h} alt={c.image.alt} />
                <figcaption>{c.image.caption}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="section tone-tint" aria-label="More work">
        <div className="wrap">
          {!c.verified && <p className="work-note" style={{ marginTop: 0, marginBottom: 32 }}>{UNVERIFIED_NOTE}</p>}
          {next && next.slug !== c.slug && (
            <Link className="work-row" href={`/work/${next.slug}/`}>
              <p className="meta">Next project</p>
              <h3>{next.title}</h3>
              <div className="ba"><p><b>{next.sector}</b>{next.after}</p></div>
            </Link>
          )}
        </div>
      </section>
      <CtaBand title="Have a similar problem?" text="Tell us how it shows up in your business. We will reply with questions or a written scope." />
    </>
  );
}
