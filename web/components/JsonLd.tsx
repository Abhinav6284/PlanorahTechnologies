/** Structured data for search engines, as one schema.org graph. */
export default function JsonLd({ graph }: { graph: Record<string, unknown>[] }) {
  const data = { '@context': 'https://schema.org', '@graph': graph };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here once "<" is escaped, so a "</script>" in content cannot end the tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
