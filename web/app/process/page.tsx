import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';

const info: PageInfo = {
  "path": "/process/",
  "title": "How We Build Software — Fixed Quote in 48 Hours | Planorah",
  "description": "From a WhatsApp message to launch: scope and fixed price in 48 hours, a working build every week, and the code and accounts handed over to you."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/programmers-480.webp", { as: 'image', imageSrcSet: "/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="Process" path="/process/" />
        <h1 data-in="">Four steps. One fixed price.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">You know the scope, the price and the launch date before we write a line of code.</p>
          <p style={{"marginBottom": "32px"}}>After that you get working software on a live link every week — not a status report, not a percentage.</p>
          <div className="acts">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href="#step-one">Read every step</a>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Developers working through a build together.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <h2 className="bar-h" data-in="">From your first message to go-live.</h2>
        <p className="lead" data-in="" style={{"margin": "-32px 0 56px"}}>Every project runs the same four steps. The only things that change are the platforms we ship to and how long step three takes.</p>
        <ol className="bar">
          <li style={{"flexGrow": "2"}}><div className="bar-seg">Same day</div><h3>Send your requirement</h3><p>First, a WhatsApp message is enough. We reply with the questions that actually matter.</p></li>
          <li style={{"flexGrow": "4"}}><div className="bar-seg">Within 48 hours</div><h3>Scope & fixed quote</h3><p>Then a written scope, the platforms we ship to, a fixed price and a launch date.</p></li>
          <li style={{"flexGrow": "25"}}><div className="bar-seg">Weeks 1–5</div><h3>Design & build</h3><p>Next, clickable screens first, then weekly builds on a live link you can test as we go.</p></li>
          <li style={{"flexGrow": "6"}}><div className="bar-seg">Launch week</div><h3>Launch & handover</h3><p>Last, store release, hosting, code, accounts, training — and 30 days of fixes on us.</p></li>
        </ol>
      </section>
      <section className="ch" data-field="bk" id="step-one" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">Send your requirement</h2>
          <div className="prose" data-in="">
            <p>A WhatsApp message, an email or the form on the contact page — all three arrive in the same place. A paragraph about the problem is enough to start.</p>
            <p>You do not need a specification, a wireframe, or a decision about which technology to use. We read it the same working day and reply with questions. They are short and specific: how many people will use this, what has to happen when someone pays, which of your existing tools it has to talk to. The point is to find the handful of details that decide the price, not to make you fill in a forty-field brief.</p>
            <p>If your requirement is something we should not take on — the wrong size for us, or better solved by software you can simply buy — we say so in the first reply. It costs us an hour and saves you a month.</p>
            <ul className="ticks">
              <li>We read your message and reply the same working day</li>
              <li>You get five to ten questions back, plus a rough price range</li>
              <li>A twenty-minute call, on WhatsApp or Google Meet, if talking is faster</li>
              <li>You provide: what the software has to do, who will use it, and any date you are working to</li>
              <li>You provide: the names of the tools it has to connect to, if you already know them</li>
            </ul>
          </div>
          <aside className="side glance" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A map app open on a phone.</figcaption>
            </figure>
            <h3>The first step, same day</h3>
            <dl className="facts">
              <div>
                <dt>Duration</dt>
                <dd>Same day</dd>
              </div>
              <div>
                <dt>You provide</dt>
                <dd>A paragraph and a deadline</dd>
              </div>
              <div>
                <dt>You receive</dt>
                <dd>Questions and a price range</dd>
              </div>
              <div>
                <dt>Sign-off</dt>
                <dd>None — nothing is committed</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/">Start here <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">Scope and fixed quote</h2>
          <div className="prose" data-in="">
            <p>Within two working days you get a written scope, with what is not included written down too.</p>
            <p>It lists every screen, every user role, every integration and every platform we will ship to. Just as usefully, it lists what is not included, so the boundary is on paper rather than in someone's memory.</p>
            <p>The price is fixed against that scope. Not an hourly rate, not a range that drifts upward, not an estimate that grows once we open the code. If we misjudge the effort, absorbing it is our problem — which is exactly why we spend two days getting the scope right instead of two hours.</p>
            <p>Payment is split across the project: 40% to begin, 30% when you approve the design, 30% on handover. The scope and the quote themselves cost nothing, and you are under no obligation once you have them.</p>
            <ul className="ticks">
              <li>A written scope — screens, roles, integrations, platforms, and the exclusions</li>
              <li>A fixed price and a launch date, both held for 30 days</li>
              <li>A payment schedule of 40 / 30 / 30, invoiced with GST</li>
              <li>You provide: your content, logo and brand files, or a decision to have us design them</li>
              <li>You provide: one person on your side who can approve the scope</li>
            </ul>
          </div>
          <aside className="side glance" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/student-with-computer.jpg" width="1600" height="1200" alt="A student working on a laptop in a classroom" loading="lazy" srcSet="/assets/img/student-with-computer-480.webp 480w, /assets/img/student-with-computer-800.webp 800w, /assets/img/student-with-computer-1200.webp 1200w, /assets/img/student-with-computer.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A student working on a laptop.</figcaption>
            </figure>
            <h3>The second step, within 48 hours</h3>
            <dl className="facts">
              <div>
                <dt>Duration</dt>
                <dd>Within 48 hours</dd>
              </div>
              <div>
                <dt>You provide</dt>
                <dd>Content, brand files, one approver</dd>
              </div>
              <div>
                <dt>You receive</dt>
                <dd>Written scope and fixed price</dd>
              </div>
              <div>
                <dt>Sign-off</dt>
                <dd>You approve the scope in writing</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">Design and build</h2>
          <div className="prose" data-in="">
            <p>Design comes first, as clickable screens rather than flat pictures.</p>
            <p>You open a link, tap through the real flow on your own phone, and tell us what is wrong while changing it still costs nothing. No code gets written until those screens are approved.</p>
            <p>After that you get a working build every week on a live link. Not a progress bar, not a screenshot in a slide — software you can log into and use, with your own content in it. Your feedback on one build goes into the next one, and anything outside the agreed scope is priced before we touch it.</p>
            <p>How long this step takes depends on what you are building. A website is usually two to three weeks here, a mobile app or a CRM four to six. We tell you which of those you are in when we send the quote, not halfway through.</p>
            <ul className="ticks">
              <li>Clickable design screens before any code is written</li>
              <li>A working build on a live staging link every week</li>
              <li>Change notes, priced and dated, for anything outside the scope</li>
              <li>You provide: feedback within two working days of each build</li>
              <li>You provide: real content, test data and access to any system we integrate with</li>
            </ul>
          </div>
          <aside className="side glance" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A programmer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>Writing and testing code.</figcaption>
            </figure>
            <h3>The third step, weeks 1–5</h3>
            <dl className="facts">
              <div>
                <dt>Duration</dt>
                <dd>Weeks 1–5</dd>
              </div>
              <div>
                <dt>You provide</dt>
                <dd>Weekly feedback, real content</dd>
              </div>
              <div>
                <dt>You receive</dt>
                <dd>Design link, then weekly builds</dd>
              </div>
              <div>
                <dt>Sign-off</dt>
                <dd>You approve the design before build</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">Launch and handover</h2>
          <div className="prose" data-in="">
            <p>Launch week is a checklist, not a leap. Then everything is handed over.</p>
            <p>We test on real devices, set up hosting and domains, submit to the App Store and Play Store where that applies, and walk the whole flow once more with you before anything goes public. Store review adds a few days that nobody controls, so we submit early and say so in the plan.</p>
            <p>The source code goes into a repository under your account, hosting and third-party services move into your name, and we record short training videos for the people who will use the system daily. There is no piece we hold back to keep you dependent on us.</p>
            <p>For 30 days after launch we fix anything that does not work the way the scope says it should, at no cost. After that, support is optional and quoted separately — a monthly retainer if you want one, or pay-as-you-go if you would rather call only when something needs changing.</p>
            <ul className="ticks">
              <li>Real-device testing, hosting, domain setup and store submission</li>
              <li>Source code in a repository you own, transferred at handover</li>
              <li>Hosting, analytics, domain and store accounts all in your name</li>
              <li>Short training videos for your team, plus 30 days of fixes</li>
              <li>You provide: domain access, and developer account details if you already hold them</li>
            </ul>
          </div>
          <aside className="side glance" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/software-developer-at-work.jpg" width="1600" height="1200" alt="A software developer at work on a laptop in an office" loading="lazy" srcSet="/assets/img/software-developer-at-work-480.webp 480w, /assets/img/software-developer-at-work-800.webp 800w, /assets/img/software-developer-at-work-1200.webp 1200w, /assets/img/software-developer-at-work.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A developer at work.</figcaption>
            </figure>
            <h3>The last step, launch week</h3>
            <dl className="facts">
              <div>
                <dt>Duration</dt>
                <dd>Launch week</dd>
              </div>
              <div>
                <dt>You provide</dt>
                <dd>Domain and account access</dd>
              </div>
              <div>
                <dt>You receive</dt>
                <dd>Code, accounts, training, 30 days of fixes</dd>
              </div>
              <div>
                <dt>Sign-off</dt>
                <dd>You confirm launch, then we hand over</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="four-h">
          <h2 data-in="">Four things that go in writing.</h2>
          <p data-in="">Not promises on a page. Each of these is in the scope document you approve before the work starts.</p>
        </div>
        <div className="four">
          <div data-in="">
            <p className="fig">₹0</p>
            <p>added to the quoted price, unless you ask for something outside the agreed scope and approve the change first.</p>
          </div>
          <div data-in="">
            <p className="fig">Weekly</p>
            <p>working builds on a live link from the first week of development, so progress is something you use rather than something you are told about.</p>
          </div>
          <div data-in="">
            <p className="fig">100%</p>
            <p>of the source code, design files, hosting and third-party accounts handed to you at launch, in your name.</p>
          </div>
          <div data-in="">
            <p className="fig">30 days</p>
            <p>of fixes after launch at no cost, on anything that does not work the way the scope says it should.</p>
          </div>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="qa-wrap">
          <div className="qh" data-in="">
            <h2>What clients ask before they start.</h2>
            <p>Questions about the process. More on the <Link className="lnk" href="/faq/">FAQ page</Link>.</p>
          </div>
          <div className="qs">
            <Faq items={[
              {
                "q": "When do we pay, and how much?",
                "a": "Nothing for the scope and the quote — you can take both and walk away. Once you approve the scope, 40% starts the work, 30% falls due when you sign off the design, and the final 30% on handover. We invoice with GST and accept bank transfer or UPI. On smaller projects we usually split it in two rather than three, because three invoices for a two-week job helps nobody."
              },
              {
                "q": "What happens if we want to change something mid-project?",
                "a": "Small changes inside the agreed scope — wording, colours, an extra field on a form — are simply part of the work. Anything that adds a screen, a user role or an integration gets a short written change note with its own price and its effect on the launch date, and you approve it before we build it. Nothing gets added silently, and nothing gets dropped silently either."
              },
              {
                "q": "Who owns the code once it is finished?",
                "a": "You do. At handover the source code sits in a repository under your account, along with the design files, the database and the accounts. We keep no licence over it and no switch that turns it off. If you decide to work with another studio a year from now, everything they need is already in your hands — that is the point of handing it over properly."
              },
              {
                "q": "What happens after launch?",
                "a": "You get 30 days of fixes at no cost for anything that does not behave the way the scope specified. After that, support is optional. Some clients keep a monthly retainer for updates, monitoring and small changes; others call us only when they want something new and pay for that piece of work. We do not require a retainer to keep your software running, because it runs on your own accounts."
              },
              {
                "q": "What if the timeline slips?",
                "a": "If the delay is ours, the fixed price does not move, and you hear the new date as soon as we know it rather than in the final week. If it comes from your side — content, approvals, or access to an account we are waiting on — we say so at the time and the date moves with it. App store review is the one variable neither of us controls, so we submit early and leave room for it in the plan."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Send us the paragraph.</h2>
        <div className="close-low">
          <p data-in="">Tell us what the software has to do and when you need it live. You get questions back the same working day and a written scope with a fixed price within 48 hours.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/services/">See what we build</Link>
          </div>
        </div>
      </section>
    </>
  );
}
