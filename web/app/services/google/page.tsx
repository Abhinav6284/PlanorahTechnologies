import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/services/google/",
  "title": "Google Business Profile & Local SEO, Ludhiana | Planorah",
  "description": "Get found on Google Maps and Search across Punjab: Business Profile set up and verified, local SEO, Search Console, Analytics 4 and Workspace email on your domain.",
  "service": {
    "name": "Google Business Profile & local SEO"
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/smartphone-with-navigation-map-app-480.webp", { as: 'image', imageSrcSet: "/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Services", "href": "/services/"}]} current="Google presence" path="/services/google/" />
        <h1 data-in="">Your business, correct on Google.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">We create and verify your Business Profile, put the map pin on the door customers actually walk through, connect Search Console and Analytics 4, and move your email to Google Workspace on your own domain.</p>
          <div className="acts">
            <Link className="btn" href="/contact/?service=Google">Get a quote on WhatsApp <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/work/">See our work</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Where most customers find you first: a map on a phone.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">What we set up</h2>
          <div className="prose" data-in="">
            <p>Most local searches end on a Google listing, not on a website. Someone types your trade and their area, taps the first result that looks open and nearby, and calls the number shown. If that listing has the wrong pin, last year’s hours or a category nobody searches for, the search still happens — it just ends somewhere else.</p>
            <p>So we start with the listing and work outwards. The Business Profile that customers see on Search and Maps gets created or claimed, verified, and filled in completely. Then the measurement side — Search Console and Google Analytics 4 — goes on your website so you can see which searches brought people and what they did next. Then Google Workspace, so replies come from you@yourcompany.com instead of a free address that makes a real company look temporary.</p>
            <p>We are also clear about the line between what we control and what Google controls. We control accuracy and completeness: name, categories, hours, service areas, photos, products, posts and how quickly reviews get answered. Google controls who appears where, and it changes that on its own schedule. Nobody can buy or promise a position. A verified, complete, consistently updated profile is the part you can actually influence — and it is the part most businesses never finish.</p>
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
            <li data-in="">Business Profile created or claimed, then taken through whichever verification Google asks for</li>
            <li data-in="">Map pin moved to your actual entrance, with service areas set if you travel to customers</li>
            <li data-in="">Primary and secondary categories chosen from what people search for, not what sounds impressive</li>
            <li data-in="">Hours, holiday hours, phone, website and booking links, attributes, photos, logo and a products list</li>
            <li data-in="">Duplicate and unclaimed listings found and merged, so two versions of you stop competing</li>
            <li data-in="">Search Console and Analytics 4 connected, with events for calls, directions and form submissions</li>
            <li data-in="">Workspace mailboxes on your own domain plus LocalBusiness schema on your site, so the name, address and phone match everywhere</li>
          </ul>
          <div className="glance" data-in="">
            <h3>At a glance</h3>
            <dl className="facts">
              <div>
                <dt>Typical price</dt>
                <dd>₹15,000 – ₹45,000</dd>
              </div>
              <div>
                <dt>Setup time</dt>
                <dd>1–3 weeks</dd>
              </div>
              <div>
                <dt>Verification</dt>
                <dd>2–14 days, Google’s pace</dd>
              </div>
              <div>
                <dt>Workspace licence</dt>
                <dd>Billed by Google</dd>
              </div>
              <div>
                <dt>Handover</dt>
                <dd>All accounts in your name</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/?service=Google">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">The listing, the numbers, the email.</h2>
          <p data-in="">These are usually bought from three different people and never quite line up. Set up together, they agree with each other and with your website.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Business Profile & Maps</h3>
            <p>Claim, verify, and fill in every field Google offers — categories, hours, service areas, attributes, photos and products. We check the pin against a real address on the map, merge duplicate listings, and set up a routine for posts and for replying to every review, good or bad, within a couple of days.</p>
            <p className="uses">Verification, map pin, categories, reviews</p>
            <img className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Search Console & Analytics</h3>
            <p>Search Console verified on your domain with the sitemap submitted, so you can see the queries you appear for and any page Google cannot index. Analytics 4 goes on next, with conversion events for calls, direction requests and form submissions — the actions worth counting, not raw visits.</p>
            <p className="uses">Search Console, GA4, events, sitemap</p>
            <img className="ph-mono" src="/assets/img/ludhiana-skyline.jpg" width="1920" height="1315" alt="Rooftops of Ludhiana under a cloudy sky" loading="lazy" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Workspace email & domain</h3>
            <p>Mailboxes on your own domain, groups like accounts@ and support@, shared Drive folders, and old mail imported so nothing is left behind. DNS is the part people get wrong: we set MX, SPF, DKIM and DMARC properly, then test delivery in both directions before you switch.</p>
            <p className="uses">Workspace, DNS and MX, SPF and DKIM, migration</p>
            <img className="ph-mono" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <h2 className="bar-h" data-in="">Verification starts on day one.</h2>
        <p className="lead" data-in="" style={{"margin": "-32px 0 56px"}}>Google sets the pace on verification, so we begin it immediately and do everything else while it runs. Three weeks end to end for most businesses.</p>
        <ol className="bar">
          <li style={{"flexGrow": "2"}}><div className="bar-seg">Days 1–2</div><h3>Audit & access</h3><p>First, we search Google the way your customer would, find every listing carrying your name, and get owner access to the right one.</p></li>
          <li style={{"flexGrow": "8"}}><div className="bar-seg">Days 2–10</div><h3>Verify & fill in</h3><p>Then verification is requested. While it runs, we write the description, pick categories, set hours and prepare photos.</p></li>
          <li style={{"flexGrow": "5"}}><div className="bar-seg">Week 2</div><h3>Measurement & email</h3><p>Next, Search Console, Analytics 4 and conversion events go on the site. Workspace mailboxes, DNS and mail migration happen the same week.</p></li>
          <li style={{"flexGrow": "5"}}><div className="bar-seg">Week 3</div><h3>Handover & first month</h3><p>Last, ownership moves to your Google account with us as a manager, plus a one-page guide and 30 days of fixes on us.</p></li>
        </ol>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="qa-wrap">
          <div className="qh" data-in="">
            <h2>The ones worth asking first.</h2>
            <p>Ask anything else on <a className="lnk" href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a> or read the <Link className="lnk" href="/faq/">full FAQ</Link>.</p>
          </div>
          <div className="qs">
            <Faq items={[
              {
                "q": "How long does Google verification take?",
                "a": "Between two days and two weeks, and it is not ours to control. Video verification is usually the fastest — a short recording of your premises, signage and equipment. Postcard verification is the slowest and occasionally has to be requested a second time. We start it on day one precisely because it is the one step nobody can speed up, and we keep working on everything else while it runs."
              },
              {
                "q": "Can you get us to the top of Google?",
                "a": "No, and neither can anyone who tells you they can. Google decides ranking, it weighs distance from the person searching, and it changes how it works several times a year. What we can do is make your listing verified, complete, correctly categorised and consistent with your website — the information Google actually reads. That improves how often you appear and how much a person learns when you do. It is not a promised position, and we will not sell it as one."
              },
              {
                "q": "Can you remove a bad review?",
                "a": "Only Google can, and only when a review breaks its policies — spam, a competitor, abuse, or a review of a business you are not. We will report those and tell you honestly when one does not qualify. For genuine complaints the answer is a reply, not a deletion: a short, specific, unemotional response within a day or two. Everyone reading the listing sees how you handle a bad week, and that is usually worth more than the star it cost you."
              },
              {
                "q": "Who owns the accounts afterwards?",
                "a": "You do, without exception. The Business Profile, Search Console, Analytics and the Workspace admin console all sit in your Google account, and we are added as a manager or delegated admin. If you stop working with us you remove our access in a minute and nothing breaks, nothing is held back, and no login has to be bought from us. We have seen too many businesses locked out of a listing an ex-agency still owns."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Find out what Google shows for you today.</h2>
        <div className="close-low">
          <p data-in="">Send us your business name, city and website. We will check what is already listed under your name and reply with what is missing or wrong — whether or not you hire us for the fix.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/?service=Google">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href="mailto:planorahtechnologies@gmail.com">Email us instead</a>
          </div>
        </div>
      </section>
    </>
  );
}
