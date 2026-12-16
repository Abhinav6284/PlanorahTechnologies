/** Questions as native <details>: keyboard and screen-reader friendly, no script needed. */
export default function Faq({ items, open = 0 }: { items: { q: string; a: string }[]; open?: number }) {
  return (
    <ul className="faq qs" role="list">
      {items.map((it, i) => (
        <li key={it.q}>
          <details open={i === open || undefined}>
            <summary>{it.q}</summary>
            <div className="a"><p>{it.a}</p></div>
          </details>
        </li>
      ))}
    </ul>
  );
}
