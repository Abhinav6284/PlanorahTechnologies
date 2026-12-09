import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';

const info: PageInfo = {
  "path": "/about/",
  "title": "About Planorah — Software Company in Ludhiana, Punjab",
  "description": "Planorah Technologies is a software development studio in Ludhiana, Punjab, building websites, apps and business software for clients across Punjab and India."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/programmers-480.webp", { as: 'image', imageSrcSet: "/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="About" path="/about/" />
        <h1 data-in="">One team. No gaps between vendors.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Planorah Technologies is a small software studio in Ludhiana, Punjab, working with clients across India.</p>
          <p style={{"marginBottom": "32px"}}>We build the website, the app, the TV app and the system behind them — which means there is no seam where one vendor's work stops and the next one's excuse begins.</p>
          <div className="acts">
            <Link className="btn" href="/contact/">Talk to us <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/work/">See our work</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Developers working through a build together.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">Software that half works.</h2>
          <div className="prose" data-in="">
            <p>Most businesses have already paid for software that half works.</p>
            <p>A web agency built the site. Somebody's cousin built the app. A third company set up the billing system, and a fourth manages the Google listing — or nobody does. Each piece works on its own terms. None of them talk to each other.</p>
            <p>So the same order gets typed in twice. The price on the website is a week behind the price at the counter. The app has a feature the website does not, and neither matches what the staff actually do. When something breaks, every vendor is confident the problem is on someone else's side, and the business ends up as the unpaid project manager between three companies that have never spoken.</p>
            <p>Planorah exists because that gap is where the real cost sits. Design, web, mobile, TV and the systems work sit in one team, so the catalogue the website reads is the same catalogue the app reads and the same one the kiosk reads. There is one number to call, and by the time you call it we already know which side it broke on.</p>
          </div>
          <aside className="side" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg" width="1600" height="1205" alt="A card payment terminal at a supermarket checkout" loading="lazy" srcSet="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp 480w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-800.webp 800w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-1200.webp 1200w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A payment terminal at a checkout.</figcaption>
            </figure>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">From Ludhiana, small on purpose.</h2>
          <p data-in="">Where we are, how big we are, and what we will not do.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Where we are, and who we work with</h3>
            <p>We are based in Ludhiana in Punjab and work with clients across India — retail groups, clinics, institutes, logistics operators, restaurants and a streaming service. Most projects run remotely on a weekly rhythm: a short call at the start of the week, a build link you can open by the end of it. For clients in and around Ludhiana, Jalandhar and Amritsar we come in person for the parts that need it — kiosk installations, staff training, the first week after a launch.</p>
            <p className="uses">Ludhiana, Jalandhar, Amritsar, all of India</p>
            <img className="ph-mono" src="/assets/img/wendy-s-in-bilton-kingston-upon-hull.jpg" width="1600" height="1067" alt="Self-ordering touchscreen kiosks along the wall of a restaurant" loading="lazy" srcSet="/assets/img/wendy-s-in-bilton-kingston-upon-hull-480.webp 480w, /assets/img/wendy-s-in-bilton-kingston-upon-hull-800.webp 800w, /assets/img/wendy-s-in-bilton-kingston-upon-hull-1200.webp 1200w, /assets/img/wendy-s-in-bilton-kingston-upon-hull.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Small on purpose</h3>
            <p>We take on a handful of projects at a time. The people who scope your project are the people who build it and the people who sit through the training session on handover day. Nobody is passed to an account manager after the invoice, and no part of the job is quietly subcontracted to someone you have never met.</p>
            <p className="uses">The same people, start to finish</p>
            <img className="ph-mono" src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A programmer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>What we will not do</h3>
            <p>We do not bill by the hour for a scope we already agreed in writing. We do not sell retainers for work we cannot describe. And we do not hold anyone's code, hosting or accounts hostage — if you want to move to another studio in a year, everything you need to do that is already in your own accounts from the day we hand over.</p>
            <p className="uses">No hourly meter, no lock-in</p>
            <img className="ph-mono" src="/assets/img/software-developer-at-work.jpg" width="1600" height="1200" alt="A software developer at work on a laptop in an office" loading="lazy" srcSet="/assets/img/software-developer-at-work-480.webp 480w, /assets/img/software-developer-at-work-800.webp 800w, /assets/img/software-developer-at-work-1200.webp 1200w, /assets/img/software-developer-at-work.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
        </div>
      </section>
      <section className="ch mapband" data-field="bk">
        <figure>
          <iframe className="map" src="https://maps.google.com/maps?q=14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007&z=16&output=embed" title="Map: Planorah Technologies, 14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          <figcaption><h2>Find the studio.</h2>14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007. <a className="lnk" href="https://www.google.com/maps/dir/?api=1&destination=14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007" target="_blank" rel="noopener">Get directions <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="four-h">
          <h2 data-in="">Three sides of one small team.</h2>
          <p data-in="">We describe the studio by what each part does rather than by job titles, because on a project this size the same people carry a piece of work from the first sketch to the store release.</p>
        </div>
        <div className="sides">
          <div data-in="">
            <h3 className="ab">Design</h3>
            <p className="does">Flows, prototypes, design systems</p>
            <p>Decides what a screen is for before deciding what it looks like. This part of the team maps the flow, puts clickable screens on your phone in the first week, and keeps one set of components running across the website, the app and the TV build so the whole thing reads as one company. It also handles the awkward screens most projects skip — empty states, errors, and what a remote control can reach.</p>
          </div>
          <div data-in="">
            <h3 className="ab">Build</h3>
            <p className="does">Web, mobile, TV, integrations</p>
            <p>The engineering side. Front end, back end, native modules, store releases, and the plumbing between systems — payments, WhatsApp Business API, accounting and ERP. They write the code that gets handed to you at the end of the project, which is the main reason it is written to be read by somebody else: plain structure, real names, and a README that assumes you have never seen it.</p>
          </div>
          <div data-in="">
            <h3 className="ab">Delivery</h3>
            <p className="does">Scoping, launches, handover, support</p>
            <p>The part of the studio you speak to most. They turn a WhatsApp message into a written scope and a fixed quote, keep the weekly build link moving, run the app store submissions and the Google listings, and sit through the training session on handover day. After launch they are the ones who answer, and they know your project rather than a ticket number.</p>
          </div>
        </div>
        <div className="glance" data-in="" style={{"marginTop": "var(--gap)"}}>
          <dl className="facts facts-row">
            <div>
              <dt>Founded</dt>
              <dd>2025</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Ludhiana, Punjab</dd>
            </div>
            <div>
              <dt>Team size</dt>
              <dd>2–5</dd>
            </div>
            <div>
              <dt>Clients</dt>
              <dd>Across India</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>Web, mobile, TV, desktop</dd>
            </div>
            <div>
              <dt>Working hours</dt>
              <dd>Mon–Fri, 10am–7pm IST</dd>
            </div>
            <div>
              <dt>First reply</dt>
              <dd>Usually within an hour</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">Four rules we do not bend.</h2>
          <p data-in="">None of this is complicated. It is simply the list of things that go wrong most often when a business hires a software studio, written down as promises instead.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>A fixed quote, in writing</h3>
            <p>You get a written scope, the platforms it covers, a price and a launch date before we write a line of code. If you want something outside that scope later, we re-quote it in writing before anyone starts. Nobody finds out what a project cost by reading the invoice.</p>
            <p className="uses">Written scope, fixed price, no hourly meter</p>
          </div>
          <div className="kind" data-in="">
            <h3>Working software every week</h3>
            <p>From the first week there is a live link, not a status report — something you can open on your own phone or television, click through and send notes back on. It means the hard conversations happen in week two, when changing direction is cheap.</p>
            <p className="uses">Weekly builds, live link, your notes</p>
          </div>
          <div className="kind" data-in="">
            <h3>Everything handed over</h3>
            <p>Source code in your repository, hosting and domain in your account, store listings under your own developer account, and a recorded walkthrough for your team. Nothing important stays behind a login that only we hold.</p>
            <p className="uses">Repository, hosting, store accounts</p>
          </div>
          <div className="kind" data-in="">
            <h3>Plain language, always</h3>
            <p>No stack names where a sentence will do. We tell you what something costs, how long it takes and which parts we are not sure about yet. If a request is a bad idea, you hear that before you pay for it rather than afterwards.</p>
            <p className="uses">No jargon, honest timelines</p>
          </div>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="qa-wrap">
          <div className="qh" data-in="">
            <h2>Working with us.</h2>
            <p>The four questions we are asked before almost every project starts. There are more on the <Link className="lnk" href="/faq/">FAQ page</Link>.</p>
          </div>
          <div className="qs">
            <Faq items={[
              {
                "q": "How do we start a project with you?",
                "a": "Send your requirement on WhatsApp or by email — a paragraph about the problem is enough, and you do not need a specification. We reply with the handful of questions that actually change the price, then send a written scope, a fixed quote and a launch date, usually within two working days. Nothing is charged until you accept that quote."
              },
              {
                "q": "Do you work with businesses outside Punjab?",
                "a": "Yes. Most of our work runs remotely with clients across India on a weekly rhythm — a short call at the start of the week and a build link you can open by the end of it. We travel for the parts that genuinely need someone in the room, such as kiosk installations, staff training or the first week after a launch. Timezone is rarely an issue within India, and we keep Friday afternoons free for client calls."
              },
              {
                "q": "Who owns the code and the accounts?",
                "a": "You do, from the first commit. The repository, hosting, domain, Google properties and app store accounts are created in your name at the start of the project, not transferred at the end, and you get full access on handover day along with a recorded walkthrough. If you decide to work with another studio next year, nothing has to be rebuilt, unlocked or asked for."
              },
              {
                "q": "What happens after launch?",
                "a": "Thirty days of fixes are included — anything that does not work the way the scope said it would, we fix at no cost. After that you can leave the software as it is, call us when you want a change, or put us on a small monthly arrangement for updates, monitoring and store releases. There is no lock-in on any of those options, and you can stop a monthly arrangement whenever you like."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Tell us what needs building.</h2>
        <div className="close-low">
          <p data-in="">One message is enough to start. You will get questions back the same day, and a written scope with a fixed price within two working days.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/work/">See what we have shipped</Link>
          </div>
        </div>
      </section>
    </>
  );
}
