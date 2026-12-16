import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Assessment from '@/components/Assessment';
import Faq from '@/components/Faq';
import InquiryForm from '@/components/InquiryForm';
import GlassDoors from '@/components/home/GlassDoors';
import Wall from '@/components/home/Wall';
import { ProcessSteps, Words } from '@/components/Blocks';
import { TownOpen, TownClose } from '@/components/town/TownSwitch';
import ServiceIcon from '@/components/ServiceIcon';
import { shortLine } from '@/lib/content/menus';
import RideMap from '@/components/town/RideMap';
import { Screen } from '@/components/Pic';
import { Arrow, Tick } from '@/components/Icons';
import { PRODUCTS, PRODUCTS_NOTE, FOUNDER } from '@/lib/content/products';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { CHAPTERS, MORAL } from '@/lib/content/fable';
import { FAQ, WHY } from '@/lib/content/home';
import { ALL_ITEMS, CAPABILITIES, serviceBySlug } from '@/lib/content/services';
import { EMAIL, PHONE, PHONE_HREF, PRICING, WA_DISCUSS, inr } from '@/lib/site';

const info: PageInfo = {
  path: '/',
  title: 'Planorah Technologies: Websites, Software, AI, Automation & Cloud',
  description: 'Planorah Technologies builds websites, custom software and apps, AI agents, business automation, cloud infrastructure, data privacy and digital marketing for businesses in Ludhiana and across India.',
};
export const metadata: Metadata = pageMeta(info);

const PLANS = [
  { slug: 'website-development', title: 'Website', price: PRICING.website },
  { slug: 'crm-development', title: 'CRM, software or app', price: PRICING.software },
  { slug: 'google-business-profile', title: 'Google Business Profile', price: PRICING.googleBusiness },
];
const v = (o: Record<string, string | number>) => o as CSSProperties;

