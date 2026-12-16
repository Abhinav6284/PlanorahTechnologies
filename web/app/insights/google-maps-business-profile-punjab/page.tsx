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
  "path": "/insights/google-maps-business-profile-punjab/",
  "title": "How to Get Your Business on Google Maps in Punjab (Step by Step)",
  "description": "A step-by-step guide for Punjab businesses: create and verify your Google Business Profile, put the pin on your real door, and show up when nearby customers search.",
  "image": "/assets/img/smartphone-with-navigation-map-app.jpg",
  "article": {
    "headline": "How to get your business on Google Maps in Punjab",
    "date": "2026-11-19",
    "section": "Google presence",
    "keywords": "Google Business Profile Punjab, Google Maps listing Ludhiana, local SEO Punjab, Google My Business",
    "words": 1083
  }
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  preload("/assets/img/smartphone-with-navigation-map-app-480.webp", { as: 'image', imageSrcSet: "/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w", imageSizes: "(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px", fetchPriority: 'high' });
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph hx-top" data-field="or" data-in-group="" data-scroll="leave">
        <FlutedLight fx={0.8} fy={0.8} />
        <Crumbs items={[{"label": "Home", "href": "/"}, {"label": "Insights", "href": "/insights/"}]} current="Google Maps" path="/insights/google-maps-business-profile-punjab/" />
        <h1><Words text="How to get your business on Google Maps in Punjab" /></h1>
        <div className="ph-body" data-in="">
          <p className="lead">When someone in Ludhiana searches for your trade, the first thing they see is a map with three businesses on it. Here is how to be one of them, step by step.</p>
          <p className="post-meta"><span>Planorah Technologies</span><span>19 November 2026</span><span>8 min read</span></p>
        </div>
        <figure className="ph-fig" data-in="">
          <img fetchPriority="high" src="/assets/img/smartphone-with-navigation-map-app.jpg" width="1600" height="1200" alt="A hand holding a smartphone with a map app open" srcSet="/assets/img/smartphone-with-navigation-map-app-480.webp 480w, /assets/img/smartphone-with-navigation-map-app-800.webp 800w, /assets/img/smartphone-with-navigation-map-app-1200.webp 1200w, /assets/img/smartphone-with-navigation-map-app.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
          <figcaption>Most local searches end on a map, not a website.</figcaption>
        </figure>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="post" data-scroll="read">
          <nav className="toc" aria-label="On this page">
            <p>On this page</p>
            <a href="#why">Why the map matters</a>
            <a href="#steps">Eight steps to a listing that works</a>
            <a href="#verification">Verification, and how long it takes</a>
            <a href="#ranking">What decides who shows first</a>
            <a href="#mistakes">Mistakes that hold listings back</a>
            <a href="#questions">Common questions</a>
          </nav>
          <article className="post-body">
            <h2 id="why">Why the map matters</h2>
            <p>Search for “sweet shop near me”, “dentist in Jalandhar” or “steel almirah Ludhiana” on a phone, and Google shows a map with a short list of businesses before any website. People tap the one that looks open, close and well reviewed, and call the number shown, often without ever visiting a website.</p>
            <p>That list comes from <strong>Google Business Profile</strong> (it used to be called Google My Business). It is free, and for most shops, clinics, showrooms, institutes and restaurants in Punjab it brings in more customers than anything else online.</p>
            <h2 id="steps">Eight steps to a listing that works</h2>
            <ol>
              <li><strong>Check whether you already have a listing.</strong> Search your business name and city on Google Maps. Customers or Google itself sometimes create one. If it exists, choose “Own this business?” to claim it rather than making a second one.</li>
              <li><strong>Create the profile.</strong> Go to business.google.com with a Google account you will keep, ideally one in the business’s name, not a staff member’s personal account.</li>
              <li><strong>Use your real business name.</strong> Exactly as it appears on your board and bills. Adding words like “Best Website Company Ludhiana” to the name breaks Google’s rules and can get the listing suspended.</li>
              <li><strong>Choose the right primary category.</strong> This matters more than almost anything else. Pick the most specific one that fits (“Software company”, “Dental clinic”, “Sweet shop”) and add secondary categories only if they are genuinely true.</li>
              <li><strong>Put the pin on your actual entrance.</strong> Google often drops the pin in the middle of a building or on the wrong street. Drag it to the door customers walk through. If you visit customers instead (a plumber, a tutor), set a service area and hide the address.</li>
              <li><strong>Fill in every field.</strong> Phone number, website, opening hours (including holiday hours for Diwali and Gurpurab), services or products with prices, and a short description in plain language.</li>
              <li><strong>Add real photos.</strong> The board outside, the inside of the shop, your team, your products. Listings with real photos get far more calls and direction requests than empty ones.</li>
              <li><strong>Connect your website.</strong> Use the same name, address and phone number on your website as on the profile, so Google can match them up.</li>
            </ol>
            <p className="callout"><b>Tip:</b> keep the name, address and phone number identical everywhere: the profile, your website, Justdial, IndiaMART, Facebook. Small differences confuse Google about which listing is the real you.</p>
            <h2 id="verification">Verification, and how long it takes</h2>
            <p>Google needs to confirm that your business really exists at that address before your profile shows fully. Depending on your business, it offers one or more of these:</p>
            <ul>
              <li><strong>Video recording</strong>: usually the fastest. A short, continuous video showing your signboard, the street outside, the inside of your premises and something that proves you run it, like a counter, equipment or keys to a shutter.</li>
              <li><strong>Phone or email code</strong>: offered to some businesses, and instant when it is.</li>
              <li><strong>Postcard</strong>: the slowest. A card with a code is posted to your address and can take a couple of weeks, occasionally needing a second request.</li>
            </ul>
            <p>In our experience verification takes <strong>between two days and two weeks</strong>, and nobody can speed it up. Start it on day one and get everything else ready while it runs.</p>
            <h2 id="ranking">What decides who shows first</h2>
            <p>Google says local results depend mainly on three things:</p>
            <ul>
              <li><strong>Relevance</strong>: how well your profile matches what was searched. This is where the right category, a complete description and a list of your services help.</li>
              <li><strong>Distance</strong>: how far you are from the person searching. You cannot change this, which is why an accurate pin matters.</li>
              <li><strong>Prominence</strong>: how well known and trusted you are. Reviews, a good website, and mentions of your business elsewhere online all count.</li>
            </ul>
            <p>The practical part you control is reviews. Ask every happy customer (a WhatsApp message with your review link the same day works well) and reply to every review, good or bad, within a couple of days. Never buy reviews or offer discounts in exchange for them; it breaks Google’s rules and can get the profile removed.</p>
            <h2 id="mistakes">Mistakes that hold listings back</h2>
            <ul>
              <li>Two or more listings for the same business, splitting your reviews</li>
              <li>The pin on the wrong building, so customers ring you for directions</li>
              <li>Opening hours that are wrong on holidays, so people arrive to a closed shutter</li>
              <li>A personal Gmail of a staff member who has since left owning the profile</li>
              <li>Keywords or city names stuffed into the business name</li>
              <li>No photos, or only a logo</li>
            </ul>
            <p>If you would rather not do this yourself, <Link href="/services/google-business-profile/">we set up and verify Google Business Profiles</Link> for businesses across Punjab, put the pin on the right door, connect Search Console and Analytics, and hand every account over in your name. You can also read about <Link href="/about/">how we work</Link>.</p>
            <h2 id="questions">Common questions</h2>
            <div className="qs">
              <Faq items={[
                {
                  "q": "Is a Google Business Profile free?",
                  "a": "Yes. Creating, verifying and running a profile costs nothing. You only pay if you choose to run Google Ads or hire someone to set it up and manage it."
                },
                {
                  "q": "Can I list a business that works from home?",
                  "a": "Yes. Set a service area, meaning the cities or districts you cover, and hide your home address. Your profile can still show in local searches without your address being public."
                },
                {
                  "q": "How long until my business shows on Google Maps?",
                  "a": "Usually within a few days of verification, which itself takes two days to two weeks. Ranking higher in the map results builds over weeks and months as reviews and photos accumulate."
                },
                {
                  "q": "Do I still need a website if I have a Google profile?",
                  "a": "A profile alone gets you calls. A website alongside it, with the same name, address and phone, helps Google trust your listing, gives customers somewhere to see your full range, and lets you appear in searches the map does not cover."
                }
              ]} />
            </div>
            <div className="post-cta">
              <p>Want your business set up properly on Google?</p>
              <Link className="btn" href="/contact/">Send your requirement <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
