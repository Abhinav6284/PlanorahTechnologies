import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHead, CtaBand, ServiceRows } from '@/components/Blocks';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { CAPABILITIES } from '@/lib/content/services';
import { lcFirst } from '@/lib/site';

const info: PageInfo = {
  path: '/services/',
  title: 'Services: Websites, CRM, Custom Software, Apps & AI Automation | Planorah',
  description: 'Website and e-commerce development, custom CRM and business software, mobile apps, AI automation, AI voice agents, WhatsApp automation and Google Business Profile services.',
};
export const metadata: Metadata = pageMeta(info);


export default function Services() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="Services" path={info.path}
        title="Our services and prices." plate="website"
        lead="Websites, business software, mobile apps, automation and local visibility, all built by one team.">
        <Link className="btn" href="/contact/" data-event="service_cta_click" data-label="services_head">Get a quote <Arrow /></Link>
        <a className="arrow-link" href="/#assessment">Not sure where to start?</a>
      </PageHead>

      <section className="section tone-grey" aria-label="All services">
        <div className="wrap">
          {CAPABILITIES.map((c) => (
            <div key={c.n} className="svc-group">
              <div data-rv>
                <h2>{c.title}</h2>
                <p>{c.line}</p>
                {c.extra && <p>Also: {c.extra.map((x, i) => (i ? lcFirst(x) : x)).join(', ')}.</p>}
              </div>
              <ServiceRows slugs={c.services} />
            </div>
          ))}
          <p className="work-note">Prices are starting points. Your exact price is fixed in a written scope before work begins.</p>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Describe the problem in a few sentences. We will tell you honestly what would help first, even if it is something small." />
    </>
  );
}
