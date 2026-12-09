import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/punjab/",
  "title": "Website & App Developers Across Punjab | Planorah Technologies",
  "description": "Website, app and software development for businesses in Ludhiana, Jalandhar, Amritsar, Patiala, Mohali, Chandigarh, Bathinda and across Punjab. Fixed quote in 48 hours."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/ludhiana-skyline-480.webp", { as: 'image', imageSrcSet: "/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="Across Punjab" path="/punjab/" />
        <h1 data-in="">Software for businesses across Punjab.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">Websites, Android and iOS apps, CRM and custom software for shops, factories, clinics, institutes and restaurants — built in Ludhiana, for the whole state.</p>
          <p style={{"marginBottom": "32px"}}>We work in English, Hindi and Punjabi, quote a fixed price within 48 hours, and hand every account over in your name.</p>
          <div className="acts">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <Link className="lnk" href="/services/">See what we build</Link>
          </div>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" src="/assets/img/ludhiana-skyline.jpg" width="1600" height="1096" alt="Rooftops of Ludhiana stretching to the horizon" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Ludhiana, where the studio is.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="split">
          <h2 className="sh" data-in="">Built in Ludhiana, for the whole state</h2>
          <div className="prose" data-in="">
            <p>Punjab runs on businesses that grew by word of mouth — a wholesaler in Ludhiana, a clinic in Jalandhar, a coaching institute in Patiala. Most of them now need the same things: to be found on Google, to take orders on a phone, and to stop running the day out of three spreadsheets and a diary.</p>
            <p>That is the work we do. A website or online store that opens in a second on a mid-range phone and shows up when someone searches for your trade in your city. An Android and iOS app your customers can pay through with UPI. A CRM or billing system built around how your counter and your godown already work, with your Excel and Tally data moved across. And a Google Business Profile with the pin on your actual door.</p>
            <p>The studio is in Karamsar Colony, New Subhash Nagar, Ludhiana. For clients in and around Ludhiana, Jalandhar and Amritsar we come in person for the parts that need it — the first meeting, staff training, kiosk installation, the week after launch. Everywhere else in Punjab, projects run over WhatsApp and video calls, with a working build on a link you can open every week.</p>
          </div>
          <aside className="side" data-in="">
            <figure>
              <img src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>Every sale at the counter, recorded once.</figcaption>
            </figure>
          </aside>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="big">
          <div className="bh" data-in="">
            <h2>Cities we work with</h2>
            <p>From the studio in Ludhiana we build for businesses across Punjab and the Chandigarh tricity — and, over WhatsApp and video calls, anywhere in India.</p>
          </div>
          <ul>
            <li data-in=""><span><b>Ludhiana</b> — our home city. Meetings at the studio or at your premises.</span></li>
            <li data-in=""><span><b>Jalandhar & Phagwara</b> — in-person visits for kick-off, training and launch.</span></li>
            <li data-in=""><span><b>Amritsar</b> — in-person visits for kick-off, training and launch.</span></li>
            <li data-in=""><span><b>Mohali, Chandigarh & Kharar</b> — projects run on calls and weekly build links.</span></li>
            <li data-in=""><span><b>Patiala, Khanna & Sangrur</b> — projects run on calls and weekly build links.</span></li>
            <li data-in=""><span><b>Bathinda, Moga & Barnala</b> — projects run on calls and weekly build links.</span></li>
            <li data-in=""><span><b>Hoshiarpur, Kapurthala, Pathankot & Firozpur</b> — projects run on calls and weekly build links.</span></li>
          </ul>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="kinds-h">
          <h2 data-in="">What Punjab businesses ask us for</h2>
          <p data-in="">The requests we hear most often, and the service that answers each one.</p>
        </div>
        <div className="kinds">
          <div className="kind" data-in="">
            <h3>Factories & wholesalers</h3>
            <p>Orders, dispatch, stock across godowns and payments due — in one system instead of registers and WhatsApp groups, with Tally kept in step.</p>
            <p className="uses"><Link className="lnk" href="/services/crm/">CRM & custom software <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link></p>
          </div>
          <div className="kind" data-in="">
            <h3>Shops & showrooms</h3>
            <p>A website and an app with one catalogue, UPI payments and orders that arrive on WhatsApp — and a listing that shows up on Google Maps.</p>
            <p className="uses"><Link className="lnk" href="/services/websites/">Websites & online stores <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link></p>
          </div>
          <div className="kind" data-in="">
            <h3>Clinics & hospitals</h3>
            <p>Online appointment booking, WhatsApp reminders the evening before, and one calendar for every doctor and branch.</p>
            <p className="uses"><Link className="lnk" href="/services/mobile/">Web & mobile apps <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link></p>
          </div>
          <div className="kind" data-in="">
            <h3>Schools, colleges & coaching</h3>
            <p>Admissions from enquiry to enrolment, fee reminders, and a website parents can actually use on their phones.</p>
            <p className="uses"><Link className="lnk" href="/services/crm/">Admissions & CRM systems <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link></p>
          </div>
          <div className="kind" data-in="">
            <h3>Restaurants & sweet shops</h3>
            <p>Direct ordering without the aggregator commission, one menu across outlets, and a Google profile for each branch.</p>
            <p className="uses"><Link className="lnk" href="/services/google/">Google presence <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link></p>
          </div>
        </div>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="qa-wrap">
          <div className="qh" data-in="">
            <h2>Questions from Punjab businesses</h2>
            <p>Ask anything else on <a className="lnk" href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a> or read the <Link className="lnk" href="/faq/">full FAQ</Link>.</p>
          </div>
          <div className="qs">
            <Faq items={[
              {
                "q": "Do you work with businesses outside Ludhiana?",
                "a": "Yes. We work with businesses across Punjab — Jalandhar, Amritsar, Patiala, Mohali, Chandigarh, Bathinda and smaller towns — and with clients elsewhere in India. Around Ludhiana, Jalandhar and Amritsar we come in person for the parts that need it; everywhere else the project runs over WhatsApp and video calls, with a working build you can open every week."
              },
              {
                "q": "How much does a website cost in Punjab?",
                "a": "Our websites start at ₹45,000 and most land between ₹45,000 and ₹1,80,000, depending on the number of pages, whether you sell online, and what it has to connect to. You get a fixed price in writing within 48 hours of sending your requirement, and that is the price you pay."
              },
              {
                "q": "Can you make an app for my shop or business?",
                "a": "Yes — Android and iOS from one codebase, with UPI and card payments, push notifications and an admin panel for your staff. Mobile apps typically take 6 to 10 weeks. We handle the Play Store and App Store submissions and put both accounts in your name."
              },
              {
                "q": "Do you speak Punjabi and Hindi?",
                "a": "Yes. Calls, WhatsApp messages and training sessions can be in Punjabi, Hindi or English — whichever your team is most comfortable with."
              },
              {
                "q": "Will my business show up on Google Maps?",
                "a": "We create or claim your Google Business Profile, get it verified, put the pin on your real entrance, fill in hours, photos and categories, and connect it to your website — the things that decide whether you appear when someone nearby searches for your trade."
              }
            ]} />
          </div>
        </div>
      </section>
      <section className="ch close" data-field="or" data-in-group="">
        <h2 data-in="">Tell us what your business needs.</h2>
        <div className="close-low">
          <p data-in="">A few lines on WhatsApp is enough — what it should do, who will use it, and by when. You get a fixed quote within 48 hours, wherever you are in Punjab.</p>
          <div className="acts" data-in="">
            <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            <a className="lnk" href={WA_DISCUSS} target="_blank" rel="noopener">Message us on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
