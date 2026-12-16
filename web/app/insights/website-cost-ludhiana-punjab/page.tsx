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
  "path": "/insights/website-cost-ludhiana-punjab/",
  "title": "How Much Does a Website Cost in Ludhiana & Punjab? (2026 Guide)",
  "description": "What decides the cost of a website for a business in Ludhiana and Punjab: landing pages, business sites and online stores, what changes the price, and the running costs.",
  "image": "/assets/img/programmer-writing-code-with-unit-tests.jpg",
  "article": {
    "headline": "How much does a website cost in Ludhiana and Punjab?",
    "date": "2026-11-19",
    "section": "Websites",
    "keywords": "website cost Ludhiana, website price Punjab, website development cost India, online store cost",
    "words": 1159
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/programmer-writing-code-with-unit-tests-480.webp", { as: 'image', imageSrcSet: "/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph hx-top" data-field="or" data-in-group="" data-scroll="leave">
        <FlutedLight fx={0.8} fy={0.8} />
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Insights", "href": "/insights/"}]} current="Website cost" path="/insights/website-cost-ludhiana-punjab/" />
        <h1><Words text="How much does a website cost in Ludhiana and Punjab?" /></h1>
        <div className="ph-body" data-in="">
          <p className="lead">What goes into a business website, an online store and a landing page, what moves the price, and what you keep paying after launch.</p>
          <p className="post-meta"><span>Planorah Technologies</span><span>19 November 2026</span><span>7 min read</span></p>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" src="/assets/img/programmer-writing-code-with-unit-tests.jpg" width="1404" height="936" alt="A developer writing and testing code at a desktop computer" srcSet="/assets/img/programmer-writing-code-with-unit-tests-480.webp 480w, /assets/img/programmer-writing-code-with-unit-tests-800.webp 800w, /assets/img/programmer-writing-code-with-unit-tests-1200.webp 1200w, /assets/img/programmer-writing-code-with-unit-tests.jpg 1404w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Most of a website’s cost is the hours that go into it.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="post" data-scroll="read">
          <nav className="toc" aria-label="On this page">
            <p>On this page</p>
            <a href="#short-answer">The short answer</a>
            <a href="#price-ranges">Price ranges by type of site</a>
            <a href="#what-changes">What changes the price</a>
            <a href="#running-costs">What it costs to run</a>
            <a href="#cheap-websites">About very cheap websites</a>
            <a href="#accurate-quote">How to get an accurate quote</a>
            <a href="#questions">Common questions</a>
          </nav>
          <article className="post-body">
            <h2 id="short-answer">The short answer</h2>
            <p>For a business in Ludhiana or anywhere in Punjab, a properly built business website from a studio is priced by what it has to do: the number of pages, whether it sells online, who edits it and what it connects to. At Planorah, professional websites <strong>start from ₹15,000</strong>. A simple site of five to fifteen pages sits at the lower end. An online store with a large catalogue, payments and stock sits at the upper end.</p>
            <p>Whatever the size, a site should be built to load fast, show up on Google and be handed over to you completely. Below is what decides where your site falls in that range, and what it costs to keep running afterwards.</p>
            <h2 id="price-ranges">Price ranges by type of site</h2>
            <div className="tbl">
              <table>
                <thead>
                  <tr>
                    <th>Type of website</th>
                    <th>Relative cost</th>
                    <th>Typical time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Single landing page</strong> for an ad campaign or a launch</td>
                    <td>Lower end of the range</td>
                    <td>Under a week</td>
                  </tr>
                  <tr>
                    <td><strong>Business website</strong>: 5 to 15 pages, a contact form, Google Maps, WhatsApp</td>
                    <td>Moderate</td>
                    <td>3 – 5 weeks</td>
                  </tr>
                  <tr>
                    <td><strong>Website with a CMS</strong> your team edits: products, blog, case studies</td>
                    <td>Higher</td>
                    <td>4 – 5 weeks</td>
                  </tr>
                  <tr>
                    <td><strong>Online store</strong>: catalogue, cart, UPI and card payments, stock</td>
                    <td>Highest of these</td>
                    <td>6 – 8 weeks</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>These rows show how the work grows, not a price list. Your quote depends on what your site actually needs to do, which is why we quote a fixed number only after reading your requirement.</p>
            <h2 id="what-changes">What changes the price</h2>
            <p>Two websites with the same number of pages can be priced very differently. These are the things that actually move the number:</p>
            <ul>
              <li><strong>Whether you sell online.</strong> A cart, checkout, payments through Razorpay or UPI, stock and order emails add the most work of anything on this list.</li>
              <li><strong>Who edits it after launch.</strong> If your team will update products, prices or posts themselves, the site needs a content management system with fields shaped to your content.</li>
              <li><strong>What it has to connect to.</strong> Tally, a CRM, WhatsApp order alerts, a booking calendar or Google Sheets each add a piece of integration work.</li>
              <li><strong>Design from scratch or adapted.</strong> A custom design for your brand takes longer than adapting an existing layout, but it is the difference between looking like your business and looking like a template.</li>
              <li><strong>Content.</strong> If the words and photos are ready, the site moves faster. Writing copy or arranging photography adds time.</li>
              <li><strong>Languages.</strong> A site in English and Hindi or Punjabi is more work than one language, mainly in content and testing.</li>
            </ul>
            <p className="callout"><b>Tip:</b> the single most useful thing you can tell a studio is your budget. It changes what they recommend more than any other detail, and a good studio will tell you if something cheaper does the job.</p>
            <h2 id="running-costs">What it costs to run</h2>
            <p>After launch, a website has small running costs that you pay to the providers directly. When the accounts are in your name, there is no margin added on top.</p>
            <div className="tbl">
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Typical cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Domain name (yourbusiness.in or .com)</td>
                    <td>About ₹800 – ₹1,500 a year</td>
                  </tr>
                  <tr>
                    <td>Hosting for a standard business site</td>
                    <td>From nothing to about ₹1,500 a month, depending on traffic</td>
                  </tr>
                  <tr>
                    <td>Content management system</td>
                    <td>Free at small volumes; about ₹1,000 – ₹4,000 a month with several editors</td>
                  </tr>
                  <tr>
                    <td>Maintenance retainer (optional)</td>
                    <td>Optional; scoped and quoted separately if you want it</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>A maintenance retainer is optional. Many businesses run their site for months without one, and come back only when they want something new.</p>
            <h2 id="cheap-websites">About very cheap websites</h2>
            <p>You will see websites offered for a few thousand rupees. Some are fine for what they are: a template with your name on it. Before you choose one, ask three questions:</p>
            <ol>
              <li><strong>Whose name is the domain and hosting in?</strong> If it is the seller’s, you do not own your site, and moving it later can be difficult or impossible.</li>
              <li><strong>How fast does it open on a phone over 4G?</strong> Most of your visitors in Punjab will arrive on a mid-range Android phone. A slow site loses them, and Google ranks it lower.</li>
              <li><strong>Can it grow?</strong> If you will want online orders, a booking system or a second language next year, check that the site can take them without starting again.</li>
            </ol>
            <h2 id="accurate-quote">How to get an accurate quote</h2>
            <p>You do not need a specification. A short message with these five things is enough to get a fixed price:</p>
            <ul>
              <li>What your business does and who your customers are</li>
              <li>What the website must do: show your work, take enquiries, sell online, take bookings</li>
              <li>Whether your team will edit it after launch</li>
              <li>Any website you like the look of</li>
              <li>Your budget and the date you need it by</li>
            </ul>
            <p>With Planorah you get a written scope and a fixed price before any work starts. Custom projects are paid in milestones set out in the quotation, invoiced in rupees with GST where it applies. You can read more about <Link href="/services/website-development/">how we build websites</Link>.</p>
            <h2 id="questions">Common questions</h2>
            <div className="qs">
              <Faq items={[
                {
                  "q": "Is GST included in website prices?",
                  "a": "Prices are usually quoted before GST, and GST is added on the invoice where it applies. Ask any studio to confirm this in writing so there is no surprise on the final bill."
                },
                {
                  "q": "How long does it take to build a website?",
                  "a": "Three to five weeks for most business websites, counted from the day the content is ready. A single landing page is usually under a week, and an online store with payments and a large catalogue takes six to eight weeks."
                },
                {
                  "q": "Will I own my website?",
                  "a": "You should. Make sure the domain, hosting and source code are in your name. At Planorah every account is created in your name or transferred to it at handover, so you can move to another studio later without needing anything from us."
                },
                {
                  "q": "Do I need to pay every month for my website?",
                  "a": "Only the small running costs: the domain once a year and hosting, which can be free for a small site. A maintenance retainer is optional."
                }
              ]} />
            </div>
            <div className="post-cta">
              <p>Want a fixed price for your website?</p>
              <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
