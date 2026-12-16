import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import FlutedLight from '@/components/home/FlutedLight';
import { Words } from '@/components/Blocks';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';

const info: PageInfo = {
  "path": "/insights/website-or-mobile-app/",
  "title": "Website or Mobile App: What Does Your Business Need First?",
  "description": "Should your Punjab business build a website or an Android and iOS app first? Costs, timelines and a simple checklist to decide, from a studio that builds both.",
  "image": "/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg",
  "article": {
    "headline": "Website or mobile app: what does your business need first?",
    "date": "2026-11-19",
    "section": "Apps",
    "keywords": "website vs mobile app, app development Punjab, mobile app cost India, PWA",
    "words": 852
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp", { as: 'image', imageSrcSet: "/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph hx-top" data-field="or" data-in-group="" data-scroll="leave">
        <FlutedLight fx={0.8} fy={0.8} />
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Insights", "href": "/insights/"}]} current="Website or app" path="/insights/website-or-mobile-app/" />
        <h1><Words text="Website or mobile app: what does your business need first?" /></h1>
        <div className="ph-body" data-in="">
          <p className="lead">An app sounds bigger, but for most businesses a website comes first. Here is how to tell which one yours needs, with real costs and a five-question checklist.</p>
          <p className="post-meta"><span>Planorah Technologies</span><span>19 November 2026</span><span>6 min read</span></p>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" src="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg" width="1600" height="1067" alt="A hand holding a phone showing a folder of apps" srcSet="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>An app earns its place on the home screen only if people come back.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="post" data-scroll="read">
          <nav className="toc" aria-label="On this page">
            <p>On this page</p>
            <a href="#difference">The real difference</a>
            <a href="#compare">Side by side</a>
            <a href="#website-first">When a website is the right start</a>
            <a href="#app-first">When an app is worth it</a>
            <a href="#middle">The middle ground: a web app</a>
            <a href="#checklist">A five-question checklist</a>
            <a href="#questions">Common questions</a>
          </nav>
          <article className="post-body">
            <h2 id="difference">The real difference</h2>
            <p>A <strong>website</strong> is how new customers find you. Anyone can open it from a Google search, a WhatsApp link or your Instagram bio, on any phone, without installing anything.</p>
            <p>An <strong>app</strong> is how existing customers come back. It lives on their home screen, can send them notifications, works when the signal drops, and makes repeat orders a two-tap job. But nobody installs an app from a business they have not heard of.</p>
            <p>So the question is less “which is better” and more “which problem do you have right now: being found, or being used again and again?”</p>
            <h2 id="compare">Side by side</h2>
            <div className="tbl">
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>Website</th>
                    <th>Mobile app (Android & iOS)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Found on Google</strong></td>
                    <td>Yes, the main way new customers arrive</td>
                    <td>Only through the app stores</td>
                  </tr>
                  <tr>
                    <td><strong>Needs installing</strong></td>
                    <td>No</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td><strong>Notifications</strong></td>
                    <td>Limited</td>
                    <td>Yes: offers, order updates, reminders</td>
                  </tr>
                  <tr>
                    <td><strong>Works offline</strong></td>
                    <td>Mostly not</td>
                    <td>Yes, when built for it</td>
                  </tr>
                  <tr>
                    <td><strong>Typical cost with Planorah</strong></td>
                    <td>From ₹15,000</td>
                    <td>From ₹50,000</td>
                  </tr>
                  <tr>
                    <td><strong>Typical time</strong></td>
                    <td>3 – 5 weeks</td>
                    <td>6 – 10 weeks</td>
                  </tr>
                  <tr>
                    <td><strong>Running costs</strong></td>
                    <td>Domain and hosting, often under ₹2,000 a month</td>
                    <td>Store accounts, servers and updates for new phone versions</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h2 id="website-first">When a website is the right start</h2>
            <p>Start with a website and a <Link href="/insights/google-maps-business-profile-punjab/">Google Business Profile</Link> if any of these sound like you:</p>
            <ul>
              <li>Most of your customers buy once, or a few times a year</li>
              <li>You need new customers more than you need repeat ones</li>
              <li>People need to see your products, prices or work before they call</li>
              <li>Your budget is closer to a website than to a two-platform app</li>
            </ul>
            <p>A showroom, a clinic, a coaching institute, a manufacturer selling to dealers, a wedding photographer: almost all of them are better served by a fast website and a strong Google listing first.</p>
            <h2 id="app-first">When an app is worth it</h2>
            <p>An app pays for itself when people use it often. Build one when:</p>
            <ul>
              <li>Customers order again and again: groceries, food, milk, medicines, spare parts for dealers</li>
              <li>Your own staff need it in the field: delivery riders, sales reps taking orders, technicians on visits</li>
              <li>It must work with a weak signal and sync later</li>
              <li>Notifications are central: appointment reminders, order status, offers to regular customers</li>
            </ul>
            <p>An app built for staff rather than customers is often the best value of all, because every one of them actually uses it every day. You can read more about <Link href="/services/mobile-app-development/">how we build Android and iOS apps</Link>.</p>
            <h2 id="middle">The middle ground: a web app</h2>
            <p>There is a third option. A <strong>progressive web app</strong> is a website that can be added to the home screen, opens full-screen like an app, and can work partly offline. It costs closer to a website, needs no app store approval, and is often the right first step for a business that wants app-like ordering without the full app budget. Later, the same back end can power a proper Android and iOS app.</p>
            <p className="callout"><b>A common order that works:</b> website and Google profile first, so customers can find you. Then, once you have regular customers, an app or web app so they keep coming back.</p>
            <h2 id="checklist">A five-question checklist</h2>
            <ol>
              <li>Do most customers find you through Google or word of mouth? <em>Website first.</em></li>
              <li>Will the same customers use it every week? <em>An app starts to make sense.</em></li>
              <li>Is it for your own staff in the field? <em>An app, usually.</em></li>
              <li>Is the budget tight? <em>Website or web app.</em></li>
              <li>Do you need it live within a month? <em>Website or web app.</em></li>
            </ol>
            <p>Still unsure? Send us a few lines about your business and who will use it. We will tell you which to build first, including when the answer is “neither yet, start with your Google listing”.</p>
            <h2 id="questions">Common questions</h2>
            <div className="qs">
              <Faq items={[
                {
                  "q": "Can one app work on both Android and iPhone?",
                  "a": "Yes. We build one codebase that runs on both, so you are not paying for two separate apps. Most customers in Punjab use Android, but building for both from the start usually costs little extra."
                },
                {
                  "q": "How long does Play Store and App Store approval take?",
                  "a": "Apple usually decides within a day or two. Google Play is often similar for an established account, but a brand-new developer account goes through extra checks and the first release can take a week or more."
                },
                {
                  "q": "Can I start with a website and add an app later?",
                  "a": "Yes, and it is often the best order. If the website is built on a proper back end, the app can reuse the same products, customers and orders instead of starting again."
                }
              ]} />
            </div>
            <div className="post-cta">
              <p>Not sure which to build first? Ask us.</p>
              <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
