import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHead, CtaBand, ServiceRows } from '@/components/Blocks';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { ALL_ITEMS, CAPABILITIES } from '@/lib/content/services';
import Wall from '@/components/home/Wall';

const info: PageInfo = {
  path: '/services/',
  title: 'Services: Websites, Software, AI, Automation, Cloud, Security & Marketing | Planorah',
  description: 'Sixty services in eight disciplines: websites, custom software and apps, AI agents, business automation, cloud and DevOps, cybersecurity and DPDP, digital marketing and technology consulting.',
};
export const metadata: Metadata = pageMeta(info);


export default function Services() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="Services" path={info.path}
        title="What we do, and what it costs." plate="website" film={{ src: '/assets/video/beams-loop.mp4', poster: '/assets/video/beams-poster.webp' }}
        lead="Eight disciplines, from a one-page site to a production AI system. Where a starting price is set, you will see it here.">
        <Link className="btn" href="/contact/" data-quote data-event="service_cta_click" data-label="services_head">Get a quote <Arrow /></Link>
        <a className="arrow-link" href="/#assessment">Not sure where to start?</a>
      </PageHead>

      <Wall title={`${ALL_ITEMS.length} services, one team to call.`} text="Find yours in the list below. If it is not obvious which one you need, describe the problem and we will point to it." />

      <section className="section tone-grey" aria-label="All services">
        <div className="wrap">
          {CAPABILITIES.map((c) => (
            <div key={c.n} id={c.id} className="svc-group svc-group--rule" data-scroll="enter">
              <div>
                <h2 data-rv>{c.title}</h2>
                <p>{c.line}</p>
                <ul className="svc-items" role="list">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <ServiceRows slugs={c.services} extra={c.link} />
            </div>
          ))}
          <p className="work-note">Prices are starting points. Your exact price is fixed in a written scope before work begins.</p>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Describe the problem in a few sentences. We will tell you honestly what would help first, even if it is something small." />
    </>
  );
}
