import Link from "next/link";

export function JumpList({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={label} className="w-full min-w-[15rem]">
      <p className="text-[13px] text-ink-3">{label}</p>
      <ul className="mt-3">
        {items.map((it) => (
          <li key={it.href}>
            <Link
              href={it.href}
              className="group flex items-center justify-between gap-6 border-t border-line py-2.5 text-[15px] text-ink-2 transition-colors hover:text-ink"
            >
              {it.label}
              <span aria-hidden="true" className="text-ink-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
