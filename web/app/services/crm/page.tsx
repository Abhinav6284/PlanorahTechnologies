import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/services/crm/",
  "title": "CRM & Custom Software Development in Ludhiana, Punjab | Planorah",
  "description": "Custom CRM, billing, inventory and business software for Punjab companies — built around how your team works, with your Excel and Tally data moved in.",
  "service": {
    "name": "CRM & custom software development",
    "minPrice": 150000,
    "maxPrice": 600000
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/cashier-handing-receipt-480.webp", { as: 'image', imageSrcSet: "/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Services", "href": "/services/"}]} current="CRM & custom software" path="/services/crm/" />
        <h1 data-in="">Software shaped around your process.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Leads, quotations, billing, stock and reporting in one system built to match how your team already works — not a rented template you bend the business around.</p>
          <div className="acts">
            <Link className="btn" href="/contact/?service=CRM">Get a fixed quote <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/work/">See recent work</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Every sale at the counter, recorded once.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">What we build</h2>
          <div className="prose" data-in="">
            <p>A system is only useful if it matches the way work already happens. So we start by watching it — the shared spreadsheet, the WhatsApp group, the register at the counter, the follow-up that lives in one person’s head. We write that process down, you correct it, and then we build software that follows it and quietly removes the steps that existed only because a spreadsheet could not do better. Nobody should have to learn new vocabulary to use their own system.</p>
            <p>Most builds cover the same spine: leads and pipelines, quotations and follow-ups, invoices and payment status, stock and purchase orders, and role-based access so an executive sees their own accounts while the owner sees everything. On top of that sits reporting — the four or five numbers someone currently compiles by hand on the first of every month, available at any hour instead.</p>
            <p>Your existing data comes with you. We migrate from Excel, from Tally exports, from whatever the last system produced, clean the duplicates and keep a record of what changed. Notifications go out over WhatsApp and email — quotation sent, payment overdue, stock below reorder level — so people stop chasing each other for status. Every record carries an audit trail of who changed what and when, and everything exports to CSV or Excel on demand, because data you cannot get out is data you do not really own.</p>
          </div>
          <aside className="side" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg" width="1600" height="1205" alt="A card payment terminal at a supermarket checkout" loading="lazy" srcSet="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp 480w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-800.webp 800w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-1200.webp 1200w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A payment terminal at a checkout.</figcaption>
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
            <li data-in="">A written map of how your team works today, agreed and signed off before we build anything</li>
            <li data-in="">Leads, pipelines, quotations, invoices and stock — scoped to the parts you will genuinely use, not a feature list</li>
            <li data-in="">Role-based access with per-action permissions, so people see and change only what belongs to them</li>
            <li data-in="">Migration from your spreadsheets or current system, with a duplicate and consistency check you review first</li>
            <li data-in="">WhatsApp and email notifications for the events that matter — new lead, quote sent, payment due, low stock</li>
            <li data-in="">Audit trails on every record and one-click export to CSV or Excel from every screen</li>
            <li data-in="">Training per role, a short written manual, the source code, the database, and 30 days of fixes after go-live</li>
          </ul>
          <div className="glance" data-in="">
            <h3>At a glance</h3>
            <dl className="facts">
              <div>
                <dt>Platforms</dt>
                <dd>Web · Tablet · Mobile</dd>
              </div>
              <div>
                <dt>Typical timeline</dt>
                <dd>6–10 weeks</dd>
              </div>
              <div>
                <dt>Starting from</dt>
                <dd>₹1,50,000 – ₹6,00,000</dd>
              </div>
              <div>
                <dt>You receive</dt>
                <dd>Code, database, docs</dd>
              </div>
              <div>
                <dt>Support</dt>
                <dd>30 days, AMC optional</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/?service=CRM">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">Three parts of one system.</h2>
          <p data-in="">Most companies need two of these on day one and the third by the second quarter. They are built on the same data, so adding the next one is not a new project.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Sales pipeline</h3>
            <p>Leads from the website, WhatsApp and walk-ins land in one list, each with an owner and a next action. Stages you name yourself, follow-up reminders that actually fire, quotations generated from your own template, and a recorded reason every time a deal is lost.</p>
            <p className="uses">Leads, stages, quotations, reminders</p>
            <img className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Billing & inventory</h3>
            <p>GST-ready invoices on your own numbering series, payment status against each one, and stock that moves as orders are raised rather than at month end. Purchase orders, reorder levels and a count that no longer needs a Sunday to reconcile.</p>
            <p className="uses">Invoices, GST, stock, purchase orders</p>
            <img className="ph-mono" src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A programmer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Reporting & roles</h3>
            <p>Dashboards for the numbers you check weekly — pipeline value, collections due, stock ageing, performance by executive. Each role opens to its own view, every table exports to Excel, and every change is logged with a name and a timestamp.</p>
            <p className="uses">Dashboards, roles, exports, audit trail</p>
            <img className="ph-mono" src="/assets/img/software-developer-at-work.jpg" width="1600" height="1200" alt="A software developer at work on a laptop in an office" loading="lazy" srcSet="/assets/img/software-developer-at-work-480.webp 480w, /assets/img/software-developer-at-work-800.webp 800w, /assets/img/software-developer-at-work-1200.webp 1200w, /assets/img/software-developer-at-work.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <h2 className="bar-h" data-in="">From spreadsheet to go-live.</h2>
        <p className="lead" data-in="" style={{"margin": "-32px 0 56px"}}>Working software every fortnight on a test link, starting with the module that hurts most. Your team uses it while it grows, so training is half done by launch.</p>
        <ol className="bar">
          <li style={{"flexGrow": "5"}}><div className="bar-seg">Days 1–5</div><h3>Sit with the process</h3><p>First, sessions with the people doing the work — the spreadsheet, the register, the group chat. We write it down, you correct it.</p></li>
          <li style={{"flexGrow": "10"}}><div className="bar-seg">Week 2–3</div><h3>Data model and screens</h3><p>Then records, fields, roles and permissions agreed on paper, and clickable screens for each role before any code.</p></li>
          <li style={{"flexGrow": "30"}}><div className="bar-seg">Week 3–8</div><h3>Build in fortnightly releases</h3><p>Next, a working module on a test link every two weeks. You use each one and tell us what is wrong while it is cheap to change.</p></li>
          <li style={{"flexGrow": "10"}}><div className="bar-seg">Week 9–10</div><h3>Migrate, train, go live</h3><p>Last, data moved and checked, training per role, a short parallel run against the old way, then the switch.</p></li>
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
                "q": "Why build a CRM instead of subscribing to one?",
                "a": "For plenty of teams a subscription is the right answer, and we will tell you so. Building makes sense when your process is the thing that earns the money and no product matches it, when per-user pricing at your headcount costs more over three years than building once, or when the data has to sit next to billing and stock that a generic CRM will never touch. If an off-the-shelf tool fits, we would rather set that up properly for you than sell you a build you did not need."
              },
              {
                "q": "Can you move our existing spreadsheets in?",
                "a": "Yes, and it is usually the first thing we do. We take the exports — Excel, CSV, Tally, or a dump from whatever you run now — map the columns to the new records, and run a duplicate and consistency check that you review before anything is loaded. Rows that cannot be matched come back to you as a list to decide on, never quietly dropped. Old files stay untouched so there is always something to compare against."
              },
              {
                "q": "Who can see what?",
                "a": "You decide, role by role. A common setup gives an executive their own leads and quotations, a manager the team pipeline and approvals, accounts the billing side, and the owner everything including reports and audit logs. Permissions are per action rather than per screen, so a person can view an invoice without being able to edit or delete it, and every change is recorded with a name and a timestamp you can look up later."
              },
              {
                "q": "What happens after it goes live?",
                "a": "Thirty days of fixes are included — anything that does not behave as scoped, we correct at no cost. After that most clients take an annual support arrangement, typically 12 to 18 per cent of the build cost per year, covering hosting oversight, updates, small changes and a response time we agree in writing. It is optional. The source code, the database and the documentation are yours either way, so another team could pick it up if you ever wanted them to."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Show us the spreadsheet.</h2>
        <div className="close-low">
          <p data-in="">Send a note about how the work happens today and where it breaks. You get a reply the same working day and a fixed quote within 48 hours.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/?service=CRM">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href="mailto:planorahtechnologies@gmail.com">Email us instead</a>
          </div>
        </div>
      </section>
    </>
  );
}
