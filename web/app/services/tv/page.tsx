import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/services/tv/",
  "title": "TV App Development: Android TV, tvOS & webOS | Planorah",
  "description": "Smart TV app development from Ludhiana, Punjab: Android TV, Apple TV (tvOS), LG webOS, Samsung Tizen and Fire TV apps built for the remote, approved first time.",
  "service": {
    "name": "TV app development",
    "minPrice": 350000,
    "maxPrice": 1200000
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Services", "href": "/services/"}]} current="TV apps" path="/services/tv/" />
        <h1 data-in="">Apps for the ten-foot screen.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Television is not a bigger phone. The only input is a D-pad remote, the viewer is three metres away, and every store reviews the app by hand. We build for those constraints from the first screen.</p>
          <div className="acts">
            <Link className="btn" href="/contact/?service=TV">Get a fixed quote <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href="#included">What is included</a>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <video className="ph-mono" autoPlay muted loop playsInline preload="metadata" poster="/assets/img/analog-tv-noise-poster.jpg" width="640" height="480" aria-hidden="true">
            <source src="/assets/img/analog-tv-noise.webm" type="video/webm" />
          </video>
          <figcaption>Analogue television noise. Focus model, large type, video playback, DRM and certification on five platforms.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">What we build</h2>
          <div className="prose" data-in="">
            <p>A television app has one input: four directions and an OK button, held by someone sitting across the room. Every screen has to answer two questions at all times — where is the focus now, and where does it go when the viewer presses right. We design that as a real spatial navigation map before any layout work, because a focus ring that gets stuck in a corner or skips a row is the fault viewers notice in the first ten seconds. Type is sized to read from three metres, contrast is raised, and the safe area is respected so nothing important lands on the edge that older sets crop.</p>
            <p>Video is the other half of the work. We handle adaptive bitrate streaming over HLS and DASH, resume points, subtitle and audio track switching, and DRM where the content licence requires it — FairPlay on tvOS, Widevine on Android TV and Fire TV, PlayReady on Samsung and LG. All of it is tested on the hardware people actually own, which is usually a set bought four or five years ago with a slow processor and a fraction of the memory in a current phone. An app that feels instant on a development machine and takes eight seconds to open a catalogue on a real television has not been finished.</p>
            <p>TV is a genuinely different discipline from mobile, and treating it as a resized phone app is the most common way these projects fail. There is no touch and no hover, so nothing can depend on a gesture, a long press or a tooltip. Store review is stricter and slower: Apple, Google, Amazon, Samsung and LG each put a person in front of a real remote to check focus behaviour, the back button, playback controls and recovery from a dropped connection. Samsung and LG go further and run the build on their own certified device pool. We build against those checklists from week one instead of meeting them for the first time at submission.</p>
          </div>
          <aside className="side" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/smart-tv-on-lg.jpg" width="1600" height="1200" alt="An LG smart TV showing a web app on its screen" loading="lazy" srcSet="/assets/img/smart-tv-on-lg-480.webp 480w, /assets/img/smart-tv-on-lg-800.webp 800w, /assets/img/smart-tv-on-lg-1200.webp 1200w, /assets/img/smart-tv-on-lg.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A web app on a smart TV.</figcaption>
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
            <li data-in="">A spatial navigation model — every D-pad direction from every element decided, built and tested</li>
            <li data-in="">Ten-foot layouts: large type, raised contrast, visible focus states, safe areas honoured</li>
            <li data-in="">Video playback over HLS and DASH with resume points, subtitles and audio track switching</li>
            <li data-in="">DRM where your licence requires it — FairPlay, Widevine or PlayReady, with the licence server wired in</li>
            <li data-in="">Builds for tvOS, Android TV, Fire TV, LG webOS and Samsung Tizen from one design system</li>
            <li data-in="">Testing on real hardware, including low-powered sets several generations old</li>
            <li data-in="">Store submission on every platform, including the Samsung and LG certified device review</li>
          </ul>
          <div className="glance" data-in="">
            <h3>At a glance</h3>
            <dl className="facts">
              <div>
                <dt>Platforms</dt>
                <dd>tvOS, Android TV, Fire TV, webOS, Tizen</dd>
              </div>
              <div>
                <dt>Typical timeline</dt>
                <dd>10–16 weeks</dd>
              </div>
              <div>
                <dt>Starting from</dt>
                <dd>₹3,50,000 – ₹12,00,000</dd>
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
            <Link className="btn" href="/contact/?service=TV">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">Three kinds of screen in the room.</h2>
          <p data-in="">Not every television app is a streaming service. The remote and the viewing distance are the same; what changes is who is watching and why the screen is on.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Streaming & video</h3>
            <p>Catalogue browsing, continue-watching, live channels and pay-per-view events. Adaptive streaming, DRM and playback analytics are wired in together, so you can see what people finish and exactly where they drop out.</p>
            <p className="uses">HLS and DASH, DRM, live, analytics</p>
            <img className="ph-mono" src="/assets/img/lg-smart-tv-web-browser.jpg" width="1600" height="1005" alt="An LG smart TV running an app, with its on-screen keyboard open" loading="lazy" srcSet="/assets/img/lg-smart-tv-web-browser-480.webp 480w, /assets/img/lg-smart-tv-web-browser-800.webp 800w, /assets/img/lg-smart-tv-web-browser-1200.webp 1200w, /assets/img/lg-smart-tv-web-browser.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Catalogue & retail TV</h3>
            <p>Product ranges, showreels, menus and property listings on the big screen, driven by the same catalogue your website already uses. One update, every screen, and no second content team keeping the television in sync by hand.</p>
            <p className="uses">Catalogue sync, search, multi-language</p>
            <img className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Signage & kiosk screens</h3>
            <p>Menu boards, waiting-room displays and in-store screens that run unattended for months. Scheduled playlists, updates pushed from a browser, and a device that restarts into the right app on its own after a power cut.</p>
            <p className="uses">Playlists, remote update, auto-recovery</p>
            <img className="ph-mono" src="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg" width="1600" height="1067" alt="A hand holding a phone showing a folder of apps" loading="lazy" srcSet="/assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-480.webp 480w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-800.webp 800w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini-1200.webp 1200w, /assets/img/fediverse-smartphone-apps-photo-by-elena-rossini.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <h2 className="bar-h" data-in="">Focus first, certification last.</h2>
        <p className="lead" data-in="" style={{"margin": "-32px 0 56px"}}>The navigation model is settled before anyone writes a layout, because rebuilding focus after the fact means rebuilding the app.</p>
        <ol className="bar">
          <li style={{"flexGrow": "5"}}><div className="bar-seg">Week 1</div><h3>Targets and remote map</h3><p>First, we agree which devices ship first, then map every D-pad move on every screen. Ambiguity here becomes a rebuild later.</p></li>
          <li style={{"flexGrow": "10"}}><div className="bar-seg">Weeks 2–3</div><h3>Ten-foot design</h3><p>Then full-size layouts reviewed on an actual television, not a laptop. Type, focus states and safe areas are signed off before code.</p></li>
          <li style={{"flexGrow": "40"}}><div className="bar-seg">Weeks 3–10</div><h3>Build and device testing</h3><p>Next, weekly builds side-loaded onto real Apple TV, Android TV, Fire TV and smart-TV hardware — including the slow older sets your audience owns.</p></li>
          <li style={{"flexGrow": "30"}}><div className="bar-seg">Weeks 11–16</div><h3>Certification and rollout</h3><p>Last, each store reviews separately. Samsung and LG run the build on their certified device pool, which adds weeks on top of Apple and Google.</p></li>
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
                "q": "Can you reuse our mobile app for TV?",
                "a": "The business logic and the API layer, yes — that is real saving and we plan for it. The interface, no. A phone app assumes touch targets, scrolling, hover and gestures. A TV app has four directions, an OK button and a viewer three metres away who cannot see a 14-pixel label. Shipping a stretched phone layout is the most common reason television apps get rejected in review and abandoned by viewers after one session. Budget for a new interface built on top of the data layer you already own."
              },
              {
                "q": "Which platform should we launch on first?",
                "a": "It depends on who is watching. In India, Android TV and Fire TV cover most connected sets and streaming sticks and are the quickest to reach, so they usually go first. tvOS matters when your audience is already on iPhones and Apple TV boxes. Samsung Tizen and LG webOS reach millions of televisions with nothing plugged in at all, but they carry the longest certification cycle and their own SDK quirks, so we normally add them as a second release six to eight weeks after launch."
              },
              {
                "q": "Do we need DRM?",
                "a": "Only if your content licence requires it. Owned marketing footage, product catalogues, training material and in-house video do not need DRM, and adding it would only cost you money. Licensed film, television and sport almost always do, and the rights holder will name the systems — FairPlay for Apple, Widevine for Android TV and Fire TV, PlayReady for Samsung and LG. DRM brings a licence server, a recurring monthly cost and roughly two weeks of extra build time, so we settle the question during scoping rather than after the quote is signed."
              },
              {
                "q": "How is TV store review different from the App Store?",
                "a": "It is slower and it is manual. A reviewer sits with a remote and checks that focus never gets stuck, that the back button always goes somewhere sensible, that playback controls respond, and that the app recovers when the network drops mid-stream. Samsung and LG go further again and run the build on their own certified device pool covering several model years. Plan on two to four weeks for certification per platform rather than the day or two a phone app takes, and expect at least one round of comments on the first submission."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Tell us which screens you need to reach.</h2>
        <div className="close-low">
          <p data-in="">Send us the platforms, the content and the deadline. You get a device list, a fixed price and a certification timeline back within two working days.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/?service=TV">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/process/">See how we work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
