import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Assessment from '@/components/Assessment';
import Faq from '@/components/Faq';
import Flow from '@/components/Flow';
import IntroFilm from '@/components/IntroFilm';
import InquiryForm from '@/components/InquiryForm';
import ServiceIcon from '@/components/ServiceIcon';
import Tabs from '@/components/Tabs';
import { Photo, Scene, Screen } from '@/components/Pic';
import { Arrow, Tick } from '@/components/Icons';
import { PRODUCTS, PRODUCTS_NOTE, FOUNDER } from '@/lib/content/products';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { FACTS, FAQ, FLOWS, HERO, PROCESS, WHY } from '@/lib/content/home';
import { CAPABILITIES, serviceBySlug } from '@/lib/content/services';
import { INDUSTRIES } from '@/lib/content/industries';
import { INSIGHTS } from '@/lib/content/insights';
import { shortLine } from '@/lib/content/menus';
import { EMAIL, PHONE, PHONE_HREF, PRICING, WA_DISCUSS, inr } from '@/lib/site';

const info: PageInfo = {
  path: '/',
  title: 'Planorah Technologies: Websites, Custom Software & AI Automation',
  description: 'Planorah Technologies builds websites, custom CRM and business software, mobile apps, WhatsApp automation and AI voice agents for businesses in Ludhiana and across India.',
};
export const metadata: Metadata = pageMeta(info);

const product = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;
const PLANS = [
  { slug: 'website-development', title: 'Website', price: PRICING.website },
  { slug: 'crm-development', title: 'CRM, software or app', price: PRICING.software },
  { slug: 'google-business-profile', title: 'Google Business Profile', price: PRICING.googleBusiness },
];
const WIDE = '(max-width: 900px) 170vw, 1180px';

