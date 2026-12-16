import type { Metadata } from 'next';
import { lcFirst } from '@/lib/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import { PageHead, CtaBand } from '@/components/Blocks';
import { Photo } from '@/components/Pic';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { INDUSTRIES, industryBySlug } from '@/lib/content/industries';
import { serviceBySlug } from '@/lib/content/services';
import { WORK } from '@/lib/content/work';

export const dynamicParams = false;
export function generateStaticParams() { return INDUSTRIES.filter((i) => i.page).map((i) => ({ slug: i.slug })); }

const info = (slug: string): PageInfo | null => {
  const i = industryBySlug(slug);
  return i?.meta ? { path: `/industries/${i.slug}/`, title: i.meta.title, description: i.meta.description } : null;
};
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = info((await params).slug); return i ? pageMeta(i) : {};
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industryBySlug(slug); const i = info(slug);
  if (!ind || !i) notFound();
  const cases = WORK.filter((c) => c.industry === ind.slug);
  return (
    <>
      <JsonLd graph={pageGraph(i)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries/' }]} current={ind.short} path={i.path}
        title={ind.h1 ?? ind.name} lead={ind.lead}
        side={ind.image ? <figure className="photo"><Photo src={ind.image.src} w={ind.image.w} h={ind.image.h} alt={ind.image.alt} sizes="(max-width: 900px) 100vw, 33vw" /></figure> : undefined}>
        <Link className="btn" href="/contact/" data-event="service_cta_click" data-label={`industry_${ind.slug}`}>Talk to us about your business <Arrow /></Link>
      </PageHead>

      <section className="section tone-grey" aria-labelledby="p-h">
        <div className="wrap">
          <div className="shead"><h2 id="p-h" data-rv>What gets in the way</h2></div>
          <ul className="uses" role="list">{ind.problems.map((p, k) => <li key={p.title} data-rv style={{ ['--d' as string]: k }}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="s-h">
        <div className="wrap">
          <div className="shead"><h2 id="s-h" data-rv>What we build for {lcFirst(ind.short)}</h2></div>
          <ul className="work-list" role="list">
            {ind.solutions.map((s) => {
              const sv = serviceBySlug(s.service)!;
              return (
                <li key={s.service}>
                  <Link className="work-row" href={`/services/${s.service}/`} data-rv style={{ boxShadow: 'inset 0 -1px 0 var(--line)' }}>
                    <h3 style={{ gridColumn: '1 / span 5' }}>{sv.name}</h3>
                    <p style={{ gridColumn: '6 / span 6', color: 'var(--ink-2)', fontSize: '1.1rem' }}>{s.text}</p>
                    <span style={{ gridColumn: '12', justifySelf: 'end', width: 22 }}><Arrow /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {(ind.questions?.length || cases.length) ? (
        <section className="section tone-grey" aria-labelledby="q-h">
          <div className="wrap split">
            <div className="l">
              {cases.length > 0 && (<>
                <h2 id="q-h" data-rv style={{ fontSize: 'clamp(1.6rem, 1.2rem + 1.4vw, 2.5rem)', marginBottom: 20 }}>Related work</h2>
                <ul className="links-row" role="list">{cases.map((c) => <li key={c.slug}><Link href={`/work/${c.slug}/`}>{c.title}</Link></li>)}</ul>
              </>)}
            </div>
            <div className="r">
              {ind.questions?.length ? (<><h2 className={cases.length ? undefined : undefined} id={cases.length ? undefined : 'q-h'} style={{ fontSize: 'clamp(1.6rem, 1.2rem + 1.4vw, 2.5rem)', marginBottom: 12 }}>Common questions</h2><Faq items={ind.questions} /></>) : null}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand title="Start with one problem." text="Tell us which of these sounds most like your business. We will suggest the smallest useful first step." />
    </>
  );
}
