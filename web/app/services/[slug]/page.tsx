import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import TrackView from '@/components/TrackView';
import InquiryForm from '@/components/InquiryForm';
import { Lit, PageHead, ProcessSteps, at, of } from '@/components/Blocks';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { SERVICES, serviceBySlug, CAPABILITIES } from '@/lib/content/services';
import { INDUSTRIES } from '@/lib/content/industries';
import { INSIGHTS } from '@/lib/content/insights';
import { inr, lcFirst } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

const info = (slug: string): PageInfo | null => {
  const s = serviceBySlug(slug);
  return s ? { path: `/services/${s.slug}/`, title: s.meta.title, description: s.meta.description, service: { name: s.name, minPrice: s.priceFrom } } : null;
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = info((await params).slug);
  return i ? pageMeta(i) : {};
}

const PLATE = { 1: 'website', 2: 'software', 3: 'phones', 4: 'phones', 5: 'software', 6: 'software', 7: 'phones', 8: 'website' } as const;

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  const i = info(slug);
  if (!s || !i) notFound();
  const cap = CAPABILITIES.find((c) => c.n === s.capability)!;
  const articles = INSIGHTS.filter((a) => a.services.includes(s.slug));
  const contactHref = `/contact/?service=${encodeURIComponent(s.name)}`;

  return (
    <>
      <JsonLd graph={pageGraph(i)} />
      <TrackView event="service_view" params={{ service: s.slug }} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }]} current={s.name} path={i.path}
        title={s.h1} lead={s.lead} plate={PLATE[s.capability]}>
        <Link className="btn" href={contactHref} data-quote data-event="service_cta_click" data-label={`${s.slug}:head`}>Get a quote <Arrow /></Link>
        <a className="arrow-link" href="#how">How it works</a>
        {s.priceFrom ? <p className="price-note">Starting from <b>{inr(s.priceFrom)}</b></p> : null}
      </PageHead>

      {/* The commercial problem */}
      <section className="section tone-grey" aria-labelledby="problem-h">
        <div className="wrap split">
          <div className="l">
            <p className="kicker-num" data-rv>{cap.title}</p>
            <h2 id="problem-h" style={{ marginTop: 18 }} data-rv>{s.problem.heading}</h2>
          </div>
          <div className="r prose">
            <Lit text={s.problem.body} />
            <ul className="points" role="list" data-scroll="enter" style={of(s.problem.points.length)}>{s.problem.points.map((p, k) => <li key={p} style={at(k)}>{p}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* The solution and deliverables */}
      <section className="section tone-white" aria-labelledby="solution-h">
        <div className="wrap">
          <div className="split" style={{ marginBottom: 'clamp(56px, 7vw, 104px)' }}>
            <h2 id="solution-h" className="l" data-rv>{s.solution.heading}</h2>
            <div className="r prose" data-rv style={{ ['--d' as string]: 1 }}>{s.solution.body.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <h3 style={{ marginBottom: 22 }} data-rv>What you receive</h3>
          <ol className="deliv hx-line" role="list" data-scroll="enter" style={of(s.deliverables.length)}>{s.deliverables.map((d, k) => <li key={d} style={at(k)}>{d}</li>)}</ol>
        </div>
      </section>

      {/* Use cases */}
      <section className="section tone-grey" aria-labelledby="uses-h">
        <div className="wrap">
          <div className="shead"><h2 id="uses-h" data-rv>Where it fits</h2></div>
          <ul className="uses hx-line" role="list" data-scroll="enter" style={of(s.useCases.length)}>
            {s.useCases.map((u, k) => <li key={u.title} style={at(k)}><h3>{u.title}</h3><p>{u.text}</p></li>)}
          </ul>
          {s.industries.length > 0 && (
            <div style={{ marginTop: 56 }} data-rv>
              <p style={{ fontWeight: 600, marginBottom: 14 }}>By industry</p>
              <ul className="links-row" role="list">
                {s.industries.map((slug) => { const ind = INDUSTRIES.find((x) => x.slug === slug && x.page); return ind && <li key={slug}><Link href={`/industries/${slug}/`}>{ind.name}</Link></li>; })}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Process */}
      <section className="section tone-white" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <div className="shead"><h2 id="how-h" data-rv>How the project runs</h2><p className="lead muted" data-rv>Six stages. Each ends in something you can see, use or approve.</p></div>
          <ProcessSteps />
        </div>
      </section>

      {/* FAQ + inquiry */}
      <section className="section tone-grey" aria-labelledby="faq-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="faq-h" data-rv>Questions about {lcFirst(s.name)}</h2>
            <div style={{ marginTop: 36 }}><Faq items={s.faqs} /></div>
          </div>
          <div className="r" data-rv style={{ ['--d' as string]: 1 }}>
            <div className="tone-white panel" data-zone={`service_${s.slug}`}>
              <h3 style={{ marginBottom: 8 }}>Tell us about your project</h3>
              <p className="muted" style={{ marginBottom: 24 }}>We reply with questions or a written scope. No obligation.</p>
              <InquiryForm service={s.name} zone={`service_${s.slug}`} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="section tone-white" aria-labelledby="related-h">
        <div className="wrap">
          <h2 id="related-h" className="vh">Related</h2>
          <div className="split">
            <div className="l">
              <p style={{ fontWeight: 600, marginBottom: 14 }}>Works well with</p>
              <ul className="links-row" role="list">
                {s.related.map((r) => { const rs = serviceBySlug(r); return rs && <li key={r}><Link href={`/services/${r}/`}>{rs.name}</Link></li>; })}
              </ul>
            </div>
            <div className="r">
              {articles.length > 0 && (<>
                <p style={{ fontWeight: 600, marginBottom: 14 }}>Further reading</p>
                <ul className="links-row" role="list">{articles.map((a) => <li key={a.slug}><Link href={`/insights/${a.slug}/`}>{a.title}</Link></li>)}</ul>
              </>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
