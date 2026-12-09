import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Planorah Security collects, uses and protects personal data on this website and in our engagements.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="9 December 2026">
      <h2>Who we are</h2>
      <p>
        Planorah Security is an initiative of Planorah Technologies, {site.address} (“we”, “us”). This policy explains
        how we handle personal data when you visit this website, contact us, or work with us. We act as a Data
        Fiduciary under the Digital Personal Data Protection Act, 2023 for the data described here.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Information you send us.</strong> When you email us, or email us your readiness check results, we
          receive your name, email address, company, and anything else you choose to include.
        </li>
        <li>
          <strong>Contact form submissions.</strong> The contact form sends your name, work email, company, team size,
          the services you select, your message and your consent to a third-party form and email service, which
          stores the submission and forwards it to us. We use it only to respond to your enquiry.
        </li>
        <li>
          <strong>Readiness check answers.</strong> These are processed only in your browser. We receive them only if
          you choose to email them to us.
        </li>
        <li>
          <strong>Technical data.</strong> Our hosting provider may process IP addresses and request logs to deliver
          and secure the website. These Planorah Security pages do not use advertising or analytics cookies and do not
          load third-party scripts or fonts.
        </li>
        <li>
          <strong>Client engagement data.</strong> During an engagement we may access personal data held by our
          clients. We process it only on their instructions, under a written agreement, as a Data Processor.
        </li>
      </ul>

      <h2>Why we use it</h2>
      <p>
        We use the information you send us to reply to you, arrange consultations, provide and improve our services,
        and meet legal obligations. We do not sell personal data, and we do not use it for advertising.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry correspondence for up to 24 months after our last contact unless you become a client, in which
        case we keep records for the duration of the engagement and any period required by law. Client data processed
        during an engagement is returned or deleted when the engagement ends, as set out in the agreement.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share personal data only with service providers that help us operate, such as our hosting provider, our
        email provider and the form service that receives contact form submissions,
        under contracts that require them to protect it. We may disclose data where the law requires us to.
      </p>

      <h2>How we protect it</h2>
      {/* TODO(owner): confirm each claim below is true today before publishing: (1) MFA is enabled on every
          account that holds personal data, (2) encryption in transit and at rest with each provider, and (3) a
          written, documented breach-response process exists. Remove or reword any that are not. */}
      <p>
        We apply the same safeguards we recommend: access limited to people who need it, multi-factor
        authentication, encryption in transit and at rest where our providers support it, and a documented breach
        response process.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask for a summary of the personal data we hold about you, ask us to correct, complete, update or erase
        it, withdraw consent, nominate another person to exercise your rights, and raise a grievance. Email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within the time the law requires. If you
        are not satisfied with our response, you may complain to the Data Protection Board of India.
      </p>

      <h2>Grievance contact</h2>
      <p>
        Grievance contact: {site.grievanceOfficer},{" "}
        <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>.
      </p>

      <h2>Contact</h2>
      <p>
        For any question about this policy or your personal data, contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.
      </p>
    </LegalPage>
  );
}
