import JsonLd from './JsonLd';

export type QA = { q: string; a: string };

/** Questions and answers, rendered once for people and once for search engines from the same list. */
export default function Faq({ items }: { items: QA[] }) {
  return (
    <>
      <JsonLd graph={[{
        '@type': 'FAQPage',
        mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
      }]} />
      {items.map((i) => (
        <details className="qa" data-in="" key={i.q}>
          <summary>{i.q}</summary>
          <div><p>{i.a}</p></div>
        </details>
      ))}
    </>
  );
}
