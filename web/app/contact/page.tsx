import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import EnquiryForm from '@/components/EnquiryForm';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WA_DISCUSS } from '@/lib/site';

const info: PageInfo = {
  "path": "/contact/",
  "title": "Contact Planorah — Software & App Developers in Ludhiana",
  "description": "Send your requirement on WhatsApp or email. Studio at Karamsar Colony, New Subhash Nagar, Ludhiana. Reply within one working day, fixed quote in 48 hours."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph" data-field="or" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="Contact" path="/contact/" />
        <h1 data-in="">Tell us what you need built.</h1>
        <div className="ph-body" data-in="">
          <p className="lead">The form below opens WhatsApp with your enquiry already written out, so it takes one tap to send.</p>
          <p style={{"marginBottom": "32px"}}>A plain message works just as well — a paragraph about the problem is enough for us to quote from, and you get a reply within one working day.</p>
          <div className="acts">
            <a className="btn" href="#enquiry">Fill in the form <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></a>
            <a className="lnk" href={WA_DISCUSS} target="_blank" rel="noopener">Message us directly</a>
          </div>
        </div>
        <figure className="ph-fig ph-map" data-in="">
          <iframe className="map" src="https://maps.google.com/maps?q=14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007&z=16&output=embed" title="Map: Planorah Technologies, 14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          <figcaption>14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007 · <a href="https://www.google.com/maps/dir/?api=1&destination=14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007" target="_blank" rel="noopener">Get directions</a></figcaption>
        </figure>
      </section>
      <section className="ch" data-field="bk" id="enquiry" data-in-group="">
        <div className="enq">
          <div className="enq-l">
            <h2 data-in="">One form, one tap.</h2>
            <p data-in="">Fill this in and it arrives as a formatted message in our WhatsApp. No call centre, no ticket number — you talk to the people who will build it.</p>
            <ul data-in="">
              <li>A fixed quote, not an hourly guess</li>
              <li>Reply within one working day</li>
              <li>Your idea stays yours — NDA on request</li>
            </ul>
            <div className="direct" data-in="">
              <a href={WA_DISCUSS} target="_blank" rel="noopener"><i>WhatsApp</i> <span>+91 77102 23342</span></a>
              <a href="mailto:planorahtechnologies@gmail.com"><i>Email</i> planorahtechnologies@gmail.com</a>
              <a href="#google"><i>Google</i> Find Planorah on Google</a>
              <a href="https://www.instagram.com/planorahtechnologies/" target="_blank" rel="noopener"><i>Instagram</i> @planorahtechnologies</a>
              <a href="https://www.google.com/maps/search/?api=1&query=14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007" target="_blank" rel="noopener"><i>Studio</i> 14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007</a>
            </div>
            <figure data-in="">
              <img className="ph-mono" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" loading="lazy" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
            </figure>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <section className="ch" data-field="wh" id="google" data-in-group="">
        <div className="rows">
          <div data-in="">
            <h2>Planorah on Google.</h2>
            <img className="pic ph-mono" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" loading="lazy" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div data-in="">
            <p className="small" style={{"fontSize": "var(--s-body)", "letterSpacing": "0", "lineHeight": "1.5", "maxWidth": "60ch"}}>Our Business Profile carries our hours, location, photos and reviews. Open it to get directions, call us in one tap, or leave a review after we deliver.</p>
          </div>
          <a href="https://www.google.com/search?q=Planorah+Technologies" target="_blank" rel="noopener" data-in=""><span>View our Google profile</span><span className="go"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></span></a>
          <a href="https://www.google.com/maps/dir/?api=1&destination=14726/L,+Karamsar+Colony,+New+Subhash+Nagar,+Ludhiana,+Punjab+141007" target="_blank" rel="noopener" data-in=""><span>Get directions</span><span className="go"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></span></a>
          <a href="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID" target="_blank" rel="noopener" data-in=""><span>Write a review</span><span className="go"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></span></a>
        </div>
      </section>
      <section className="ch" data-field="or" data-in-group="">
        <div className="four-h">
          <h2 data-in="">When you will hear back.</h2>
          <p data-in="">We are a small team in Ludhiana, so your message reaches a person who builds software rather than a queue that routes it to one.</p>
        </div>
        <div className="four">
          <div data-in="">
            <p className="fig">1 hour</p>
            <p>typical reply on WhatsApp during working hours. Anything sent overnight is answered first thing the next morning.</p>
          </div>
          <div data-in="">
            <p className="fig">48 hours</p>
            <p>from a clear requirement to a written scope with a fixed price and a launch date, at no cost to you.</p>
          </div>
          <div data-in="">
            <p className="fig">Mon–Fri</p>
            <p>10am to 7pm IST. Weekend messages are read but usually answered on Monday morning.</p>
          </div>
          <div data-in="">
            <p className="fig">3</p>
            <p>languages we work in — English, Hindi and Punjabi, on calls and in writing.</p>
          </div>
        </div>
      </section>
      <section className="ch mapband" data-field="bk">
        <figure>
          <img className="drift ph-mono" src="/assets/img/ludhiana-skyline.jpg" width="1920" height="1315" alt="Rooftops of Ludhiana stretching to the horizon" loading="lazy" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption><h2>Ludhiana, Punjab.</h2>Where your message lands. Rooftops of the city, 2021.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="bk" data-in-group="">
        <div className="qa-wrap">
          <div className="qh" data-in="">
            <h2>Getting started, answered.</h2>
            <p>Before you write. More on the <Link className="lnk" href="/faq/">FAQ page</Link>.</p>
            <img className="ph-mono" src="/assets/img/cashier-handing-receipt.jpg" width="1600" height="1126" alt="A cashier handing a receipt to a customer across a shop counter" loading="lazy" srcSet="/assets/img/cashier-handing-receipt-480.webp 480w, /assets/img/cashier-handing-receipt-800.webp 800w, /assets/img/cashier-handing-receipt-1200.webp 1200w, /assets/img/cashier-handing-receipt.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          </div>
          <div className="qs">
            <Faq items={[
              {
                "q": "What should I put in a first message?",
                "a": "What the software has to do, who will use it, and when you need it live. Two or three sentences is genuinely enough. If you have a budget in mind, say it — that single detail changes what we recommend more than any other. You do not need a specification, wireframes, or a decision about which technology to use; those are our job, and we would rather make them after understanding the problem than before."
              },
              {
                "q": "Will you sign an NDA before I share details?",
                "a": "Yes. Send us your standard NDA and we will sign it, usually the same day, or ask and we will send ours. Even without one, we do not publish client work without permission and we do not reuse your code, data or designs on someone else's project. If your idea is the sensitive part, send the shape of the problem first and hold the specifics until the paperwork is done."
              },
              {
                "q": "Do you work with clients outside Punjab?",
                "a": "Yes. We are based in Ludhiana and meet clients in person around Punjab, but most projects run entirely over WhatsApp, email and video calls — which works the same whether you are in Delhi, Mumbai or outside India. Indian clients pay by bank transfer or UPI, and we invoice with GST. For clients abroad we invoice by bank transfer and work to your time zone for calls."
              },
              {
                "q": "Is there a minimum project size?",
                "a": "We take on projects from roughly ₹40,000 upwards. Below that, agreeing a fixed scope and a fixed price costs more than the work is worth, and you are usually better served by a good template or an off-the-shelf tool — if we know which one fits, we will name it rather than sell you something bigger. At the other end there is no size that worries us; larger systems just get broken into phases with their own scopes and dates."
              }
            ]} />
          </div>
        </div>
      </section>
    </>
  );
}
