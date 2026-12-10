"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Attendance", icon: "M4 5h12M4 10h12M4 15h7" },
  { href: "/admin/employees", label: "Employees", icon: "M7 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM2.5 16c.6-2.6 2.3-4 4.5-4s3.9 1.4 4.5 4M13.5 8.5a2 2 0 1 0 0-4M14 12c1.7.2 3 1.5 3.5 4" },
  { href: "/admin/qr", label: "Office QR", icon: "M3.5 3.5h5v5h-5zM11.5 3.5h5v5h-5zM3.5 11.5h5v5h-5zM11.5 11.5h2v2h-2zM15 15h1.5v1.5H15z" },
];

export function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="space-y-0.5">
      {ITEMS.map((it) => {
        const active = it.href === "/admin" ? path === "/admin" : path.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] transition-colors ${
              active ? "bg-active font-medium text-ink" : "text-muted hover:bg-active/60 hover:text-ink"
            }`}
          >
            <svg viewBox="0 0 20 20" className="size-4 flex-none" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={it.icon} />
            </svg>
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
