import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';

const info: PageInfo = {
  "path": "/services/",
  "title": "Software Development Services in Ludhiana, Punjab | Planorah",
  "description": "Website design, app development, CRM and custom software, TV apps, Google Business Profile and integrations for Punjab businesses — one studio in Ludhiana."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp", { as: 'image', imageSrcSet: "/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="Services" path="/services/" />
        <h1 data-in="">What we build, and what it costs.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Six services, one studio. Each one is quoted against a written scope, shipped on a date you agreed to, and handed over in full.</p>
          <p style={{"marginBottom": "32px"}}>Code, accounts and all. Most projects use two or three of these together, and that is still one quote and one team.</p>
          <div className="acts">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/process/">See how we work</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg" width="1600" height="1067" alt="A hand holding a phone showing a folder of apps" srcSet="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Apps on a phone.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">Pick the closest. We scope the rest.</h2>
          <p data-in="">You do not need to know which of these your project is. Describe the problem and we will tell you what it takes to solve it, including the parts you had not thought of yet.</p>
        </div>
        <div className="svc">
          <Link href="/services/websites/" data-in=""><h3>Websites & landing pages</h3><p>Marketing sites, product catalogues and campaign pages, built mobile-first and wired to a CMS your own team edits without calling us. Page speed, structured data and sitemaps are part of the build, not a fix we sell you six months later.<span className="uses">Next.js, CMS, SEO, hosting</span></p><img className="ph-mono" src="/assets/img/ludhiana-skyline.jpg" width="1920" height="1315" alt="Rooftops of Ludhiana under a cloudy sky" loading="lazy" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /></Link>
          <Link href="/services/crm/" data-in=""><h3>CRM & custom software</h3><p>Leads, pipelines, quotations, billing, inventory and reporting, shaped around how your team already works instead of a rented template you bend towards. Role-based access, so a branch manager and an accountant open the same system and see different screens.<span className="uses">Pipelines, billing, roles, reports</span></p><img className="ph-mono" src="/assets/img/student-with-computer.jpg" width="1600" height="1200" alt="A student working on a laptop in a classroom" loading="lazy" srcSet="/assets/img/student-with-computer-480.webp 480w, /assets/img/student-with-computer-800.webp 800w, /assets/img/student-with-computer-1200.webp 1200w, /assets/img/student-with-computer.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /></Link>
          <Link href="/services/mobile/" data-in=""><h3>Mobile apps</h3><p>One codebase for both stores, with native modules where the platform actually demands them. We handle design, push notifications, offline behaviour, signing keys, store listings and the review process, then transfer the developer accounts to your name.<span className="uses">iOS, Android, store release</span></p><img className="ph-mono" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /></Link>
          <Link href="/services/tv/" data-in=""><h3>TV & living-room apps</h3><p>The ten-foot screen is its own discipline — the only input is a remote, and focus order is the entire interface. We build and submit for Apple TV, Android TV, Fire TV and LG webOS, including video playback, subscriptions and second-screen sign-in.<span className="uses">tvOS, Android TV, webOS</span></p><img className="ph-mono" src="/assets/img/smart-tv-on-lg.jpg" width="1600" height="1200" alt="An LG smart TV showing a web app on its screen" loading="lazy" srcSet="/assets/img/smart-tv-on-lg-480.webp 480w, /assets/img/smart-tv-on-lg-800.webp 800w, /assets/img/smart-tv-on-lg-1200.webp 1200w, /assets/img/smart-tv-on-lg.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /></Link>
          <Link href="/services/google/" data-in=""><h3>Google presence</h3><p>Business Profile, the Maps pin, opening hours, photos, reviews, Search visibility, Analytics and Workspace email — set up together so a customer searching your name finds one correct listing instead of three stale ones with the old address.<span className="uses">Business Profile, Maps, Workspace</span></p><img className="ph-mono" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" loading="lazy" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /></Link>
          <Link href="/services/integrations/" data-in=""><h3>Integrations & automation</h3><p>Payment gateways, WhatsApp Business API, accounting exports, ERP and courier APIs connected properly, with retries and error handling that a person will actually see. One order stops being typed into three systems by three people.<span className="uses">Payments, WhatsApp API, ERP</span></p><img className="ph-mono" src="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg" width="1600" height="1205" alt="A card payment terminal at a supermarket checkout" loading="lazy" srcSet="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp 480w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-800.webp 800w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-1200.webp 1200w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /></Link>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="four-h">
          <h2 data-in="">The same four things, whatever we build.</h2>
          <p data-in="">A five-page website and a CRM running six branches are very different jobs. These four do not change between them, and they are not line items you pay extra for.</p>
        </div>
        <div className="four">
          <div data-in="">
            <p className="fig">Fixed</p>
            <p>A written scope first, then one price against it. If we misjudged the work, we absorb it — that is what fixed means.</p>
          </div>
          <div data-in="">
            <p className="fig">Weekly</p>
            <p>A working build on a live link every week from week one. You test real software on your own phone, not screenshots in a deck.</p>
          </div>
          <div data-in="">
            <p className="fig">100%</p>
            <p>Source code, repositories, hosting, domains and store accounts transferred to your name at launch. Nothing stays locked to us.</p>
          </div>
          <div data-in="">
            <p className="fig">30 days</p>
            <p>Anything broken in the first month after go-live is fixed at no cost. Support after that is a plan you choose, never an automatic renewal.</p>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">How we price a project.</h2>
          <p data-in="">Most quotes go wrong in the same place: nobody wrote down what finished means.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>How we scope a project</h3>
            <p>Before we price anything, we turn your requirement into a scope document — the screens, the user roles, the platforms we ship to, the systems it has to talk to, and the things that are deliberately not in this phase. It takes about a day and it costs you nothing.</p>
            <p className="uses">About a day, free</p>
          </div>
          <div className="kind" data-in="">
            <h3>Why the price is fixed</h3>
            <p>An hourly rate makes our inefficiency your bill. We would rather do the thinking first and commit to a number. Once you approve the scope, the price and the launch date are locked. If we underestimated the build, that is ours to absorb. If you want something that was never in the scope, we quote it separately and you decide — nothing gets added quietly and nothing appears on an invoice you have not seen.</p>
            <p className="uses">Price and date locked</p>
          </div>
          <div className="kind" data-in="">
            <h3>No open-ended discovery</h3>
            <p>We do not sell a paid discovery phase that ends in a slide deck. Scoping is a WhatsApp thread and one call, usually under an hour. If a project is genuinely too large to price in one go, we split it into phases and quote the first one only, so you see working software before you commit to the rest of it.</p>
            <p className="uses">One thread, one call</p>
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="big">
          <div className="bh" data-in="">
            <h2>What we need to quote.</h2>
            <p>Four things. A paragraph is enough for each.</p>
          </div>
          <ul>
            <li data-in="">A paragraph about the problem, not a specification. What should it do, and who uses it.</li>
            <li data-in="">The screens that matter to you, if you already know — web, phone, TV, in-store.</li>
            <li data-in="">Anything it has to connect to: Tally, an ERP, a payment gateway, an existing database.</li>
            <li data-in="">The date you are working towards, and whether that date can move.</li>
          </ul>
          <div className="glance" data-in="">
            <h3>How an engagement runs</h3>
            <dl className="facts">
              <div>
                <dt>Typical timeline</dt>
                <dd>4–6 weeks</dd>
              </div>
              <div>
                <dt>Quote turnaround</dt>
                <dd>1 working day</dd>
              </div>
              <div>
                <dt>Scope document</dt>
                <dd>Free</dd>
              </div>
              <div>
                <dt>What you own</dt>
                <dd>All of it</dd>
              </div>
              <div>
                <dt>Support after launch</dt>
                <dd>30 days free</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/">Get a fixed quote <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Send the requirement. Get the price tomorrow.</h2>
        <div className="close-low">
          <p data-in="">One message describing the problem is enough to begin. We reply with the questions that actually change the estimate, then a written scope and a fixed quote — usually inside one working day.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/work/">See what we have shipped</Link>
          </div>
        </div>
      </section>
    </>
  );
}
