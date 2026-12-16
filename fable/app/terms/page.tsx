import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { PageHead } from '@/components/Blocks';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { EMAIL } from '@/lib/site';

const info: PageInfo = {
  path: '/terms/',
  title: 'Terms of Service | Planorah Technologies',
  description: 'The terms that apply to quotations, service agreements and invoices from Planorah Technologies: scope, plans, payment, renewals, ownership and support.',
};
export const metadata: Metadata = pageMeta(info);

/* Carried over unchanged from the previous site (last updated November 2026). Have them reviewed by a lawyer before relying on them. */
const TERMS: [string, string[]][] = [
  ['General provisions', ['These Terms of Service govern the services provided by Planorah Technologies to its customers. By accepting a quotation, executing a service agreement or making payment after receiving these terms, the customer agrees to the applicable terms and conditions.']],
  ['Scope of services', ['Planorah Technologies provides website development, software development, mobile application development, CRM solutions, hosting, digital business solutions, maintenance and business automation services.', 'Only services and deliverables expressly mentioned in the accepted quotation, service agreement or order confirmation shall be included in the agreed pricing.']],
  ['Service duration', ['Services may be offered under six-month, annual or customised service plans. Six-month plans remain valid for six calendar months from the agreed activation date. Annual plans remain valid for twelve calendar months from the agreed activation date. Service commencement and expiry dates shall be communicated to the customer. Unused service periods shall not automatically carry forward.']],
  ['Payment terms', ['Subscription-based services shall be payable in advance unless otherwise agreed in writing.', 'Custom development projects may be subject to milestone-based payments as specified in the accepted quotation.', 'Applicable GST and statutory taxes shall be charged in accordance with Indian law.']],
  ['Cancellation and refund policy', ['Payments made towards services that have already commenced, completed development work, domain registrations, hosting purchases and third-party subscriptions are generally non-refundable, subject to applicable law.', 'Cancellation requests must be submitted in writing. Any eligible refund shall be determined according to the work completed, costs incurred and applicable service agreement.']],
  ['Renewal policy', ['Service plans must be renewed before their expiry to ensure continuity.', 'Renewal pricing may differ from introductory or promotional pricing. Any revised renewal charges shall be communicated before the renewal date.', 'Renewals shall not be automatically charged without appropriate customer authorisation.']],
  ['Late payments and service suspension', ['Planorah Technologies reserves the right to suspend applicable subscription, hosting, maintenance or support services in the event of overdue payments, following reasonable notice.', 'Restoration of suspended services may be subject to clearance of outstanding dues and any previously disclosed restoration charges.']],
  ['Additional work and modifications', ['Any functionality, design changes, integrations, revisions or additional requirements outside the agreed project scope shall be treated as additional work and may attract separate charges.', 'Such work shall commence upon customer approval of the revised quotation.']],
  ['Customer responsibilities', ['The customer shall provide accurate information, necessary content, approvals, credentials and other resources required for service delivery.', 'Delays caused by incomplete information, delayed approvals or unavailable resources may result in revised delivery timelines.', 'The customer is responsible for ensuring that supplied content does not violate applicable laws or third-party intellectual property rights.']],
  ['Domain, hosting and third-party services', ['Domain registrations, hosting infrastructure, APIs, payment gateways, premium plugins and other third-party services may be governed by their respective providers’ terms.', 'Changes in third-party pricing, availability or policies may affect the cost or functionality of the services.', 'Planorah Technologies shall not be responsible for third-party interruptions beyond its reasonable control.']],
  ['Maintenance and technical support', ['Maintenance and technical support shall be provided according to the purchased service plan.', 'New feature development, major redesigns, additional integrations and modifications outside the agreed maintenance scope may be charged separately.']],
  ['Intellectual property and ownership', ['Ownership of customer-specific deliverables shall be governed by the accepted quotation or service agreement and any applicable intellectual property assignment.', 'Planorah Technologies retains ownership of its pre-existing frameworks, reusable components, proprietary tools and internal development systems unless expressly agreed otherwise.', 'Any agreed transfer of ownership shall be subject to completion of the applicable payments and contractual requirements.']],
  ['Confidentiality and data protection', ['Planorah Technologies shall take reasonable measures to protect confidential customer information and shall process customer data in accordance with applicable laws and agreed contractual obligations.', 'Both parties agree not to disclose confidential business information without appropriate authorisation, except where legally required.']],
  ['Service expiry and data retention', ['Upon expiry or termination of a service plan, hosting, maintenance, support and other subscription-based services may be discontinued.', 'Customers shall be provided reasonable notice and an opportunity to retrieve eligible customer-owned data, subject to the applicable service agreement and legal requirements.']],
  ['Limitation of liability', ['To the extent permitted by applicable law, Planorah Technologies shall not be liable for indirect or consequential losses arising from service interruptions, third-party failures, customer misuse or circumstances beyond its reasonable control.', 'Nothing in these terms excludes liability that cannot lawfully be excluded.']],
  ['Force majeure', ['Neither party shall be held responsible for delays or failures caused by circumstances beyond its reasonable control, including natural disasters, government restrictions, widespread internet outages or infrastructure failures.']],
  ['Governing law and dispute resolution', ['These terms shall be governed by the applicable laws of India.', 'Both parties shall first attempt to resolve disputes amicably. Unresolved disputes shall be subject to the jurisdiction of the competent courts as permitted by applicable law.']],
  ['Amendments', ['Planorah Technologies may update these Terms of Service from time to time.', 'Material changes affecting existing service agreements shall be communicated to customers and shall not override previously agreed contractual terms without appropriate consent.']],
];

export default function Terms() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="Terms" path={info.path} title="Terms of service"
        lead="The terms that apply to every quotation, service agreement and invoice from Planorah Technologies. Last updated: November 2026." />
      <section className="section tone-grey legal">
        <div className="wrap">
          <div className="prose">
            {TERMS.map(([h, ps], i) => (
              <div key={h}>
                <h2>{i + 1}. {h}</h2>
                {ps.map((p) => <p key={p}>{p}</p>)}
              </div>
            ))}
            <h2>{TERMS.length + 1}. Contact information</h2>
            <p>For questions about these terms, billing, renewals or services, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
