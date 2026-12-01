import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms governing the use of the Planorah Security website.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="30 November 2026">
      <h2>About these terms</h2>
      <p>
        These terms govern your use of this website, operated by Planorah Technologies for its Planorah Security
        initiative. By using the website you agree to them. Our consulting services are governed by a separate written
        agreement with each client.
      </p>

      <h2>Not legal advice</h2>
      <p>
        The content on this website, including the DPDP guide and the readiness check, is general information to help
        you understand privacy and security topics. It is not legal advice and does not create a professional
        relationship. Laws, rules and official guidance change; confirm requirements with qualified counsel before
        relying on them.
      </p>

      <h2>The readiness check</h2>
      <p>
        The readiness check gives an indicative result based only on your answers. It is not an assessment, audit or
        certification of compliance, and it should not be presented to anyone as one.
      </p>

      <h2>Use of the website</h2>
      <ul>
        <li>Do not attempt to disrupt, probe or gain unauthorised access to the website or its infrastructure.</li>
        <li>Do not copy or republish substantial parts of the content without permission.</li>
        <li>Do not use the website for any unlawful purpose.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The text, design, interface concepts and marks on this website belong to Planorah Technologies unless stated
        otherwise. Interface screens shown are illustrations of how we present engagement work and contain sample data.
      </p>

      <h2>Liability</h2>
      <p>
        The website is provided “as is”. To the extent the law allows, we are not liable for any loss arising from your
        use of, or reliance on, the website or its content.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India. The courts at Ludhiana, Punjab have exclusive jurisdiction over
        any dispute arising from them.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
