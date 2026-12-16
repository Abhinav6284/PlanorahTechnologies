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
  "path": "/insights/excel-tally-to-crm-guide/",
  "title": "From Excel & Tally to a CRM: A Practical Guide for Punjab Businesses",
  "description": "When to move your business off Excel sheets and registers, how a CRM works with Tally, how your old data is moved across safely, and what custom software costs.",
  "image": "/assets/img/cashier-handing-receipt.jpg",
  "article": {
    "headline": "From Excel and Tally to a CRM: a practical guide",
    "date": "2026-11-19",
    "section": "Business software",
    "keywords": "CRM for small business India, Tally integration, custom software Ludhiana, Excel to CRM",
    "words": 958
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/cashier-handing-receipt-480.webp", { as: 'image', imageSrcSet: "/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph hx-top" data-field="or" data-in-group="" data-scroll="leave">
        <FlutedLight fx={0.8} fy={0.8} />
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Insights", "href": "/insights/"}]} current="Excel & Tally to CRM" path="/insights/excel-tally-to-crm-guide/" />
        <h1><Words text="From Excel and Tally to a CRM: a practical guide" /></h1>
        <div className="ph-body" data-in="">
          <p className="lead">Registers, Excel sheets and WhatsApp groups carry a growing business a long way, until they don’t. How to tell it is time, and how to move without losing a single record.</p>
          <p className="post-meta"><span>Planorah Technologies</span><span>19 November 2026</span><span>7 min read</span></p>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Every sale, recorded once and seen everywhere.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="post" data-scroll="read">
          <nav className="toc" aria-label="On this page">
            <p>On this page</p>
            <a href="#signs">Six signs you have outgrown spreadsheets</a>
            <a href="#what-a-crm-does">What a CRM actually does</a>
            <a href="#buy-or-build">Buy one, or have one built?</a>
            <a href="#tally">Working alongside Tally</a>
            <a href="#moving-data">Moving your old data safely</a>
            <a href="#cost">Cost and timeline</a>
            <a href="#questions">Common questions</a>
          </nav>
          <article className="post-body">
            <h2 id="signs">Six signs you have outgrown spreadsheets</h2>
            <p>Excel is a brilliant tool. The trouble starts when several people depend on the same sheet. If three or more of these sound familiar, it is time to look at a proper system:</p>
            <ol>
              <li>The same customer or product exists in three files, and they disagree.</li>
              <li>Staff phone or WhatsApp each other to ask whether stock is available or an order has gone out.</li>
              <li>Follow-ups on quotations depend on one person remembering.</li>
              <li>The monthly report takes someone two days to put together by hand.</li>
              <li>Nobody knows who changed a price, or when.</li>
              <li>When one key person is on leave, part of the business stops.</li>
            </ol>
            <h2 id="what-a-crm-does">What a CRM actually does</h2>
            <p>CRM stands for customer relationship management, but for most businesses in Punjab it means something broader: <strong>one place where leads, quotations, orders, stock, payments due and staff tasks all live</strong>, with each person seeing the part they need.</p>
            <ul>
              <li><strong>One record per customer and product</strong>: edited once, seen everywhere.</li>
              <li><strong>Roles</strong>: the counter sees orders, accounts sees payments, the owner sees everything.</li>
              <li><strong>Alerts on WhatsApp and email</strong> when a quotation is sent, a payment is overdue or stock falls below the reorder level, so people stop chasing each other.</li>
              <li><strong>An audit trail</strong>: who changed what, and when.</li>
              <li><strong>Reports that build themselves</strong> and export to Excel whenever you want them.</li>
            </ul>
            <h2 id="buy-or-build">Buy one, or have one built?</h2>
            <p>Be honest with yourself here. Off-the-shelf tools such as Zoho CRM are good, inexpensive, and often enough for a sales team that simply needs to track leads. If one of them fits how you work, buy it. It will cost less than having anything built.</p>
            <p>Custom software makes sense when the off-the-shelf tools force your team to work around them, because your business has a process that is genuinely its own:</p>
            <ul>
              <li>A manufacturer tracking orders through cutting, stitching and dispatch across two units</li>
              <li>A wholesaler with dealer-specific price lists and credit limits</li>
              <li>A clinic group with one calendar across branches and WhatsApp reminders</li>
              <li>An institute running admissions from enquiry to enrolment with several counsellors</li>
            </ul>
            <p>A custom system is built around how your counter, godown and office already work, so your team learns it in a day rather than changing how they work to suit the software.</p>
            <h2 id="tally">Working alongside Tally</h2>
            <p>Most businesses keep Tally for accounts and want the new system to stay in step with it. That is usually possible, with one practical detail worth knowing before you pay for anything.</p>
            <p><strong>Tally Prime runs on a computer in your office</strong> and talks to other software through that machine. So a sync needs that computer switched on and reachable, either through a small connector running inside your office network, or a fixed connection in. Cloud accounting tools like Zoho Books are simpler, because they are always online and have proper connections built in.</p>
            <p className="callout"><b>Ask before you start:</b> any good developer should tell you in the first conversation which of these applies to you, and the quote should say plainly what is needed from your side.</p>
            <h2 id="moving-data">Moving your old data safely</h2>
            <p>Your existing Excel sheets and Tally exports are valuable. A careful migration looks like this:</p>
            <ol>
              <li><strong>Collect the exports</strong>: Excel, CSV, Tally, or whatever your current system can produce.</li>
              <li><strong>Map the columns</strong> to the new records: which column is the customer, the GST number, the credit limit.</li>
              <li><strong>Run a duplicate and consistency check</strong>, and review it before anything is loaded.</li>
              <li><strong>Get a list of rows that could not be matched</strong>, to decide on. Nothing should be quietly dropped.</li>
              <li><strong>Keep the old files untouched</strong>, so there is always something to compare against.</li>
            </ol>
            <p>Then roll out to one team first, say the sales counter, for a week, fix what they find, and bring the rest of the business on after.</p>
            <h2 id="cost">Cost and timeline</h2>
            <p>A custom CRM or business system from Planorah starts from <strong>₹50,000</strong>; the final price depends on how many teams use it and what it connects to, and is fixed in writing before work begins. You get the code, the database and the documentation, plus 30 days of fixes after launch, with an optional maintenance retainer after that.</p>
            <p>You can read more about <Link href="/services/crm-development/">how we build CRM and custom software</Link> and <Link href="/services/custom-software-development/">how we connect it to Tally, Zoho, WhatsApp and payments</Link>.</p>
            <h2 id="questions">Common questions</h2>
            <div className="qs">
              <Faq items={[
                {
                  "q": "Will my staff be able to use it?",
                  "a": "Yes, if it is built around how they already work. Usually one training session is enough. Training on handover day, a recorded walkthrough, and calls in Punjabi, Hindi or English all help."
                },
                {
                  "q": "Can I still get my data out into Excel?",
                  "a": "You should always be able to. Every record should export to CSV or Excel on demand. Data you cannot get out is data you do not really own."
                },
                {
                  "q": "Does it work on phones and tablets?",
                  "a": "Yes. A web-based system works on a computer at the counter, a tablet in the godown and a phone in the field, with the screens arranged for each."
                }
              ]} />
            </div>
            <div className="post-cta">
              <p>Tell us how your business runs today.</p>
              <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