export default function Home() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />

      {/* Hero: a plain statement, then our own products on screen */}
      <section className="hm-hero" aria-labelledby="hero-h" data-zone="hero">
        <div className="wrap">
          <h1 id="hero-h">{HERO.headline}</h1>
          <p className="lead">{HERO.copy}</p>
          <div className="acts">
            <Link className="btn" href="/contact/" data-event="hero_cta_click" data-label="primary">{HERO.primary}</Link>
            <a className="btn btn--light" href="#services" data-event="hero_cta_click" data-label="secondary">{HERO.secondary}</a>
          </div>
          <Tabs kind="top" label="Products we built" tabs={[
            { id: 'sw', label: 'Business software', text: 'Planorah Attendance', panel: (
              <figure className="view view--app">
                <Screen shot={product('attendance').shots[0]} sizes={WIDE} priority />
                <Screen shot={product('attendance').shots[1]} className="view-phone" sizes="220px" />
              </figure>
            ) },
            { id: 'web', label: 'Websites', text: 'Planorah Security', panel: <figure className="view view--web"><Screen shot={product('security').shots[0]} sizes={WIDE} /></figure> },
            { id: 'app', label: 'Mobile apps', text: 'Review QR', panel: <figure className="view view--photo"><Scene name="bakery" sizes="(max-width: 900px) 170vw, 1300px" /></figure> },
          ]} />
          <p className="hm-cap">Our own products, shown with sample data.</p>
          <ul className="facts" role="list">{FACTS.map((f) => <li key={f}><Tick />{f}</li>)}</ul>
        </div>
      </section>

      {/* The catalogue */}
      <section className="section tone-grey" id="services" aria-labelledby="svc-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="svc-h">Everything your business needs to run online</h2><Link className="more" href="/services/">All services <Arrow /></Link></div>
          <div className="cat">
            {CAPABILITIES.map((c) => (
              <div key={c.n} className="cat-group">
                <div><h3>{c.title}</h3><p>{c.line}</p></div>
                <ul role="list">
                  {c.services.map((slug) => {
                    const s = serviceBySlug(slug)!;
                    return (
                      <li key={slug}>
                        <Link href={`/services/${slug}/`} data-event="service_cta_click" data-label={slug}>
                          <ServiceIcon slug={slug} capability={c.n} />
                          <b>{s.name}</b><span>{shortLine(slug)}</span>
                          <small>{s.priceFrom ? `From ${inr(s.priceFrom)}` : 'Quoted per project'}</small>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the parts connect */}
      <section className="section tone-white" aria-labelledby="flow-h">
        <div className="wrap">
          <div className="hm-head hm-head--mid"><h2 id="flow-h">One system, connected end to end</h2><p>Information enters once. Everyone who needs it gets it.</p></div>
          <Tabs kind="side" label="Examples of connected systems" tabs={FLOWS.map((f) => ({ id: f.id, label: f.label, text: f.text, panel: <Flow d={f.d} /> }))} />
        </div>
      </section>

      {/* Our own products */}
      <section className="section tone-grey" id="built" aria-labelledby="built-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="built-h">Software we built ourselves</h2><p>{PRODUCTS_NOTE}</p></div>
          <ul className="cards3" role="list">
            {PRODUCTS.map((p) => (
              <li key={p.slug} id={`product-${p.slug}`} className="pcard">
                <div className={`pcard-pic pcard-pic--${p.slug}`}><Screen shot={p.shots[0]} sizes={p.slug === 'review-qr' ? '240px' : '(max-width: 900px) 120vw, 560px'} /></div>
                <div className="pcard-text">
                  <small>{p.status}</small>
                  <h3>{p.name}</h3>
                  <p>{p.line}</p>
                  {p.href && (
                    <a className="more" href={p.href} {...(p.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} data-event="case_study_view" data-label={p.slug}>
                      {p.href.startsWith('http') ? 'Open the app' : 'Visit the site'} <Arrow />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prices */}
      <section className="section tone-white" id="prices" aria-labelledby="price-h">
        <div className="wrap">
          <div className="hm-head hm-head--mid"><h2 id="price-h">Clear starting prices</h2><p>Your exact price is fixed in a written scope before work begins.</p></div>
          <ul className="plans" role="list">
            {PLANS.map((o) => {
              const s = serviceBySlug(o.slug)!;
              return (
                <li key={o.slug}>
                  <h3>{o.title}</h3>
                  <p className="plan-price"><small>from</small> {inr(o.price)}</p>
                  <ul className="ticks" role="list">{s.deliverables.slice(0, 5).map((d) => <li key={d}><Tick />{d}</li>)}</ul>
                  <Link className="btn btn--light" href={`/contact/?service=${encodeURIComponent(s.name)}`} data-event="service_cta_click" data-label={`${o.slug}:home`}>Get a quote</Link>
                </li>
              );
            })}
          </ul>
          <p className="hm-cap">Automation and AI projects are quoted individually.</p>
        </div>
      </section>

      {/* Process */}
      <section className="section tone-grey" id="process" aria-labelledby="process-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="process-h">How a project runs</h2><p>Six stages. Each ends in something you can see, use or approve.</p></div>
          <ol className="line" role="list">
            {PROCESS.map((p, i) => <li key={p.name}><span aria-hidden="true">{i + 1}</span><h3>{p.name}</h3><p>{p.text}</p><p><b>You receive:</b> {p.receive.charAt(0).toLowerCase() + p.receive.slice(1)}</p></li>)}
          </ol>
        </div>
      </section>

      {/* Industries */}
      <section className="section tone-white" aria-labelledby="ind-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="ind-h">Built around your industry</h2><Link className="more" href="/industries/">All industries <Arrow /></Link></div>
          <ul className="inds" role="list">
            {INDUSTRIES.map((ind) => <li key={ind.slug} className="ind"><Link href={ind.page ? `/industries/${ind.slug}/` : `/industries/#${ind.slug}`}><h3>{ind.name}</h3><Arrow /><p>{ind.lead}</p></Link></li>)}
          </ul>
        </div>
      </section>

      {/* Why, with the film */}
      <section className="section tone-grey" aria-labelledby="why-h">
        <div className="wrap">
          <div className="hm-why">
            <div>
              <h2 id="why-h">Why work with Planorah</h2>
              <p className="lead muted">The same people from start to finish, led by {FOUNDER.name}, founder.</p>
            </div>
            <div className="film"><IntroFilm /></div>
          </div>
          <ul className="why" role="list">{WHY.map((w) => <li key={w.title}><h3>{w.title}</h3><p>{w.text}</p></li>)}</ul>
        </div>
      </section>

      {/* Which service: four questions */}
      <section className="section tone-white" id="assessment" aria-labelledby="assess-h">
        <div className="wrap assess">
          <div className="assess-intro">
            <h2 id="assess-h">Not sure what you need?</h2>
            <p className="lead muted">Answer four questions and get a recommendation for where to start. No contact details needed.</p>
            <noscript><p style={{ marginTop: 24 }}>This tool needs JavaScript. You can also <Link href="/contact/">tell us about your business directly</Link>.</p></noscript>
          </div>
          <Assessment />
        </div>
      </section>

      {/* Guides */}
      <section className="section tone-grey" aria-labelledby="res-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="res-h">Guides for business owners</h2><Link className="more" href="/insights/">All guides <Arrow /></Link></div>
          <ul className="cards3" role="list">
            {INSIGHTS.slice(0, 3).map((a) => (
              <li key={a.slug} className="gcard"><Link href={`/insights/${a.slug}/`}>
                <Photo src={a.image.src} w={a.image.w} h={a.image.h} alt="" sizes="(max-width: 900px) 100vw, 33vw" />
                <small>{a.section} · {a.minutes} min read</small><h3>{a.title}</h3><p>{a.summary}</p>
              </Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions */}
      <section className="section tone-white" aria-labelledby="faq-h">
        <div className="wrap hm-faq">
          <div className="hm-head hm-head--mid"><h2 id="faq-h">Frequently asked questions</h2></div>
          <Faq items={FAQ} open={-1} />
        </div>
      </section>

      {/* Get a quote */}
      <section className="section tone-white hm-close" id="start" aria-labelledby="close-h" data-zone="close">
        <div className="wrap"><div className="hm-panel">
          <div className="close-head">
            <h2 id="close-h">Start your project</h2>
            <p className="lead">Tell us what you need. We reply with questions, or a written scope and price.</p>
            <ul className="contact-lines" role="list">
              <li><a href={PHONE_HREF}><b>Phone</b><span>{PHONE}</span></a></li>
              <li><a href={WA_DISCUSS} target="_blank" rel="noopener"><b>WhatsApp</b><span>Start a conversation</span></a></li>
              <li><a href={`mailto:${EMAIL}`}><b>Email</b><span>{EMAIL}</span></a></li>
            </ul>
          </div>
          <div className="close-form"><h3>Project inquiry</h3><InquiryForm zone="home_close" compact /></div>
        </div></div>
      </section>
    </>
  );
}
