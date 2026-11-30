import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';

const info: PageInfo = {
  "path": "/blog/",
  "title": "Blog — Guides on Websites, Apps & Software for Punjab Businesses",
  "description": "Practical guides for business owners in Ludhiana and across Punjab: website costs, getting on Google Maps, choosing between a website and an app, and moving to a CRM."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/programmers-480.webp", { as: 'image', imageSrcSet: "/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="Blog" path="/blog/" />
        <h1 data-in="">Guides for businesses across Punjab.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Straight answers on what websites, apps and business software cost, how long they take, and what to ask before you pay anyone — written by the people who build them in Ludhiana.</p>
          <div className="acts">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/faq/">Read the FAQ</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Written by the people who build it.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="posts">
          <Link className="post-card" href="/blog/website-cost-ludhiana-punjab/" data-in=""><img src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A developer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><div>
            <p className="meta">Websites · 7 min read</p>
            <h2>How much does a website cost in Ludhiana and Punjab?</h2>
            <p>Real 2026 prices for a business website, an online store and a landing page, what changes the price, and what you keep paying after launch.</p>
            <span className="go">Read the guide <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span>
          </div></Link>
          <Link className="post-card" href="/blog/google-maps-business-profile-punjab/" data-in=""><img src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><div>
            <p className="meta">Google presence · 8 min read</p>
            <h2>How to get your business on Google Maps in Punjab</h2>
            <p>Create and verify your Google Business Profile, put the pin on your real door, and show up when nearby customers search.</p>
            <span className="go">Read the guide <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span>
          </div></Link>
          <Link className="post-card" href="/blog/website-or-mobile-app/" data-in=""><img src="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg" width="1600" height="1067" alt="A hand holding a phone showing a folder of apps" loading="lazy" srcSet="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><div>
            <p className="meta">Apps · 6 min read</p>
            <h2>Website or mobile app: what does your business need first?</h2>
            <p>Costs, timelines and a five-question checklist to decide which to build first — and when the answer is neither yet.</p>
            <span className="go">Read the guide <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span>
          </div></Link>
          <Link className="post-card" href="/blog/excel-tally-to-crm-guide/" data-in=""><img src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><div>
            <p className="meta">Business software · 7 min read</p>
            <h2>From Excel and Tally to a CRM: a practical guide</h2>
            <p>When to move off spreadsheets, how a CRM works alongside Tally, and how your old data is moved across without losing a record.</p>
            <span className="go">Read the guide <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span>
          </div></Link>
        </div>
      </section>
    </>
  );
}
