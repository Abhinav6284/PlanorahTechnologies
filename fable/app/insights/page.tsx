import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHead, CtaBand } from '@/components/Blocks';
import { Photo } from '@/components/Pic';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { INSIGHTS, type Insight } from '@/lib/content/insights';
import { CITY_SECTION } from '@/lib/content/cities';

const info: PageInfo = {
  path: '/insights/',
  title: 'Insights: Practical Guides on Websites, CRM, Apps & Automation | Planorah',
  description: 'Plain-language guides for business owners: what a website, CRM or app costs, SEO or Google Ads, WhatsApp for business, and getting found on Google.',
};
export const metadata: Metadata = pageMeta(info);

const fmt = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

const Item = ({ a }: { a: Insight }) => (
  <li className="ind" data-rv>
    <Link href={`/insights/${a.slug}/`}>
      <h3>{a.title}</h3><span />
      <p>{a.summary}</p>
      <p className="small">{a.section}, {fmt(a.date)}, {a.minutes} min read</p>
    </Link>
  </li>
);

export default function Insights() {
  const [lead, ...rest] = INSIGHTS.filter((a) => a.section !== CITY_SECTION);
  const cities = INSIGHTS.filter((a) => a.section === CITY_SECTION);
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="Insights" path={info.path}
        title="Practical answers for business owners." lead="Straight guides on cost, timing and what to choose first, written for owners rather than developers." />
      <section className="section tone-grey" aria-labelledby="latest-h">
        <div className="wrap">
          <h2 id="latest-h" className="vh">Articles</h2>
          <Link href={`/insights/${lead.slug}/`} className="split" style={{ textDecoration: 'none', alignItems: 'center', marginBottom: 'clamp(56px, 7vw, 104px)' }}>
            <figure className="photo l mask" style={{ gridColumn: '1 / span 6' }}><Photo src={lead.image.src} w={lead.image.w} h={lead.image.h} alt={lead.image.alt} /></figure>
            <div className="r" style={{ gridColumn: '8 / span 5' }}>
              <p className="muted" style={{ marginBottom: 14 }}>{lead.section}, {lead.minutes} min read</p>
              <h3 className="hx-d" style={{ fontSize: 'clamp(2.1rem, 1.2rem + 2.6vw, 3.8rem)', marginBottom: 18 }}>{lead.title}</h3>
              <p className="lead">{lead.summary}</p>
            </div>
          </Link>
          <ul className="inds" role="list">
            {rest.map((a) => <Item key={a.slug} a={a} />)}
          </ul>
          <h2 id="cities" style={{ margin: 'clamp(64px, 7vw, 112px) 0 32px' }}>Guides for Punjab and North India</h2>
          <ul className="inds" role="list">
            {cities.map((a) => <Item key={a.slug} a={a} />)}
          </ul>
        </div>
      </section>
      <CtaBand title="Have a question we have not answered?" text="Ask us directly. If it is a common one, it may become the next guide." />
    </>
  );
}
