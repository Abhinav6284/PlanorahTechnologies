import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/services/integrations/",
  "title": "Software Integration & Automation in Punjab | Planorah",
  "description": "Connect Razorpay, UPI, WhatsApp Business API, Tally, Zoho Books and Google Sheets so orders are entered once — integration and automation from Ludhiana, Punjab.",
  "service": {
    "name": "Software integrations & automation"
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp", { as: 'image', imageSrcSet: "/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp 480w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-800.webp 800w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-1200.webp 1200w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Services", "href": "/services/"}]} current="Integrations" path="/services/integrations/" />
        <h1 data-in="">The same data, entered once.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">We connect the systems you already pay for — payment gateway, WhatsApp, accounting, ERP — so an order becomes a payment, a message and a ledger entry without anyone retyping it. And when a connection fails, it raises an alert instead of going quiet.</p>
          <div className="acts">
            <Link className="btn" href="/contact/?service=Integrations">Get a quote on WhatsApp <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/process/">How we work</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" className="ph-mono" src="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg" width="1600" height="1205" alt="A card payment terminal at a supermarket checkout" srcSet="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp 480w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-800.webp 800w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-1200.webp 1200w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>A payment terminal at a checkout.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">What we build</h2>
          <div className="prose" data-in="">
            <p>Most small companies do not have a data problem. They have a retyping problem. An order arrives on the website, someone copies it into a spreadsheet, someone else messages the customer on WhatsApp from a personal phone, and accounts hears about it on Friday. Every copy is a chance for the three systems to disagree, and by month-end they always do.</p>
            <p>We build the connections that remove the retyping. A payment gateway that confirms the order the moment money is actually captured. A WhatsApp Business API sender that tells the customer what happened, from your verified business number rather than a staff member’s. An accounting sync that posts invoices and payments into Tally or Zoho Books on the schedule you choose. Where a system has a proper API we use it; where it does not, we use its import format and a scheduled job — and we tell you which of the two you are getting before you pay for it.</p>
            <p>The part that decides whether any of this survives contact with a real month is what happens when a connection fails, because it will. Gateways have outages, tokens expire, a GST number gets rejected, an ERP is rebooted mid-sync. Every job we build retries with a back-off, records what it sent and what came back, and raises an alert to email or WhatsApp when it finally gives up. Failures become visible instead of silent — the difference between a two-minute fix and a reconciliation nightmare in the last week of the quarter.</p>
          </div>
          <aside className="side" data-in="">
            <figure>
              <img className="ph-mono" src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A programmer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>Writing and testing code.</figcaption>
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
            <li data-in="">Payment gateway with UPI, cards and netbanking — Razorpay or the provider you already use</li>
            <li data-in="">WhatsApp Business API on your own verified number, with message templates submitted for approval</li>
            <li data-in="">Accounting sync to Tally or Zoho Books — invoices, payments and customer records, on your schedule</li>
            <li data-in="">ERP and inventory connections over an API where one exists, scheduled file imports where it does not</li>
            <li data-in="">Webhook endpoints with signature checks and idempotency, so a repeated callback cannot double-charge</li>
            <li data-in="">Retries with back-off, a searchable log of every request and response, and alerts when a job gives up</li>
            <li data-in="">A one-page map of what talks to what, plus keys, credentials and documentation handed to your team</li>
          </ul>
          <div className="glance" data-in="">
            <h3>At a glance</h3>
            <dl className="facts">
              <div>
                <dt>Typical project</dt>
                <dd>₹25,000 – ₹1,50,000</dd>
              </div>
              <div>
                <dt>Single connection</dt>
                <dd>From ₹18,000</dd>
              </div>
              <div>
                <dt>Build time</dt>
                <dd>2–5 weeks</dd>
              </div>
              <div>
                <dt>Gateway & API fees</dt>
                <dd>Billed by the provider</dd>
              </div>
              <div>
                <dt>Handover</dt>
                <dd>Code, keys and docs</dd>
              </div>
            </dl>
            <Link className="btn" href="/contact/?service=Integrations">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
          </div>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">Money in, message out, books updated.</h2>
          <p data-in="">Three connections cover most of the retyping in a small business. We build them one at a time, in the order that saves your team the most hours first.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Payments</h3>
            <p>UPI, cards, netbanking and wallets through Razorpay or the gateway you already hold. Order status is driven by the gateway’s signed webhook, not by the customer’s browser — so an order is paid only when the money is. Refunds, partial refunds and settlement reports included.</p>
            <p className="uses">Razorpay, UPI, refunds, webhooks</p>
            <img className="ph-mono" src="/assets/img/delivery-driver-delivering-takeout.jpg" width="1600" height="1067" alt="Illustration of an order placed on a phone and a rider out for delivery" loading="lazy" srcSet="/assets/img/delivery-driver-delivering-takeout-480.webp 480w, /assets/img/delivery-driver-delivering-takeout-800.webp 800w, /assets/img/delivery-driver-delivering-takeout-1200.webp 1200w, /assets/img/delivery-driver-delivering-takeout.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>WhatsApp Business API</h3>
            <p>Order confirmations, dispatch updates, appointment reminders and payment links sent from your own verified business number. We write the templates, submit them to Meta for approval, and write delivery and read status back into your system so you can see what actually landed.</p>
            <p className="uses">Templates, notifications, verified number</p>
            <img className="ph-mono" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="kind" data-in="">
            <h3>Accounting & ERP sync</h3>
            <p>Invoices, receipts, customers and stock moved between your site, Tally, Zoho Books and the ERP — event by event or on a nightly schedule. Field mapping is agreed in writing first, and a reconciliation report shows you exactly which records crossed and which were rejected.</p>
            <p className="uses">Tally, Zoho Books, ERP, scheduled sync</p>
            <img className="ph-mono" src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A programmer writing and testing code at a desktop computer" loading="lazy" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <h2 className="bar-h" data-in="">Test keys first, live keys last.</h2>
        <p className="lead" data-in="" style={{"margin": "-32px 0 56px"}}>Nothing touches real money or real customers until the same flow has run end to end in a sandbox. Four to five weeks for a typical set of three connections.</p>
        <ol className="bar">
          <li style={{"flexGrow": "3"}}><div className="bar-seg">Days 1–3</div><h3>Map what exists</h3><p>First, we list every system holding the same record, who types into each one, and which is the source of truth when two disagree.</p></li>
          <li style={{"flexGrow": "15"}}><div className="bar-seg">Weeks 1–3</div><h3>Build in a sandbox</h3><p>Then test gateway keys, a sample WhatsApp template, a copy of your Tally company — replayed against fake data until the edge cases stop surprising us.</p></li>
          <li style={{"flexGrow": "5"}}><div className="bar-seg">Week 4</div><h3>Go live, watched</h3><p>Next, production keys on a quiet day, real transactions end to end, and the logs watched for the first few days of genuine volume.</p></li>
          <li style={{"flexGrow": "5"}}><div className="bar-seg">Week 5</div><h3>Alerts & handover</h3><p>Last, failure alerts point at your inbox, not only ours. You get the keys, the logs, the map of what talks to what, and 30 days of fixes.</p></li>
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
                "q": "Do we need the official WhatsApp Business API?",
                "a": "Only if your system needs to send messages on its own. If a person types every message, the free WhatsApp Business app is enough and we will say so rather than sell you an integration. The API is for order confirmations, reminders and status updates at volume, from a verified number, using templates Meta approves in advance. Meta charges per conversation and bills you directly, and template approval takes a few days — both are built into the quote and the schedule."
              },
              {
                "q": "What happens when a payment succeeds but our site does not update?",
                "a": "That is the exact failure the design prevents. The gateway is the source of truth: we verify its signed callback and set the order from that, never from the browser the customer closed too early. Handlers are idempotent, so a repeated callback cannot create a second order or a second charge. If a callback never arrives at all, a daily reconciliation job compares the gateway’s settlement report against your orders and flags every difference by name and amount."
              },
              {
                "q": "Can you connect to Tally? It runs on a PC in our office.",
                "a": "Usually yes, with a caveat worth saying before you pay anything. Tally Prime speaks XML over a local port on the machine it runs on, so a sync needs that machine switched on and reachable — either a connector service inside your network that pushes out, or a fixed link in. Zoho Books and most cloud ERPs are simpler because they have real APIs and are always on. We work out which category you fall into in the first conversation, and the quote says plainly what is required from your side."
              },
              {
                "q": "What if a third-party API changes or breaks?",
                "a": "Providers do change things, sometimes with short notice. Every integration logs its requests and responses, so when something shifts we can see exactly what came back instead of guessing from a blank screen. The first 30 days of fixes are included. After that most clients keep a small monthly retainer for upkeep, or simply call us when something breaks — either is fine. The code, the keys and the documentation are yours, so another developer can pick it up without starting over."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Tell us which two systems disagree.</h2>
        <div className="close-low">
          <p data-in="">Send a short list of the tools you run and where the retyping happens. We will reply with what can be connected, what genuinely cannot, and a fixed price for the piece worth doing first.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/?service=Integrations">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href="mailto:planorahtechnologies@gmail.com">Email us instead</a>
          </div>
        </div>
      </section>
    </>
  );
}
