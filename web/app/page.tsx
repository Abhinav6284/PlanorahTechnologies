import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Assessment from '@/components/Assessment';
import Faq from '@/components/Faq';
import InquiryForm from '@/components/InquiryForm';
import FlutedLight from '@/components/home/FlutedLight';
import StageScript from '@/components/home/StageScript';
import Wall from '@/components/home/Wall';
import LoopFilm from '@/components/home/LoopFilm';
import IntroFilm from '@/components/IntroFilm';
import { DEMOS } from '@/components/home/Demos';
import { ProcessSteps } from '@/components/Blocks';
import { Screen } from '@/components/Pic';
import { Arrow, Tick } from '@/components/Icons';
import { PRODUCTS, PRODUCTS_NOTE, FOUNDER } from '@/lib/content/products';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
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
const HEADLINE = ['We build the', 'technology your', 'business runs on.'];
const v = (o: Record<string, string | number>) => o as CSSProperties;

export default function Home() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />

      {/* Hero: orange light through fluted glass */}
      <section className="hx-hero" data-scroll="leave" data-zone="hero" aria-labelledby="hero-h">
        <FlutedLight />
        <div className="wrap hx-hero-in">
          <h1 id="hero-h" className="hx-d hx-h1">{HEADLINE.map((l, i) => <span key={l}><span style={v({ '--l': i })}>{l}</span></span>)}</h1>
          <p className="hx-lead">Websites, business software, AI agents, automation, cloud, security and marketing. Designed, built and looked after by one team in Ludhiana.</p>
          <div className="hx-acts">
            <Link className="btn" href="/contact/" data-quote data-event="hero_cta_click" data-label="primary">Get a quote</Link>
            <a className="btn hx-ghost" href="#disciplines" data-event="hero_cta_click" data-label="secondary">See what we build</a>
          </div>
        </div>
        <nav className="wrap hx-index" aria-label="What we do">
          {CAPABILITIES.map((c) => <a key={c.id} href={`#d-${c.id}`}>{c.short}</a>)}
        </nav>
      </section>

      {/* Every service, drifting past the light */}
      <Wall title={`${ALL_ITEMS.length} services. Eight disciplines. One team.`} text="From a landing page to a fine-tuned language model. The people who scope it also build it and support it." />

      {/* The eight disciplines: pinned on large screens, each with a demo that plays as you scroll */}
      <section className="hx-stage" id="disciplines" data-scroll="pin" aria-labelledby="stage-h">
        <h2 id="stage-h" className="vh">What we build</h2>
        <div className="hx-pin">
          <nav className="wrap hx-rail" aria-label="Disciplines">
            <ol role="list">{CAPABILITIES.map((c, i) => <li key={c.id} style={v({ '--i': i })}><a href={`#d-${c.id}`}>{c.short}</a><i aria-hidden="true" /></li>)}</ol>
          </nav>
          <div className="wrap hx-panels">
            {CAPABILITIES.map((c, i) => (
              <article key={c.id} id={`d-${c.id}`} className="hx-panel" style={v({ '--i': i })} aria-labelledby={`d-${c.id}-h`}>
                <div className="hx-ptext">
                  <h3 id={`d-${c.id}-h`} className="hx-d">{c.title}</h3>
                  <p className="hx-pline">{c.line}</p>
                  <ul className="hx-items" role="list">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="hx-plinks">
                    {c.services.map((slug) => <Link key={slug} href={`/services/${slug}/`} data-event="service_cta_click" data-label={`${slug}:stage`}>{serviceBySlug(slug)!.name} <Arrow /></Link>)}
                    {c.link && <a href={c.link.href}>{c.link.label} <Arrow /></a>}
                  </p>
                </div>
                <div className="hx-pdemo" data-scroll="enter">{DEMOS[c.id]}</div>
              </article>
            ))}
          </div>
        </div>
        <StageScript />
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

      {/* Process */}
      <section className="section tone-white" id="process" aria-labelledby="process-h">
        <div className="wrap">
          <div className="hm-head"><h2 id="process-h" data-rv>How a project runs</h2><p>Six stages. Each ends in something you can see, use or approve.</p></div>
          <ProcessSteps />
        </div>
      </section>

      {/* Why, with the brand film */}
      <section className="section tone-grey" aria-labelledby="why-h">
        <div className="wrap">
          <div className="hm-why" data-scroll="enter">
            <div>
              <h2 id="why-h" data-rv>Why work with Planorah</h2>
              <p className="lead muted">Led by its founder, {FOUNDER.name}. The people who scope your project are the people who build it.</p>
            </div>
            <div className="film"><IntroFilm /></div>
          </div>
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

      {/* Get a quote, back in the light */}
      <section className="hx-close" id="start" data-zone="close" aria-labelledby="close-h">
        <LoopFilm src="/assets/video/dusk-loop.mp4" poster="/assets/video/dusk-poster.webp" />
        <div className="wrap hx-close-in">
          <div className="hx-close-head">
            <h2 id="close-h" className="hx-d hx-h1">Tell us what you want built.</h2>
            <p className="hx-lead">We read every enquiry ourselves and reply with questions, or with a written scope and a fixed price.</p>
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
