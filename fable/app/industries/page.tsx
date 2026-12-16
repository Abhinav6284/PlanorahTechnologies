import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';
import JsonLd from '@/components/JsonLd';
import { PageHead, CtaBand, at, of } from '@/components/Blocks';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { INDUSTRIES } from '@/lib/content/industries';
import { serviceBySlug } from '@/lib/content/services';

const info: PageInfo = {
  path: '/industries/',
  title: 'Industry Solutions: Manufacturing, Retail, Healthcare & Education | Planorah',
  description: 'Technology for manufacturers and exporters, retailers, healthcare, education, professional services and startups: the problems each faces and what we build for them.',
};
export const metadata: Metadata = pageMeta(info);

export default function Industries() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="Industries" path={info.path}
        title="What we build for your industry."
        lead="Every trade loses time and customers in its own way. Here is what usually goes wrong in yours, and what we build to fix it." />
      <section className="section tone-grey" aria-label="Industries">
        <div className="wrap">
          {/* On large screens each sheet slides over the one before; the empty span keeps #links landing in the right place */}
          {INDUSTRIES.map((ind, i) => (
            <Fragment key={ind.slug}><span id={ind.slug} className="sheet-at" />
            <article className="sheet" style={at(i)}>
              <div>
                <h2>{ind.name}</h2>
                <p>{ind.lead}</p>
                <p>{ind.page
                  ? <Link className="arrow-link arrow-link--accent" href={`/industries/${ind.slug}/`}>{ind.short} in detail <Arrow /></Link>
                  : <Link className="arrow-link arrow-link--accent" href="/contact/" data-event="service_cta_click" data-label={`industry_${ind.slug}`}>Tell us how yours works <Arrow /></Link>}</p>
              </div>
              <div className="tone-white">
                <ul className="points" role="list" data-scroll="enter" style={{ ...of(ind.problems.length), marginTop: 0 }}>
                  {ind.problems.map((p, k) => <li key={p.title} style={at(k)}><b>{p.title}.</b> {p.text}</li>)}
                </ul>
                <ul className="links-row" role="list" style={{ marginTop: 24 }}>
                  {ind.solutions.map((s) => <li key={s.service}><Link href={`/services/${s.service}/`}>{serviceBySlug(s.service)!.name}</Link></li>)}
                </ul>
              </div>
            </article></Fragment>
          ))}
        </div>
      </section>
      <CtaBand title="Your industry is not on the list?" text="Most businesses need the same basics: being found, answering quickly, following up and keeping records in one place. Tell us how yours works." />
    </>
  );
}
