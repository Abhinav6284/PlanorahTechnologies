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

/** The Planorah mark, the same as on the main site. */
export function BrandMark({ className = "h-[34px] w-[34px]" }: { className?: string }) {
  return <img src="/security/img/mark.svg" alt="" width={34} height={34} className={className} />;
}

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-2.5 text-ink"
      aria-label="Planorah Security, home"
    >
      <BrandMark />
      <span className="pt-1 text-[21px] font-extrabold leading-none tracking-[-0.02em]">
        Planorah <span className="text-teal">Security</span>
      </span>
    </Link>
  );
}
