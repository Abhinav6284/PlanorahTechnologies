import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { PageHead } from '@/components/Blocks';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { EMAIL, PHONE, PHONE_HREF } from '@/lib/site';

const info: PageInfo = {
  path: '/privacy-policy/',
  title: 'Privacy Policy | Planorah Technologies',
  description: 'What Planorah Technologies collects through this website, why, who processes it, how long it is kept and how to have it corrected or deleted.',
};
export const metadata: Metadata = pageMeta(info);

/*
  Updated for the new inquiry form, which stores inquiries on our server (previously the form only opened WhatsApp).
  REVIEW BEFORE LAUNCH: name the actual database host, notification service and hosting provider in the
  "Who processes it" section once they are chosen, and have the policy checked against the DPDP Act, 2023.
*/
export default function Privacy() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="Privacy policy" path={info.path} title="Privacy policy"
        lead="What we collect through this website, why we collect it, who processes it, how long we keep it, and how to have it removed. Last updated: December 2026." />
      <section className="section tone-grey legal">
        <div className="wrap prose">
          <h2>What this policy covers</h2>
          <p>This policy applies to this website and to inquiries you send us through it, on WhatsApp, by phone or by email. It is published by Planorah Technologies, Ludhiana, Punjab, India. It does not cover software we build for clients; their own privacy policies govern their users’ data.</p>

          <h2>What we collect</h2>
          <p><b>Through the inquiry form and the “Get a quote” questions:</b> your name, your business name (optional), a phone number or email address, the service and options you selected, your message, and optionally a budget range and timeline. These reach our team as an email. With the inquiry we also record the page you sent it from, how you arrived at the site (for example the referring website or campaign tags in the link), your browser’s user agent, and a one-way hashed form of your IP address used only to limit abuse. If you completed the assessment on the home page, your four multiple-choice answers are included.</p>
          <p><b>Through the assessment:</b> your answers stay in your browser. Only the anonymous fact that the assessment was started or completed, and which recommendation was shown, is recorded as an analytics event, and only if you accept analytics.</p>
          <p><b>Through analytics, if you accept it:</b> Google Analytics records aggregate statistics such as pages viewed, approximate region, device type and how visitors arrived. Until you accept, analytics runs in a cookieless mode with storage denied. We never send your name, phone number, email or message to analytics.</p>
          <p><b>Through our ads, if you accept cookies:</b> if you reached us by clicking a Google ad, Google Ads can record that the click led to an inquiry, a call or a WhatsApp tap, so we know which ads are worth paying for. We do not use it to show you ads on other sites.</p>
          <p><b>If you contact us directly</b> on WhatsApp, by phone or email, we hold whatever you choose to send.</p>

          <h2>How we use it</h2>
          <p>To reply to your inquiry, ask the questions we need to scope the work, and prepare a proposal. If the project goes ahead, your details become the contact record for that work. We use attribution data in aggregate, to understand which pages and channels bring inquiries. We do not sell or rent your details, and we do not add you to a newsletter.</p>

          <h2>Who processes it</h2>
          <ul>
            <li>Our hosting provider, which serves the website and runs the inquiry service.</li>
            <li>Our database provider, which stores inquiries.</li>
            <li>A notification service we may use to alert our team about a new inquiry.</li>
            <li>Google, for analytics and for measuring our ads if you accept it, and for email.</li>
            <li>WhatsApp (Meta), if you choose to message us there.</li>
          </ul>
          <p>We share information with anyone else only when you ask us to, or where the law requires it.</p>

          <h2>How long we keep it</h2>
          <p>Inquiries that do not become projects are deleted after about 24 months. Client records, contracts and invoices are kept for as long as Indian tax and accounting rules require.</p>

          <h2>Security</h2>
          <p>The site is served over HTTPS. Inquiries are stored in access-controlled systems, and only the people who handle inquiries can read them. No system is perfectly secure; if an incident affected your information, we would tell you what happened and what we are doing about it.</p>

          <h2>Cookies and local storage</h2>
          <p>Analytics and ad measurement cookies are set only after you accept them. The site also stores a few small values in your browser: your cookie choice, the page you first landed on and any campaign tags in the link (so an inquiry can be attributed), and an anonymous random identifier used only if we run an A/B test. None of these identify you.</p>

          <h2>Your rights</h2>
          <p>You can ask what we hold about you, ask us to correct it, or ask us to delete it, under India’s Digital Personal Data Protection Act, 2023. Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={PHONE_HREF}>{PHONE}</a>. A single sentence is enough.</p>

          <h2>Changes</h2>
          <p>If we change how we handle personal data, we will update this page and the date at the top.</p>
        </div>
      </section>
    </>
  );
}
