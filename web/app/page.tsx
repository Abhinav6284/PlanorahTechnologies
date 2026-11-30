import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import AskForm from '@/components/AskForm';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/",
  "title": "Website & App Development Company in Ludhiana, Punjab | Planorah",
  "description": "Planorah Technologies builds websites, Android and iOS apps, TV apps, CRM and custom software for businesses across Punjab. Fixed quote in 48 hours."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/programmers-480.webp", { as: 'image', imageSrcSet: "/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w", imageSizes: "100vw", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="hx" data-in-group="">
        <img className="hx-pic" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" fetchPriority="high" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="100vw" />
        <div className="hx-in">
          <h1 data-in="">Software made simple, built for every screen.</h1>
          <AskForm />
          <p className="hx-say" data-in="">Website, app and software development for businesses across Punjab, from one studio in Ludhiana. A fixed quote in 48 hours, everything handed over at launch.</p>
          <Link className="hx-proof" href="/work/" data-in=""><span className="stack"><img data-thumb="" loading="lazy" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="40px" /><img data-thumb="" loading="lazy" src="/assets/img/lg-smart-tv-web-browser.jpg" width="1600" height="1005" alt="" srcSet="/assets/img/lg-smart-tv-web-browser-480.webp 480w, /assets/img/lg-smart-tv-web-browser-800.webp 800w, /assets/img/lg-smart-tv-web-browser-1200.webp 1200w, /assets/img/lg-smart-tv-web-browser.jpg 1600w" sizes="40px" /><img data-thumb="" loading="lazy" src="/assets/img/doctor-reviews-patient-information-on-tablet-in.jpg" width="1600" height="1067" alt="" srcSet="/assets/img/doctor-reviews-patient-information-on-tablet-in-480.webp 480w, /assets/img/doctor-reviews-patient-information-on-tablet-in-800.webp 800w, /assets/img/doctor-reviews-patient-information-on-tablet-in-1200.webp 1200w, /assets/img/doctor-reviews-patient-information-on-tablet-in.jpg 1600w" sizes="40px" /></span><b>12 projects shipped</b><span className="hx-proof-t">Retail, healthcare, streaming, logistics, education and hospitality — each with a fixed quote and a full handover.</span></Link>
        </div>
      </section>
      <section className="pn intro" data-in-group="">
        <div className="intro-t">
          <p className="kick" data-in="">Planorah Technologies</p>
          <h2 data-in="">From first message to launch day.</h2>
          <p data-in="">One studio for the website, the app, the internal system and the Google listing — so nothing is left half-connected between three different vendors. You talk to the people who build it, in English, Hindi or Punjabi.</p>
          <Link className="btn btn-dark" href="/about/" data-in="">About the studio <span className="arr"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span></Link>
        </div>
        <figure className="intro-pic" data-in="">
          <img src="/assets/img/software-developer-at-work.jpg" width="1600" height="1200" alt="A software developer at work on a laptop in an office" loading="lazy" srcSet="/assets/img/software-developer-at-work-480.webp 480w, /assets/img/software-developer-at-work-800.webp 800w, /assets/img/software-developer-at-work-1200.webp 1200w, /assets/img/software-developer-at-work.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <div className="chips">
            <span><b>12</b>Projects shipped</span>
            <span><b>7</b>Platforms</span>
            <span><b>48 h</b>To a fixed quote</span>
          </div>
        </figure>
      </section>
      <section className="pn" id="services" data-in-group="">
        <div className="col-h">
          <h2 data-in="">Six services, <em>one studio.</em></h2>
          <p data-in="">Each service starts with a fixed quote and ends with the code, the hosting and every account in your name.</p>
        </div>
        <div className="collage">
          <Link className="pc pc-1" href="/services/websites/" data-in=""><img src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A programmer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><span className="pill">Explore <i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></span><span className="cap">Websites & landing pages</span></Link>
          <Link className="pc pc-2" href="/services/mobile/" data-in=""><img src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><span className="pill">Explore <i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></span><span className="cap">Web & mobile apps</span></Link>
          <Link className="pc pc-3" href="/services/crm/" data-in=""><img src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><span className="pill">Explore <i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></span><span className="cap">CRM & custom software</span></Link>
          <Link className="pc pc-4" href="/services/tv/" data-in=""><img src="/assets/img/lg-smart-tv-web-browser.jpg" width="1600" height="1005" alt="An LG smart TV running an app, with its on-screen keyboard open" loading="lazy" srcSet="/assets/img/lg-smart-tv-web-browser-480.webp 480w, /assets/img/lg-smart-tv-web-browser-800.webp 800w, /assets/img/lg-smart-tv-web-browser-1200.webp 1200w, /assets/img/lg-smart-tv-web-browser.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><span className="pill">Explore <i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></span><span className="cap">TV & living-room apps</span></Link>
          <Link className="pc pc-5" href="/services/integrations/" data-in=""><img src="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg" width="1600" height="1205" alt="A card payment terminal at a supermarket checkout" loading="lazy" srcSet="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp 480w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-800.webp 800w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-1200.webp 1200w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><span className="pill">Explore <i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></span><span className="cap">Integrations & automation</span></Link>
          <Link className="pc pc-6" href="/services/google/" data-in=""><img src="/assets/img/ludhiana-skyline.jpg" width="1600" height="1096" alt="Rooftops of Ludhiana under a cloudy sky" loading="lazy" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><span className="pill">Explore <i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></span><span className="cap">Google presence</span></Link>
        </div>
      </section>
      <section className="pn dark" data-in-group="">
        <svg className="blob" viewBox="0 0 400 400" aria-hidden="true"><circle cx="120" cy="120" r="92"></circle><circle cx="280" cy="120" r="92"></circle><circle cx="200" cy="270" r="92"></circle><rect x="120" y="96" width="160" height="48"></rect><rect x="146" y="150" width="48" height="140" transform="rotate(-30 170 220)"></rect><rect x="206" y="150" width="48" height="140" transform="rotate(30 230 220)"></rect></svg>
        <h2 data-in="">A small team, a fixed price, and everything in your name.</h2>
        <div className="dark-row">
          <figure data-in="">
            <img src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together" loading="lazy" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            <figcaption>The people who scope it build it</figcaption>
          </figure>
          <figure data-in="">
            <img src="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg" width="1600" height="1067" alt="A hand holding a phone showing a folder of apps" loading="lazy" srcSet="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            <figcaption>A live build on your phone, every week</figcaption>
          </figure>
          <figure data-in="">
            <img src="/assets/img/delivery-driver-delivering-takeout.jpg" width="1600" height="1067" alt="Illustration of an order placed on a phone and a rider out for delivery" loading="lazy" srcSet="/assets/img/delivery-driver-delivering-takeout-480.webp 480w, /assets/img/delivery-driver-delivering-takeout-800.webp 800w, /assets/img/delivery-driver-delivering-takeout-1200.webp 1200w, /assets/img/delivery-driver-delivering-takeout.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            <figcaption>Launched, and 30 days of fixes on us</figcaption>
          </figure>
        </div>
      </section>
      <section className="pn steps-pn" id="process" data-in-group="">
        <figure className="steps-pic" data-in="">
          <img src="/assets/img/student-with-computer.jpg" width="1600" height="1200" alt="A person working through a build on a laptop" loading="lazy" srcSet="/assets/img/student-with-computer-480.webp 480w, /assets/img/student-with-computer-800.webp 800w, /assets/img/student-with-computer-1200.webp 1200w, /assets/img/student-with-computer.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
        </figure>
        <div className="steps-t">
          <h2 data-in="">Four simple steps from message to launch.</h2>
          <p data-in="">You know the scope, the price and the launch date before we write a line of code.</p>
          <ol>
            <li data-in=""><span>01</span><div>
              <b>Send your requirement</b>
              <p>A WhatsApp message is enough. We reply the same day with the questions that matter.</p>
            </div></li>
            <li data-in=""><span>02</span><div>
              <b>Scope & fixed quote</b>
              <p>Within 48 hours: the screens, the platforms, a fixed price and a launch date.</p>
            </div></li>
            <li data-in=""><span>03</span><div>
              <b>Design & build</b>
              <p>Clickable screens first, then a working build on a live link every week.</p>
            </div></li>
            <li data-in=""><span>04</span><div>
              <b>Launch & handover</b>
              <p>Store release, hosting, code and accounts handed over — and 30 days of fixes on us.</p>
            </div></li>
          </ol>
          <Link className="btn btn-dark" href="/process/" data-in="">Read every step <span className="arr"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span></Link>
        </div>
      </section>
      <section className="pn talk" data-in-group="">
        <div className="talk-t">
          <h2 data-in="">Most projects start with one message.</h2>
          <p data-in="">No forms to fill, no call centre. You write to the people who will build it, and you get a straight answer.</p>
          <a className="btn" href={WA_DISCUSS} target="_blank" rel="noopener" data-in=""><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 004.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm4.52 12.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29z"></path></svg> Message us on WhatsApp</a>
        </div>
        <div className="chat" data-in="">
          <div className="chat-hd">
            <span className="chat-av" aria-hidden="true">P</span>
            <span><b>Planorah Technologies</b><small>usually replies within the hour</small></span>
          </div>
          <ol className="chat-body" aria-label="An example conversation with Planorah">
            <li className="me">Hi! Can you build a website for my shop?</li>
            <li className="them">Yes. Tell us what it needs to do and you’ll have a fixed quote within 48 hours.</li>
            <li className="me">Could customers order from their phone too?</li>
            <li className="them">Same catalogue, one app for iOS and Android. Payments by UPI.</li>
            <li className="me">And the TV in the shop window?</li>
            <li className="them">Offers on the TV, changed from your phone in a minute.</li>
          </ol>
        </div>
      </section>
      <section className="pn" id="work" data-in-group="">
        <div className="work-h">
          <h2 data-in="">Recent work</h2>
          <p data-in="">Six projects across six industries. Client names withheld. <Link className="lnk" href="/work/">All case studies <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></Link></p>
        </div>
        <ol className="ev">
          <li data-in=""><Link href="/work/#retail"><b>One catalogue, three screens</b><span className="tagp">Retail</span><span className="tagp">6 weeks</span><span className="ev-pin"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path><circle cx="12" cy="10" r="2.5"></circle></svg> 40 stores</span><i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></Link></li>
          <li data-in=""><Link href="/work/#healthcare"><b>Bookings that stopped double-booking</b><span className="tagp">Healthcare</span><span className="tagp">5 weeks</span><span className="ev-pin"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path><circle cx="12" cy="10" r="2.5"></circle></svg> 6 clinics</span><i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></Link></li>
          <li data-in=""><Link href="/work/#streaming"><b>One player, every living room</b><span className="tagp">Streaming</span><span className="tagp">9 weeks</span><span className="ev-pin"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg> 3 TV platforms</span><i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></Link></li>
          <li data-in=""><Link href="/work/#logistics"><b>The delivery run, off paper</b><span className="tagp">Logistics</span><span className="tagp">7 weeks</span><span className="ev-pin"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 6h11v10H2zM13 10h5l3 3v3h-8z"></path><circle cx="6" cy="18" r="2"></circle><circle cx="17" cy="18" r="2"></circle></svg> 18 vehicles</span><i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></Link></li>
          <li data-in=""><Link href="/work/#education"><b>Admissions, enquiry to enrolled</b><span className="tagp">Education</span><span className="tagp">6 weeks</span><span className="ev-pin"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"></path><path d="M6 11v5c3 2 9 2 12 0v-5"></path></svg> 1,800 applications</span><i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></Link></li>
          <li data-in=""><Link href="/work/#hospitality"><b>Ordering direct, and found on Maps</b><span className="tagp">Hospitality</span><span className="tagp">4 weeks</span><span className="ev-pin"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"></path><path d="M16 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2"></path></svg> 5 outlets</span><i><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></i></Link></li>
        </ol>
      </section>
      <section className="pn" id="guides" data-in-group="">
        <div className="work-h">
          <h2 data-in="">Guides for <em>Punjab businesses.</em></h2>
          <p data-in="">Straight answers before you pay anyone. <Link className="lnk" href="/blog/">All guides <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></Link></p>
        </div>
        <div className="posts">
          <Link className="post-card" href="/blog/website-cost-ludhiana-punjab/" data-in=""><img src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A developer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><div>
            <p className="meta">Websites · 7 min read</p>
            <h3>How much does a website cost in Ludhiana and Punjab?</h3>
            <span className="go">Read the guide <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span>
          </div></Link>
          <Link className="post-card" href="/blog/google-maps-business-profile-punjab/" data-in=""><img src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" /><div>
            <p className="meta">Google presence · 8 min read</p>
            <h3>How to get your business on Google Maps in Punjab</h3>
            <span className="go">Read the guide <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span>
          </div></Link>
        </div>
      </section>
      <section className="pn areas" data-in-group="">
        <div className="work-h">
          <h2 data-in="">Building for businesses <em>across Punjab.</em></h2>
          <p data-in="">From the studio in Ludhiana we work with shops, factories, clinics, institutes and restaurants across the state — in person around Ludhiana, Jalandhar and Amritsar, on WhatsApp and video everywhere else.</p>
        </div>
        <ul className="city" data-in="">
          <li>Ludhiana</li>
          <li>Jalandhar</li>
          <li>Amritsar</li>
          <li>Patiala</li>
          <li>Mohali</li>
          <li>Chandigarh</li>
          <li>Bathinda</li>
          <li>Khanna</li>
          <li>Phagwara</li>
          <li>Hoshiarpur</li>
          <li>Moga</li>
          <li>Kapurthala</li>
        </ul>
        <Link className="btn btn-dark" href="/punjab/" data-in="">Working with us across Punjab <span className="arr"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg></span></Link>
      </section>
      <section className="pn cta" id="contact" data-in-group="">
        <img className="cta-pic" src="/assets/img/ludhiana-skyline.jpg" width="1600" height="1096" alt="" loading="lazy" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1600w" sizes="100vw" />
        <div className="cta-in">
          <h2 data-in="">Tell us what needs building.</h2>
          <p data-in="">A paragraph about the problem is enough. Reply within the hour on WhatsApp, a fixed quote within 48.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 004.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm4.52 12.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29z"></path></svg> Send your requirement</Link>
            <a className="btn btn-glass" href="mailto:planorahtechnologies@gmail.com">planorahtechnologies@gmail.com</a>
          </div>
          <p className="cta-foot" data-in=""><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path><circle cx="12" cy="10" r="2.5"></circle></svg> Chaudhary Complex, Rahon Rd., Ludhiana, 141007 · <a href="https://www.google.com/maps/dir/?api=1&destination=Chaudhary+Complex,+Rahon+Road,+Ludhiana,+Punjab+141007" target="_blank" rel="noopener">Get directions</a></p>
        </div>
      </section>
    </>
  );
}
