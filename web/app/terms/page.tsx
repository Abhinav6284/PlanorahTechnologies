import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';

const info: PageInfo = {
  "path": "/terms/",
  "title": "Terms of Service | Planorah Technologies",
  "description": "Terms of Service for Planorah Technologies: scope, service plans, payment, GST, cancellation and refunds, renewals, ownership, support and governing law."
};

export const metadata: Metadata = pageMeta(info);

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="ch ph ph-plain" data-field="bk" data-in-group="">
        <Crumbs items={[{"label": "Home", "href": "/"}]} current="Terms" path="/terms/" />
        <h1 data-in="">Terms of service</h1>
        <div className="ph-body" data-in="">
          <p className="lead">The terms that apply to every quotation, service agreement and invoice from Planorah Technologies — scope, service plans, payment, renewals, ownership and support.</p>
          <p style={{"marginTop": "24px"}}>Last updated: November 2026</p>
        </div>
      </section>
      <section className="ch" data-field="wh" data-in-group="">
        <div className="legal">
          <div className="legal-in" data-in="">
            <h2>1. General provisions</h2>
            <p>These Terms of Service govern the services provided by Planorah Technologies to its customers. By accepting a quotation, executing a service agreement or making payment after receiving these terms, the customer agrees to the applicable terms and conditions.</p>
            <h2>2. Scope of services</h2>
            <p>Planorah Technologies provides website development, software development, mobile application development, CRM solutions, hosting, digital business solutions, maintenance and business automation services.</p>
            <p>Only services and deliverables expressly mentioned in the accepted quotation, service agreement or order confirmation shall be included in the agreed pricing.</p>
            <h2>3. Service duration</h2>
            <p>Services may be offered under six-month, annual or customised service plans.</p>
            <ul>
              <li>Six-month plans remain valid for six calendar months from the agreed activation date.</li>
              <li>Annual plans remain valid for twelve calendar months from the agreed activation date.</li>
              <li>Service commencement and expiry dates shall be communicated to the customer.</li>
              <li>Unused service periods shall not automatically carry forward.</li>
            </ul>
            <h2>4. Payment terms</h2>
            <p>Subscription-based services shall be payable in advance unless otherwise agreed in writing.</p>
            <p>Custom development projects may be subject to milestone-based payments as specified in the accepted quotation.</p>
            <p>Applicable GST and statutory taxes shall be charged in accordance with Indian law.</p>
            <h2>5. Cancellation and refund policy</h2>
            <p>Payments made towards services that have already commenced, completed development work, domain registrations, hosting purchases and third-party subscriptions are generally non-refundable, subject to applicable law.</p>
            <p>Cancellation requests must be submitted in writing. Any eligible refund shall be determined according to the work completed, costs incurred and applicable service agreement.</p>
            <h2>6. Renewal policy</h2>
            <p>Service plans must be renewed before their expiry to ensure continuity.</p>
            <p>Renewal pricing may differ from introductory or promotional pricing. Any revised renewal charges shall be communicated before the renewal date.</p>
            <p>Renewals shall not be automatically charged without appropriate customer authorisation.</p>
            <h2>7. Late payments and service suspension</h2>
            <p>Planorah Technologies reserves the right to suspend applicable subscription, hosting, maintenance or support services in the event of overdue payments, following reasonable notice.</p>
            <p>Restoration of suspended services may be subject to clearance of outstanding dues and any previously disclosed restoration charges.</p>
            <h2>8. Additional work and modifications</h2>
            <p>Any functionality, design changes, integrations, revisions or additional requirements outside the agreed project scope shall be treated as additional work and may attract separate charges.</p>
            <p>Such work shall commence upon customer approval of the revised quotation.</p>
            <h2>9. Customer responsibilities</h2>
            <p>The customer shall provide accurate information, necessary content, approvals, credentials and other resources required for service delivery.</p>
            <p>Delays caused by incomplete information, delayed approvals or unavailable resources may result in revised delivery timelines.</p>
            <p>The customer is responsible for ensuring that supplied content does not violate applicable laws or third-party intellectual property rights.</p>
            <h2>10. Domain, hosting and third-party services</h2>
            <p>Domain registrations, hosting infrastructure, APIs, payment gateways, premium plugins and other third-party services may be governed by their respective providers’ terms.</p>
            <p>Changes in third-party pricing, availability or policies may affect the cost or functionality of the services.</p>
            <p>Planorah Technologies shall not be responsible for third-party interruptions beyond its reasonable control.</p>
            <h2>11. Maintenance and technical support</h2>
            <p>Maintenance and technical support shall be provided according to the purchased service plan.</p>
            <p>New feature development, major redesigns, additional integrations and modifications outside the agreed maintenance scope may be charged separately.</p>
            <h2>12. Intellectual property and ownership</h2>
            <p>Ownership of customer-specific deliverables shall be governed by the accepted quotation or service agreement and any applicable intellectual property assignment.</p>
            <p>Planorah Technologies retains ownership of its pre-existing frameworks, reusable components, proprietary tools and internal development systems unless expressly agreed otherwise.</p>
            <p>Any agreed transfer of ownership shall be subject to completion of the applicable payments and contractual requirements.</p>
            <h2>13. Confidentiality and data protection</h2>
            <p>Planorah Technologies shall take reasonable measures to protect confidential customer information and shall process customer data in accordance with applicable laws and agreed contractual obligations.</p>
            <p>Both parties agree not to disclose confidential business information without appropriate authorisation, except where legally required.</p>
            <h2>14. Service expiry and data retention</h2>
            <p>Upon expiry or termination of a service plan, hosting, maintenance, support and other subscription-based services may be discontinued.</p>
            <p>Customers shall be provided reasonable notice and an opportunity to retrieve eligible customer-owned data, subject to the applicable service agreement and legal requirements.</p>
            <h2>15. Limitation of liability</h2>
            <p>To the extent permitted by applicable law, Planorah Technologies shall not be liable for indirect or consequential losses arising from service interruptions, third-party failures, customer misuse or circumstances beyond its reasonable control.</p>
            <p>Nothing in these terms excludes liability that cannot lawfully be excluded.</p>
            <h2>16. Force majeure</h2>
            <p>Neither party shall be held responsible for delays or failures caused by circumstances beyond its reasonable control, including natural disasters, government restrictions, widespread internet outages or infrastructure failures.</p>
            <h2>17. Governing law and dispute resolution</h2>
            <p>These terms shall be governed by the applicable laws of India.</p>
            <p>Both parties shall first attempt to resolve disputes amicably. Unresolved disputes shall be subject to the jurisdiction of the competent courts as permitted by applicable law.</p>
            <h2>18. Amendments</h2>
            <p>Planorah Technologies may update these Terms of Service from time to time.</p>
            <p>Material changes affecting existing service agreements shall be communicated to customers and shall not override previously agreed contractual terms without appropriate consent.</p>
            <h2>19. Contact information</h2>
            <p>For questions regarding these terms, billing, renewals or services, customers may contact Planorah Technologies through its official website.</p>
            <p>Website: <a href="https://www.planorahtechnologies.com/">www.planorahtechnologies.com</a></p>
          </div>
          <aside className="legal-side">
            <figure>
              <img className="ph-mono" src="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg" width="1600" height="1205" alt="A card payment terminal at a supermarket checkout" loading="lazy" srcSet="/assets/img/lacuca-card-reader-payment-terminal-at-supermarket-480.webp 480w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-800.webp 800w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket-1200.webp 1200w, /assets/img/lacuca-card-reader-payment-terminal-at-supermarket.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A payment terminal at a checkout.</figcaption>
            </figure>
            <figure>
              <img className="ph-mono" src="/assets/img/programmers.jpg" width="1600" height="1067" alt="Two developers working through code together on a laptop" loading="lazy" srcSet="/assets/img/programmers-480.webp 480w, /assets/img/programmers-800.webp 800w, /assets/img/programmers-1200.webp 1200w, /assets/img/programmers.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>Developers working through a build together.</figcaption>
            </figure>
            <figure>
              <img className="ph-mono" src="/assets/img/student-with-computer.jpg" width="1600" height="1200" alt="A student working on a laptop in a classroom" loading="lazy" srcSet="/assets/img/student-with-computer-480.webp 480w, /assets/img/student-with-computer-800.webp 800w, /assets/img/student-with-computer-1200.webp 1200w, /assets/img/student-with-computer.jpg 1600w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>A student working on a laptop.</figcaption>
            </figure>
            <figure>
              <img className="ph-mono" src="/assets/img/ludhiana-skyline.jpg" width="1920" height="1315" alt="Rooftops of Ludhiana under a cloudy sky" loading="lazy" srcSet="/assets/img/ludhiana-skyline-480.webp 480w, /assets/img/ludhiana-skyline-800.webp 800w, /assets/img/ludhiana-skyline-1200.webp 1200w, /assets/img/ludhiana-skyline.jpg 1920w" sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 640px" />
              <figcaption>Rooftops of Ludhiana, 2021.</figcaption>
            </figure>
          </aside>
        </div>
      </section>
    </>
  );
}
