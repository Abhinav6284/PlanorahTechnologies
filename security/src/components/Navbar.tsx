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
  const [scrolled, setScrolled] = useState(false);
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-line bg-bg/75 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="frame flex h-16 items-center justify-between" aria-label="Primary">
        <Logo />

        <ul
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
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
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13.5px] tracking-[-0.005em] transition-colors duration-200 ${
                    active || isOpen ? "text-ink" : "text-ink-3 hover:text-ink"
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
              Book a Consultation
            </Button>
          </div>
          <button
            type="button"
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:text-ink lg:hidden"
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
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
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
                      className="block border-b border-line py-4 text-2xl font-[520] tracking-[-0.03em] text-ink"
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
      <div className="relative overflow-hidden rounded-2xl bg-surface/95 p-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_24px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-50" />
        <div className={`grid gap-1 ${m.columns.length > 1 ? "grid-cols-2" : ""}`}>
          {m.columns.map((c) => (
            <div key={c.title} className="p-2">
              <p className="px-3 pb-2 pt-1 text-[12px] text-ink-4">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={`block rounded-lg px-3 transition-colors hover:bg-white/[0.05] ${c.compact ? "py-2" : "py-2.5"}`}>
                      <span className="block text-[14px] text-ink">{l.label}</span>
                      {l.d && <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-3">{l.d}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          href={m.footer.href}
          className="group mt-1 flex items-center justify-between rounded-xl bg-white/[0.03] px-5 py-3 text-[13.5px] text-ink-2 transition-colors hover:bg-white/[0.06] hover:text-ink"
        >
          {m.footer.label}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </motion.div>
  );
}
