import Link from "next/link";

export function LogoMark({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <rect
        x="5.2"
        y="5.2"
        width="13.6"
        height="13.6"
        rx="3.6"
        transform="rotate(45 12 12)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1.1" transform="rotate(45 12 12)" fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-90"
      aria-label="Planorah Security, home"
    >
      <LogoMark />
      <span className="text-[15px] font-[560] tracking-[-0.02em]">
        Planorah <span className="text-ink-3 transition-colors group-hover:text-ink-2">Security</span>
      </span>
    </Link>
  );
}
