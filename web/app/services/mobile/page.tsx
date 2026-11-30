import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/services/mobile/",
  "title": "Android & iOS App Development in Ludhiana, Punjab | Planorah",
  "description": "Mobile app developers in Ludhiana building Android and iOS apps for Punjab businesses: offline-ready, UPI payments, Play Store and App Store release handled.",
  "service": {
    "name": "Android & iOS app development",
    "minPrice": 180000,
    "maxPrice": 600000
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/smartphone-with-navigation-map-app-480.webp", { as: 'image', imageSrcSet: "/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Services", "href": "/services/"}]} current="Mobile apps" path="/services/mobile/" />
        <h1 data-in="">One codebase, both app stores.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">We design, build and release apps for iPhone and Android from a single codebase — dropping to native code where the hardware demands it, handling signing and store submission ourselves, and handing you the accounts and the source at the end.</p>
          <div className="acts">
            <Link className="btn" href="/contact/?service=Mobile">Get a fixed quote <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href="#included">What is included</a>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>A map app open on a phone.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">What we build</h2>
          <div className="prose" data-in="">
            <p>Most businesses need the same app on iPhone and Android. We build it once in React Native, share the screens and the logic across both platforms, and drop to native Swift or Kotlin only where the platform genuinely differs — camera pipelines, Bluetooth hardware, background location, biometric login. Two store listings come out of one codebase, so a change ships to both platforms in the same week rather than two months apart.</p>
            <p>Phones lose signal, and we assume that from the first screen. Data is cached on the device, actions taken offline are queued, and everything syncs when the connection returns instead of failing behind a spinner. Push notifications are wired to deep links, so a tap opens the specific order or message rather than the home screen. Payments run through Razorpay, UPI or cards — or through Apple and Google in-app purchase where the stores require it for digital goods.</p>
            <p>The release is part of the job, not something handed back to you at the end. We create the signing certificates and the Android keystore, write the listing copy, produce screenshots at every size both stores demand, complete the privacy and data-safety declarations, and submit for review. You supply two things: an Apple Developer Program account and a Google Play Console account, both registered to your business. Apple and Google verify organisation accounts against a D-U-N-S number and company documents, which takes several days, so we ask for them in week one rather than the week you want to launch.</p>
          </div>
          <aside className="side" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/ludhiana-skyline.jpg" width="1920" height="1315" alt="Flat rooftops of Ludhiana stretching to the horizon under a cloudy sky" loading="lazy" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>Ludhiana, 2021. Basements and dead patches included.</figcaption>
            </figure>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="bk" id="included" data-in-group="">
        <div className="big">
          <div className="bh" data-in="">
            <h2>What is included</h2>
          </div>
          <ul>
            <li data-in="">Design for both platforms — iOS and Android patterns respected, not one layout skinned twice</li>
            <li data-in="">A single codebase building to the App Store and Google Play from the same source</li>
            <li data-in="">Native modules where the hardware demands them — camera, Bluetooth, biometrics, background location</li>
            <li data-in="">Offline handling: local cache, queued actions and sync when the connection returns</li>
            <li data-in="">Push notifications with deep links, plus crash reporting and analytics from day one</li>
            <li data-in="">Payments through Razorpay, UPI and cards, or in-app purchase where the stores require it</li>
            <li data-in="">Signing keys, store listings, screenshots, privacy declarations and the review submission</li>
          </ul>
          <div className="glance" data-in="">
            <h3>At a glance</h3>
            <dl className="facts">
              <div>
                <dt>Platforms</dt>
                <dd>iOS 15+ · Android 8+</dd>
              </div>
              <div>
                <dt>Typical timeline</dt>
                <dd>6–10 weeks</dd>
              </div>
              <div>
                <dt>Starting from</dt>
                <dd>₹1,80,000 – ₹6,00,000</dd>
              </div>
              <div>
                <dt>You receive</dt>
                <dd>Code, keys & store accounts</dd>
              </div>
              <div>
                <dt>Support</dt>
                <dd>30 days free, then monthly</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/?service=Mobile">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">Three kinds of app, one way of working.</h2>
          <p data-in="">Most requests fall into one of these. The build process is the same; what changes is who holds the phone and what they need it to do in the first ten seconds.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Customer apps</h3>
            <p>Ordering, booking, loyalty, tracking and account management — the app your customers install. Built around one clear job on the home screen, with sign-in that survives a weak connection and a checkout that does not lose the cart.</p>
            <p className="uses">Ordering, bookings, accounts, payments</p>
            <img className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Field & staff apps</h3>
            <p>Delivery runs, site inspections, stock counts and service calls. Works in a basement or on a highway with no signal, captures photos and GPS against each job, and syncs into your CRM the moment the network comes back.</p>
            <p className="uses">Offline-first, photos and GPS, role access</p>
            <img className="ph-mono" src="/assets/img/delivery-driver-delivering-takeout.jpg" width="1600" height="1067" alt="Illustration of an order placed on a phone and a rider out for delivery" loading="lazy" srcSet="/assets/img/delivery-driver-delivering-takeout-480.webp 480w, /assets/img/delivery-driver-delivering-takeout-800.webp 800w, /assets/img/delivery-driver-delivering-takeout-1200.webp 1200w, /assets/img/delivery-driver-delivering-takeout.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Store release & maintenance</h3>
            <p>Certificates, listings, phased rollout and the review queue. After launch we keep the app meeting each yearly target-API deadline Apple and Google enforce, so it stays installable instead of quietly disappearing from search.</p>
            <p className="uses">Signing, store listing, SDK updates, monitoring</p>
            <img className="ph-mono" src="/assets/img/lg-smart-tv-web-browser.jpg" width="1600" height="1005" alt="An LG smart TV running an app, with its on-screen keyboard open" loading="lazy" srcSet="/assets/img/lg-smart-tv-web-browser-480.webp 480w, /assets/img/lg-smart-tv-web-browser-800.webp 800w, /assets/img/lg-smart-tv-web-browser-1200.webp 1200w, /assets/img/lg-smart-tv-web-browser.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <h2 className="bar-h" data-in="">Ten weeks, start to store.</h2>
        <p className="lead" data-in="" style={{"margin": "-32px 0 56px"}}>You see the app on your own phone from week two. Nothing is saved up for a reveal at the end.</p>
        <ol className="bar">
          <li style={{"flexGrow": "3"}}><div className="bar-seg">Days 1–3</div><h3>Scope and fixed quote</h3><p>First, a screen-by-screen list, the platforms we build for, what sits outside the scope and one fixed price — before any code.</p></li>
          <li style={{"flexGrow": "10"}}><div className="bar-seg">Weeks 1–2</div><h3>Design and prototype</h3><p>Then clickable screens for both platforms on a link you open on your own phone. Changes happen here, where they cost an afternoon.</p></li>
          <li style={{"flexGrow": "30"}}><div className="bar-seg">Weeks 2–7</div><h3>Build and test builds</h3><p>Next, weekly builds through TestFlight and Play internal testing, on the real devices your team carries. You use it while we build it.</p></li>
          <li style={{"flexGrow": "15"}}><div className="bar-seg">Weeks 8–10</div><h3>Submission and release</h3><p>Last, listings, signing, review submission, then a staged rollout that we watch. Thirty days of fixes are included after launch.</p></li>
        </ol>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="qa-wrap">
          <div className="qh" data-in="">
            <h2>Before you commit.</h2>
            <p>Ask anything else on <a className="lnk" href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a> or read the <Link className="lnk" href="/faq/">full FAQ</Link>.</p>
          </div>
          <div className="qs">
            <Faq items={[
              {
                "q": "Do we need our own Apple and Google developer accounts?",
                "a": "Yes, and they should be in your company’s name so the app is legally yours. Apple charges 99 US dollars a year for the Developer Program. Google charges a one-time 25 US dollars for a Play Console account. Both verify organisation accounts against a D-U-N-S number and business documents, which can take several days and occasionally longer if the registered address does not match. We walk you through the signup and then work inside your accounts — we never publish your app under ours, because that makes moving away from us expensive later."
              },
              {
                "q": "How long does store review actually take?",
                "a": "Apple usually returns a decision within a day or two. Google Play is often similar for an established account, but a brand-new developer account goes through extra identity checks and the first release can sit for a week or more. Rejections are normal and almost always about metadata, permission justifications, login credentials for the reviewer or account deletion. We respond and resubmit at no extra cost until the app is approved."
              },
              {
                "q": "React Native or fully native — which do we get?",
                "a": "React Native by default, because one team and one codebase costs you less and reaches both stores in the same week. Where an app is built around sustained camera work, heavy 3D, low-level Bluetooth or continuous background processing, we say so during scoping and quote native Swift and Kotlin instead. We would rather lose the shortcut than ship something that stutters on a mid-range Android phone."
              },
              {
                "q": "What does it cost to keep the app running after launch?",
                "a": "Thirty days of fixes are included. After that most clients move to a monthly retainer of ₹15,000 – ₹45,000, which covers operating system updates, the yearly target-API deadlines both stores enforce, dependency and security upgrades, crash monitoring and small changes. You can also take the code and run it with your own team — the repository, the keys and the accounts are yours either way."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Tell us what the app has to do.</h2>
        <div className="close-low">
          <p data-in="">Send the requirement on WhatsApp — a paragraph is enough. You get a screen list, a fixed price and a launch date back within two working days.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/?service=Mobile">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/process/">See how we work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
