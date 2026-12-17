"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { nav } from "@/lib/site";
import { menus, type Menu } from "./navMenus";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = (href: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(href);
  };
  const closeMenuSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  };

  // Close the menu when the route changes (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMenu(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-3.5 ${open ? "bg-bg" : "pointer-events-none"}`}
    >
      <nav className="pill pointer-events-auto relative flex h-[62px] items-center justify-between" aria-label="Primary">
        <Logo />

        <ul
          className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex xl:gap-1"
          onKeyDown={(e) => e.key === "Escape" && setMenu(null)}
        >
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const m = menus[item.href];
            const isOpen = menu === item.href;
            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => (m ? openMenu(item.href) : setMenu(null))}
                onMouseLeave={closeMenuSoon}
                onFocus={() => (m ? openMenu(item.href) : setMenu(null))}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeMenuSoon();
                }}
              >
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  aria-expanded={m ? isOpen : undefined}
                  className={`inline-flex items-center gap-1 rounded-full px-3 pb-1.5 pt-2 text-[17px] font-semibold transition-colors duration-200 ${
                    active || isOpen ? "bg-bg-2 text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {item.label}
                  {m && (
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 opacity-60 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M3 4.5l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </Link>
                <AnimatePresence>{m && isOpen && <MenuPanel m={m} />}</AnimatePresence>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button href="/contact" size="sm">
              Book a call
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full text-ink-2 transition-colors hover:text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d={open ? "M5 5l10 10M15 5L5 15" : "M3.5 7h13M3.5 13h13"} />
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 76px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto lg:hidden"
          >
            <div className="frame flex h-full flex-col pb-10 pt-6">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className="block border-b border-line py-4 text-[28px] font-extrabold tracking-[-0.02em] text-ink"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3">
                <Button href="/contact" className="w-full">
                  Book a Consultation
                </Button>
                <Button href="/readiness-check" variant="secondary" className="w-full">
                  Free readiness check
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MenuPanel({ m }: { m: Menu }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
      style={{ width: m.width }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-bg p-2 shadow-[0_24px_50px_-18px_rgb(6_32_34/0.5)]">
        <div className={`grid gap-1 ${m.columns.length > 1 ? "grid-cols-2" : ""}`}>
          {m.columns.map((c) => (
            <div key={c.title} className="p-2">
              <p className="px-3 pb-2 pt-1 text-[16px] text-ink-4">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={`block rounded-lg px-3 transition-colors hover:bg-ink/[0.05] ${c.compact ? "py-2" : "py-2.5"}`}>
                      <span className="block text-[17px] font-semibold text-ink">{l.label}</span>
                      {l.d && <span className="mt-0.5 block text-[17px] leading-snug text-ink-3">{l.d}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          href={m.footer.href}
          className="group mt-1 flex items-center justify-between rounded-xl bg-ink/[0.03] px-5 py-3 text-[16px] text-ink-2 transition-colors hover:bg-ink/[0.06] hover:text-ink"
        >
          {m.footer.label}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </motion.div>
  );
}
