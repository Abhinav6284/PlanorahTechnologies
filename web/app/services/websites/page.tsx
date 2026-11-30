import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/services/websites/",
  "title": "Website Design & Development in Ludhiana, Punjab | Planorah",
  "description": "Fast, mobile-first websites and online stores for businesses in Ludhiana and across Punjab. SEO built in, editable by your team, fixed quote in 48 hours.",
  "service": {
    "name": "Website design & development",
    "minPrice": 45000,
    "maxPrice": 180000
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/ludhiana-skyline-480.webp", { as: 'image', imageSrcSet: "/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Services", "href": "/services/"}]} current="Websites" path="/services/websites/" />
        <h1 data-in="">Websites that load fast and stay yours.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Marketing sites, online stores and campaign pages — mobile-first, editable by your own team, and wired to search and analytics before they go live.</p>
          <div className="acts">
            <Link className="btn" href="/contact/?service=Website">Get a fixed quote <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/work/">See recent work</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/ludhiana-skyline.jpg" width="1920" height="1315" alt="Flat rooftops of Ludhiana stretching to the horizon under a cloudy sky" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Rooftops of Ludhiana, 2021. Where most sites get opened: a mid-range phone, on 4G.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">What we build</h2>
          <div className="prose" data-in="">
            <p>Most business websites are slow because nobody was watching. We build in Next.js, render pages ahead of time wherever the content allows, and keep the JavaScript that reaches the phone as small as the design permits. The site should open in a second or two on a mid-range Android over 4G — not only on a laptop sitting next to the office router.</p>
            <p>Content lives in a headless CMS, so your team edits text, images, pages, products and posts from a browser without calling us. We shape the fields around your content rather than handing over one blank rich-text box: a product has a price, a spec sheet and a gallery, a case study has a client type and a result. Layouts stay intact no matter who is editing.</p>
            <p>Search and speed are part of the build, not a later phase. Every page gets a real title and description, schema markup where it applies — LocalBusiness, Product, FAQ, Article — a generated sitemap, a sensible robots file and clean internal links. Images are converted and sized at build time so Core Web Vitals still pass a month after launch. Where you sell online, checkout, payments and stock sit on the same stack instead of on a second platform that disagrees with the first.</p>
          </div>
          <aside className="side" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" loading="lazy" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>Developers working through a build together.</figcaption>
            </figure>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="bk" id="included" data-in-group="">
        <div className="big">
          <div className="bh" data-in="">
            <h2>What’s included</h2>
          </div>
          <ul>
            <li data-in="">Design and build of every page, mobile-first, on a live preview link you can open at any point in the project</li>
            <li data-in="">A headless CMS with fields shaped to your content, plus a handover session for whoever will actually be editing</li>
            <li data-in="">Technical SEO — titles, meta descriptions, schema markup, XML sitemap, robots.txt and redirects from every old URL</li>
            <li data-in="">Image optimisation, font loading and caching tuned until Core Web Vitals pass on mobile, measured not assumed</li>
            <li data-in="">Hosting, domain and SSL set up in your own accounts, with deploys running from your own repository</li>
            <li data-in="">Google Analytics 4 and Search Console connected and verified, tracking the handful of events that matter to you</li>
            <li data-in="">Thirty days of fixes after launch, then the whole thing is yours — code, content, accounts and all</li>
          </ul>
          <div className="glance" data-in="">
            <h3>At a glance</h3>
            <dl className="facts">
              <div>
                <dt>Platforms</dt>
                <dd>Web · PWA</dd>
              </div>
              <div>
                <dt>Typical timeline</dt>
                <dd>3–5 weeks</dd>
              </div>
              <div>
                <dt>Starting from</dt>
                <dd>₹45,000 – ₹1,80,000</dd>
              </div>
              <div>
                <dt>You receive</dt>
                <dd>Code, CMS, accounts</dd>
              </div>
              <div>
                <dt>Support</dt>
                <dd>30 days of fixes</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/?service=Website">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">Three kinds of site, one way of building.</h2>
          <p data-in="">Nearly every enquiry lands in one of these. The stack, the CMS and the handover stay the same either way — only the scope moves.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Marketing sites</h3>
            <p>The site most companies actually need: what you do, who it is for, proof that it works, and an obvious way to get in touch. Five to fifteen pages, a blog if you will keep it fed, and a CMS behind all of it.</p>
            <p className="uses">Next.js, headless CMS, blog, schema</p>
            <img className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>E-commerce</h3>
            <p>Catalogue, cart, checkout and stock, with Razorpay or Stripe handling payments and order updates going out over WhatsApp or email. One codebase, one place to log in, no second platform to reconcile.</p>
            <p className="uses">Catalogue, payments, stock, orders</p>
            <img className="ph-mono" src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A programmer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Landing pages & campaigns</h3>
            <p>Single-purpose pages for an ad campaign, a product launch or a trade show — built in days, with the form, the thank-you step and conversion tracking wired to Analytics and the ad platform so you can tell which version paid for itself.</p>
            <p className="uses">Ads, forms, tracking, speed</p>
            <img className="ph-mono" src="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg" width="1600" height="1067" alt="A hand holding a phone showing a folder of apps" loading="lazy" srcSet="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <h2 className="bar-h" data-in="">From sitemap to go-live.</h2>
        <p className="lead" data-in="" style={{"margin": "-32px 0 56px"}}>You see the real site on a live link from the second week. Nothing about launch day should be a surprise.</p>
        <ol className="bar">
          <li style={{"flexGrow": "3"}}><div className="bar-seg">Days 1–3</div><h3>Sitemap and content</h3><p>First, every page listed, what it has to say, and who writes it. Missing copy is the usual reason a site slips.</p></li>
          <li style={{"flexGrow": "7"}}><div className="bar-seg">Week 1–2</div><h3>Design, page by page</h3><p>Then clickable screens for the home page and each template, reviewed on a phone before a line is coded.</p></li>
          <li style={{"flexGrow": "10"}}><div className="bar-seg">Week 2–4</div><h3>Build and load content</h3><p>Next, pages, CMS and integrations, deployed to a preview link that updates every time we push.</p></li>
          <li style={{"flexGrow": "7"}}><div className="bar-seg">Week 4–5</div><h3>Launch and measure</h3><p>Last, DNS switch, redirects from the old URLs, Search Console and Analytics — then 30 days of fixes.</p></li>
        </ol>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="qa-wrap">
          <div className="qh" data-in="">
            <h2>The ones we get most.</h2>
            <p>Ask anything else on <a className="lnk" href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a> or read the <Link className="lnk" href="/faq/">full FAQ</Link>.</p>
          </div>
          <div className="qs">
            <Faq items={[
              {
                "q": "How long does a website take?",
                "a": "Three to five weeks for most marketing sites, counted from the day the content is ready rather than the day we start. A single landing page is usually under a week. An online store with a large catalogue and payment integration runs six to eight. If a date matters — a launch, an exhibition, a funding round — say so at the quote stage and we will scope to fit it rather than discover the problem in week four."
              },
              {
                "q": "Can our own team update the site afterwards?",
                "a": "Yes, and that is the whole point of the CMS. Text, images, pages, blog posts, team members, products and prices are all editable from a browser with no developer involved. We shape the fields around your content so nothing can break a layout, run a handover session for whoever will be doing the editing, and leave a short written guide behind. If you would rather we handled updates, that is a separate arrangement — never a requirement."
              },
              {
                "q": "What does it cost to run every month?",
                "a": "Less than most people expect. Hosting a standard marketing site runs from nothing to roughly ₹1,500 a month depending on traffic. A domain is about ₹800 to ₹1,500 a year. A headless CMS is free at small volumes and around ₹1,000 to ₹4,000 a month once you have several editors. Everything sits in your own accounts, so you pay the providers directly at their published rates and there is no margin added by us."
              },
              {
                "q": "Do we own the code and the accounts?",
                "a": "Completely. The repository, the hosting, the domain, the CMS, the analytics — every account is created in your name or transferred to it at handover, along with the source code. We do not tie a site to a maintenance contract. If you decide next year to move to another studio, you can, and you will not need anything from us to do it."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Tell us what the site has to do.</h2>
        <div className="close-low">
          <p data-in="">A paragraph is enough — what you sell, who buys it, and what the current site gets wrong. You get a reply the same working day and a fixed quote within 48 hours.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/?service=Website">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href="mailto:planorahtechnologies@gmail.com">Email us instead</a>
          </div>
        </div>
      </section>
    </>
  );
}
