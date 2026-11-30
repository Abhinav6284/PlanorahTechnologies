import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';

const info: PageInfo = {
  "path": "/work/",
  "title": "Our Work — Software Projects for Punjab Businesses | Planorah",
  "description": "Case studies in retail, healthcare, streaming, logistics, education and hospitality — websites, apps and software built from Ludhiana with fixed quotes."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/ludhiana-skyline-480.webp", { as: 'image', imageSrcSet: "/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="Work" path="/work/" />
        <h1 data-in="">From the shop floor to the living room.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Six projects across retail, healthcare, streaming, logistics, education and hospitality.</p>
          <p>Different sectors and different screens, built the same way each time — a fixed quote before we start, a working build every week, and every account handed over at the end.</p>
          <p style={{"margin": "16px 0 32px"}}>Client names are withheld. Where a client asks, we anonymise the details further or leave a project off this page entirely. The figures below were confirmed with each client at handover and are rounded.</p>
          <div className="acts">
            <Link className="btn" href="/contact/">Start a project <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/services/">See what we build</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/ludhiana-skyline.jpg" width="1920" height="1315" alt="Rooftops of Ludhiana stretching to the horizon" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Rooftops of Ludhiana, 2021.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" id="retail" data-in-group="">
        <div className="case">
          <div className="case-h" data-in="">
            <p className="sector">Retail · 6 weeks</p>
            <h2>One catalogue, three screens</h2>
          </div>
          <dl className="case-ba" data-in="">
            <div>
              <dt>Before</dt>
              <dd>Website, POS and a spreadsheet, all disagreeing</dd>
            </div>
            <div>
              <dt>After</dt>
              <dd>One catalogue, live on 3 screens in under a minute</dd>
            </div>
          </dl>
          <p className="case-body" data-in="">A 40-store retail chain kept its products in three places — the website, the POS and a shared spreadsheet — and all three disagreed. We rebuilt the catalogue as a single source and pushed it to the website, an Android app for floor staff and the in-store kiosks. A price or stock change is now made once and reaches every screen within a minute, so nobody quotes last week's price at the counter.</p>
          <div className="case-nums" data-in="">
            <div>
              <p className="fig">3</p>
              <p>screens, one catalogue</p>
            </div>
            <div>
              <p className="fig">40</p>
              <p>stores live</p>
            </div>
          </div>
          <figure className="case-pic" data-in="">
            <img className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            <figcaption>Checkout at a shop counter.</figcaption>
          </figure>
        </div>
      </section>
      <section className="ch" data-field="bk" id="healthcare" data-in-group="">
        <div className="case">
          <div className="case-h" data-in="">
            <p className="sector">Healthcare · 5 weeks</p>
            <h2>Bookings that stopped double-booking</h2>
          </div>
          <dl className="case-ba" data-in="">
            <div>
              <dt>Before</dt>
              <dd>Paper diary shared between 3 receptionists</dd>
            </div>
            <div>
              <dt>After</dt>
              <dd>Role-based CRM with WhatsApp reminders</dd>
            </div>
          </dl>
          <p className="case-body" data-in="">Six clinics shared a paper diary and three receptionists who phoned each other to check whether a slot was free. We built a booking CRM with a calendar per clinic, role-based access for doctors and reception, and WhatsApp reminders that go out the evening before. Reception now sees every chair in the group on one screen, and the monthly report the owners used to assemble by hand writes itself.</p>
          <div className="case-nums" data-in="">
            <div>
              <p className="fig">6</p>
              <p>clinics on one system</p>
            </div>
            <div>
              <p className="fig">0</p>
              <p>double bookings since launch</p>
            </div>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" id="streaming" data-in-group="">
        <div className="case">
          <div className="case-h" data-in="">
            <p className="sector">Streaming · 9 weeks</p>
            <h2>One player, every living room</h2>
          </div>
          <dl className="case-ba" data-in="">
            <div>
              <dt>Before</dt>
              <dd>Phone-only, no presence on the television</dd>
            </div>
            <div>
              <dt>After</dt>
              <dd>Apple TV, Android TV and webOS from one player core</dd>
            </div>
          </dl>
          <p className="case-body" data-in="">A regional streaming service could only be watched on a phone, while most of its audience wanted it on the television. We shipped apps for Apple TV, Android TV and LG webOS from a shared player core, designed for a remote rather than a thumb — five-way navigation, large focus states, and resume-where-you-left-off carried across devices. All three store submissions were approved on the first round.</p>
          <div className="case-nums" data-in="">
            <div>
              <p className="fig">3</p>
              <p>TV platforms live</p>
            </div>
            <div>
              <p className="fig">1</p>
              <p>shared player core</p>
            </div>
          </div>
          <figure className="case-pic" data-in="">
            <img className="ph-mono" src="/assets/img/lg-smart-tv-web-browser.jpg" width="1600" height="1005" alt="An LG smart TV running an app, with its on-screen keyboard open" loading="lazy" srcSet="/assets/img/lg-smart-tv-web-browser-480.webp 480w, /assets/img/lg-smart-tv-web-browser-800.webp 800w, /assets/img/lg-smart-tv-web-browser-1200.webp 1200w, /assets/img/lg-smart-tv-web-browser.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            <figcaption>An app running on an LG webOS television.</figcaption>
          </figure>
        </div>
      </section>
      <section className="ch" data-field="wh" id="logistics" data-in-group="">
        <div className="case">
          <div className="case-h" data-in="">
            <p className="sector">Logistics · 7 weeks</p>
            <h2>The delivery run, off paper</h2>
          </div>
          <dl className="case-ba" data-in="">
            <div>
              <dt>Before</dt>
              <dd>Dispatch by phone, status unknown until arrival</dd>
            </div>
            <div>
              <dt>After</dt>
              <dd>Driver app with live status on one dashboard</dd>
            </div>
          </dl>
          <p className="case-body" data-in="">A logistics operator ran its day on printed manifests and phone calls to drivers. We built an Android app for the drivers — job list, navigation handoff, photo proof of delivery, and a queue that keeps working through dead patches with no signal — plus a dispatcher dashboard showing every vehicle and its status live. Proof of delivery now reaches the office the moment a driver taps done, not the next morning.</p>
          <div className="case-nums" data-in="">
            <div>
              <p className="fig">120</p>
              <p>drivers using it daily</p>
            </div>
            <div>
              <p className="fig">18</p>
              <p>vehicles tracked live</p>
            </div>
          </div>
          <figure className="case-pic" data-in="">
            <img className="ph-mono" src="/assets/img/delivery-driver-delivering-takeout.jpg" width="1600" height="1067" alt="Illustration of an order placed on a phone and a rider out for delivery" loading="lazy" srcSet="/assets/img/delivery-driver-delivering-takeout-480.webp 480w, /assets/img/delivery-driver-delivering-takeout-800.webp 800w, /assets/img/delivery-driver-delivering-takeout-1200.webp 1200w, /assets/img/delivery-driver-delivering-takeout.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            <figcaption>An order placed on a phone, out for delivery.</figcaption>
          </figure>
        </div>
      </section>
      <section className="ch" data-field="bk" id="education" data-in-group="">
        <div className="case">
          <div className="case-h" data-in="">
            <p className="sector">Education · 6 weeks</p>
            <h2>Admissions, from enquiry to enrolled</h2>
          </div>
          <dl className="case-ba" data-in="">
            <div>
              <dt>Before</dt>
              <dd>Enquiries split across a site, WhatsApp and 4 notebooks</dd>
            </div>
            <div>
              <dt>After</dt>
              <dd>One tagged pipeline with callbacks due</dd>
            </div>
          </dl>
          <p className="case-body" data-in="">An education institute was losing applicants between a static website, a WhatsApp number and four counsellors' notebooks. We built the admissions site and the CRM behind it as one system, so every enquiry arrives in a pipeline already tagged with the course, where it came from and when the next callback is due. Counsellors open one list in the morning instead of comparing three, and the office can see which courses are actually filling.</p>
          <div className="case-nums" data-in="">
            <div>
              <p className="fig">1,800</p>
              <p>applications in one intake</p>
            </div>
            <div>
              <p className="fig">4</p>
              <p>courses on one pipeline</p>
            </div>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" id="hospitality" data-in-group="">
        <div className="case">
          <div className="case-h" data-in="">
            <p className="sector">Hospitality · 4 weeks</p>
            <h2>Ordering direct, and found on Maps</h2>
          </div>
          <dl className="case-ba" data-in="">
            <div>
              <dt>Before</dt>
              <dd>Three listings, two numbers, aggregator commission</dd>
            </div>
            <div>
              <dt>After</dt>
              <dd>One profile, direct ordering, one number</dd>
            </div>
          </dl>
          <p className="case-body" data-in="">A five-outlet restaurant group paid a commission on every order it took, and two of its Google listings still pointed at an address it had moved out of. We built direct online ordering on the group's own site, wired to the kitchen screens and to UPI payments, then rebuilt all five Business Profiles with correct hours, menus and photos. A menu change is now one edit that reaches the site and the listings together.</p>
          <div className="case-nums" data-in="">
            <div>
              <p className="fig">5</p>
              <p>outlets on one menu</p>
            </div>
            <div>
              <p className="fig">20 min</p>
              <p>from edit to live everywhere</p>
            </div>
          </div>
          <figure className="case-pic" data-in="">
            <img className="ph-mono" src="/assets/img/wendy-s-in-bilton-kingston-upon-hull.jpg" width="1600" height="1067" alt="Self-ordering touchscreen kiosks along the wall of a restaurant" loading="lazy" srcSet="/assets/img/wendy-s-in-bilton-kingston-upon-hull-480.webp 480w, /assets/img/wendy-s-in-bilton-kingston-upon-hull-800.webp 800w, /assets/img/wendy-s-in-bilton-kingston-upon-hull-1200.webp 1200w, /assets/img/wendy-s-in-bilton-kingston-upon-hull.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            <figcaption>Self-ordering kiosks in a restaurant.</figcaption>
          </figure>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="four-h">
          <h2 data-in="">A small studio, shipping steadily.</h2>
          <p data-in="">We take on a handful of projects at a time so each one gets the same team from scope to launch. These are the numbers across everything we have shipped so far.</p>
        </div>
        <div className="four">
          <div data-in="">
            <p className="fig">12</p>
            <p>projects shipped, launched and handed over</p>
          </div>
          <div data-in="">
            <p className="fig">7</p>
            <p>platforms covered — web, iOS, Android, tvOS, Android TV, webOS and desktop</p>
          </div>
          <div data-in="">
            <p className="fig">4–6 wks</p>
            <p>from signed scope to launch on a typical project</p>
          </div>
          <div data-in="">
            <p className="fig">100%</p>
            <p>of code, hosting and accounts handed to the client at the end</p>
          </div>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">What it is like on your side.</h2>
          <p data-in="">Every project on this page ran the same way, whether it was a four-week menu system or a nine-week TV build. It is a short list of habits rather than a methodology, and all of it exists so you are never guessing what you have bought.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>You know the price before we start</h3>
            <p>We read the requirement, ask the handful of questions that actually move the number, and send a written scope with a fixed price and a launch date. If you later want something outside that scope, we re-quote it in writing before anyone begins. Nobody discovers the cost of a project on the invoice.</p>
            <p className="uses">Written scope, fixed price</p>
          </div>
          <div className="kind" data-in="">
            <h3>You see working software every week</h3>
            <p>From the first week there is a live link you can open on your own phone or television, not a status report. You click through it, send notes back on WhatsApp, and we build the next week around what you found. It means the awkward conversations happen in week two, when changing something is cheap.</p>
            <p className="uses">Weekly live link</p>
          </div>
          <div className="kind" data-in="">
            <h3>You keep everything at the end</h3>
            <p>The repository, the hosting, the domain, the app store accounts and the Google properties are created in your name from the start, and you get full access on handover day along with a recorded walkthrough for your team. Thirty days of fixes are included after launch. If you decide to work with someone else next year, nothing has to be rebuilt or asked for.</p>
            <p className="uses">Code and accounts, yours</p>
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="big">
          <div className="bh" data-in="">
            <h2>What to expect.</h2>
            <p>A typical project, in four promises and eight facts.</p>
          </div>
          <ul>
            <li data-in="">One team from the first message to the launch — no handover to an account manager</li>
            <li data-in="">Payments tied to milestones you can see, not to a calendar</li>
            <li data-in="">Your idea stays yours — NDA signed before the first call if you want one</li>
            <li data-in="">References from past clients on request, once they have agreed to it</li>
          </ul>
          <div className="glance" data-in="">
            <h3>A typical project</h3>
            <dl className="facts">
              <div>
                <dt>Quote turnaround</dt>
                <dd>1–2 working days</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>Fixed, in writing</dd>
              </div>
              <div>
                <dt>Build to launch</dt>
                <dd>4–6 weeks</dd>
              </div>
              <div>
                <dt>Progress updates</dt>
                <dd>Weekly live link</dd>
              </div>
              <div>
                <dt>Platforms per project</dt>
                <dd>1 to 4</dd>
              </div>
              <div>
                <dt>Payments</dt>
                <dd>Milestone based</dd>
              </div>
              <div>
                <dt>Post-launch fixes</dt>
                <dd>30 days included</dd>
              </div>
              <div>
                <dt>Code and accounts</dt>
                <dd>Yours in full</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/">Get a quote <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Yours could be the seventh.</h2>
        <div className="close-low">
          <p data-in="">Tell us what the problem is — a paragraph is enough, you do not need a specification. You will have questions back the same day and a fixed quote within two working days.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/process/">See how we work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
