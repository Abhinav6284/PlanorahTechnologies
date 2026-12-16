import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHead, CtaBand } from '@/components/Blocks';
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
        lead="Every industry loses customers and time in its own way. These are the patterns we see most, and what we build for each." />
      <section className="section tone-grey" aria-label="Industries">
        <div className="wrap">
          {INDUSTRIES.map((ind) => (
            <article key={ind.slug} id={ind.slug} className="svc-group" style={{ scrollMarginTop: 100 }}>
              <div data-rv>
                <h2>{ind.name}</h2>
                <p>{ind.lead}</p>
                {ind.page && <p><Link className="arrow-link arrow-link--accent" href={`/industries/${ind.slug}/`}>{ind.short} in detail <Arrow /></Link></p>}
              </div>
              <div className="r panel tone-white" data-rv style={{ ['--d' as string]: 1 }}>
                <ul className="points" role="list" style={{ marginTop: 0 }}>
                  {ind.problems.map((p) => <li key={p.title}><b>{p.title}.</b> {p.text}</li>)}
                </ul>
                <ul className="links-row" role="list" style={{ marginTop: 24 }}>
                  {ind.solutions.map((s) => <li key={s.service}><Link href={`/services/${s.service}/`}>{serviceBySlug(s.service)!.name}</Link></li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Your industry is not on the list?" text="Most businesses need the same basics: being found, answering quickly, following up and keeping records in one place. Tell us how yours works." />
    </>
  );
}