export default function Home() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />

      {/* The ride: the page scrolls, the bicycle in components/town/Town.tsx follows. data-stop says where in town each part happens. */}
      <div className="ride" data-view>
        {/* Glass panels lit from behind. They turn under the pointer and swing open as you scroll: the town is behind them. */}
        <section className="gl" aria-labelledby="hero-h">
          <div className="gl-pin">
            <GlassDoors />
            <div className="wrap gl-in">
              <h1 id="hero-h"><Words text="We build the technology your business runs on." /></h1>
              <p className="rd-lead">Websites, business software, AI agents, automation, cloud, security and marketing. Designed, built and looked after by one team in Ludhiana.</p>
              <div className="acts">
                <Link className="btn" href="/contact/" data-quote data-event="hero_cta_click" data-label="primary">Get a quote</Link>
                <a className="rd-skip" href="#services">Services and prices</a>
                <TownOpen />
              </div>
            </div>
          </div>
        </section>

        <section className="rd-open" id="town" data-stop="start" aria-labelledby="town-h">
          <div className="wrap">
            <h2 id="town-h"><Words text="The town that ran on paper" /></h2>
            <p className="rd-lead">A short fable about ordinary businesses, told by the company that builds their websites, software, AI and everything between.</p>
            <div className="acts">
              <a className="btn" href="#ch-web" data-event="hero_cta_click" data-label="secondary">Start the ride</a>
            </div>
          </div>
        </section>

        {CHAPTERS.map((c) => {
          const d = CAPABILITIES.find((x) => x.id === c.stop)!;
          return (
            <section key={c.stop} id={`ch-${c.stop}`} className="rd-ch" data-stop={c.stop} aria-labelledby={`ch-${c.stop}-h`}>
              <div className="wrap">
                <article className="card card--story" data-fold>
                  <p className="rd-time">{c.time}</p>
                  <h2 id={`ch-${c.stop}-h`}>{c.title}</h2>
                  {c.story.map((p) => <p key={p}>{p}</p>)}
                  <p className="rd-turn">{c.turn}</p>
                  <div className="rd-real">
                    <p><b>{d.short}.</b> {c.we}</p>
                    <ul role="list">
                      {d.services.map((slug) => { const s = serviceBySlug(slug)!; return <li key={slug}><Link href={`/services/${slug}/`} data-event="service_cta_click" data-label={`${slug}:ride`}><span>{s.name}</span>{s.priceFrom && <small>from {inr(s.priceFrom)}</small>}<Arrow /></Link></li>; })}
                      {d.link && <li><a href={d.link.href}><span>{d.link.label}</span><Arrow /></a></li>}
                    </ul>
                  </div>
                </article>
              </div>
            </section>
          );
        })}

        <section className="rd-end" data-stop="rise" aria-labelledby="moral-h">
          <div className="wrap">
            <div data-fold>
              <h2 id="moral-h">{MORAL}</h2>
              <p className="rd-lead">The town is made up. The services are real, and so is the shape of the road: it is our mark.</p>
              <div className="acts"><Link className="btn" href="/contact/" data-quote data-event="hero_cta_click" data-label="moral">Get a quote</Link></div>
            </div>
          </div>
        </section>
        <RideMap />
        <TownClose />
      </div>

      {/* Every service */}
      <div id="services"><Wall title={`${ALL_ITEMS.length} services. Eight disciplines. One team.`} text="From a landing page to a fine-tuned language model. The people who scope it also build it and support it." /></div>

      {/* The catalogue */}
      <section className="section tone-white" aria-labelledby="svc-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="svc-h" data-rv>What we build</h2><Link className="more" href="/services/">All services <Arrow /></Link></div>
          <div className="cat">
            {CAPABILITIES.map((c) => (
              <div key={c.id} className="cat-group">
                <div><h3>{c.title}</h3><p>{c.line}</p></div>
                <ul role="list">
                  {c.services.map((slug) => { const s = serviceBySlug(slug)!; return <li key={slug}><Link href={`/services/${slug}/`} data-event="service_cta_click" data-label={slug}><ServiceIcon slug={slug} capability={c.n} /><b>{s.name}</b><span>{shortLine(slug)}</span><small>{s.priceFrom ? `From ${inr(s.priceFrom)}` : 'Quoted per project'}</small></Link></li>; })}
                  {c.link && <li><a href={c.link.href}><ServiceIcon slug="technology-consulting" capability={c.n} /><b>{c.link.label}</b><small>Quoted per project</small></a></li>}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className="section tone-grey" id="prices" aria-labelledby="price-h">
        <div className="wrap">
          <div className="hm-head hm-head--mid"><h2 id="price-h" data-rv>Clear starting prices</h2><p>Your exact price is fixed in a written scope before work begins.</p></div>
          <ul className="plans" role="list">
            {PLANS.map((o) => {
              const s = serviceBySlug(o.slug)!;
              return (
                <li key={o.slug}>
                  <h3>{o.title}</h3>
                  <p className="plan-price"><small>from</small> {inr(o.price)}</p>
                  <ul className="ticks" role="list">{s.deliverables.slice(0, 5).map((d) => <li key={d}><Tick />{d}</li>)}</ul>
                  <Link className="btn btn--light" href={`/contact/?service=${encodeURIComponent(s.name)}`} data-quote data-event="service_cta_click" data-label={`${o.slug}:home`}>Get a quote</Link>
                </li>
              );
            })}
          </ul>
          <p className="hm-cap">AI, automation, cloud, security, marketing and consulting are quoted per project.</p>
        </div>
      </section>

      {/* Our own products */}
      <section className="section tone-white" id="built" aria-labelledby="built-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="built-h" data-rv>Software we built ourselves</h2><p>{PRODUCTS_NOTE}</p></div>
          <ul className="cards3" role="list" data-scroll="through">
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

      {/* Process */}
      <section className="section tone-white" id="process" aria-labelledby="process-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="process-h" data-rv>How a project runs</h2><p>Six stages. Each ends in something you can see, use or approve.</p></div>
          <ProcessSteps />
        </div>
      </section>

      {/* Why */}
      <section className="section tone-grey" aria-labelledby="why-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="why-h" data-rv>Why work with Planorah</h2><p>Led by its founder, {FOUNDER.name}. The people who scope your project are the people who build it.</p></div>
          <ul className="why" role="list">{WHY.map((w, i) => <li key={w.title} data-rv style={v({ '--d': i % 3 })}><h3>{w.title}</h3><p>{w.text}</p></li>)}</ul>
        </div>
      </section>

      {/* Which service: four questions */}
      <section className="section tone-white" id="assessment" aria-labelledby="assess-h">
        <div className="wrap assess">
          <div className="assess-intro">
            <h2 id="assess-h" data-rv>Not sure what you need?</h2>
            <p className="lead muted">Answer four questions and get a recommendation for where to start. No contact details needed.</p>
            <noscript><p style={{ marginTop: 24 }}>This tool needs JavaScript. You can also <Link href="/contact/">tell us about your business directly</Link>.</p></noscript>
          </div>
          <Assessment />
        </div>
      </section>

      {/* Questions */}
      <section className="section tone-grey" aria-labelledby="faq-h">
        <div className="wrap hm-faq">
          <div className="hm-head hm-head--mid"><h2 id="faq-h" data-rv>Questions before you start</h2></div>
          <Faq items={FAQ} open={-1} />
        </div>
      </section>

      {/* Get a quote */}
      <section className="section tone-teal close" id="start" data-zone="close" aria-labelledby="close-h">
        <div className="wrap close-in">
          <div>
            <h2 id="close-h" data-rv>Where does your business still run on paper?</h2>
            <p className="lead">We read every enquiry ourselves and reply with questions, or with a written scope and a fixed price.</p>
            <ul className="contact-lines" role="list">
              <li><a href={PHONE_HREF}><b>Phone</b><span>{PHONE}</span></a></li>
              <li><a href={WA_DISCUSS} target="_blank" rel="noopener"><b>WhatsApp</b><span>Start a conversation</span></a></li>
              <li><a href={`mailto:${EMAIL}`}><b>Email</b><span>{EMAIL}</span></a></li>
            </ul>
          </div>
          <div className="close-form"><h3>Project inquiry</h3><InquiryForm zone="home_close" compact /></div>
        </div>
      </section>
    </>
  );
}
