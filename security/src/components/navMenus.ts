import { solutions } from "@/lib/content/solutions";
import { obligations } from "@/lib/content/obligations";
import { industries } from "@/lib/content/industries";
import { resources } from "@/lib/content/dpdp";

export type MenuLink = { href: string; label: string; d?: string };
export type Menu = { width: number; columns: { title: string; links: MenuLink[]; compact?: boolean }[]; footer: MenuLink };

/** Dropdown panels for the desktop navigation, keyed by the top-level href. */
export const menus: Record<string, Menu> = {
  "/solutions": {
    width: 560,
    columns: [{ title: "Engagements", links: solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.title, d: s.short })) }],
    footer: { href: "/solutions", label: "All solutions and how an engagement runs" },
  },
  "/dpdp": {
    width: 640,
    columns: [
      { title: "Obligations", compact: true, links: obligations.map((o) => ({ href: `/dpdp/obligations/${o.slug}`, label: o.title })) },
      { title: "Resources", compact: true, links: [{ href: "/dpdp", label: "Founder’s guide" }, ...resources.map((r) => ({ href: r.href, label: r.title }))] },
    ],
    footer: { href: "/readiness-check", label: "Take the free readiness check" },
  },
  "/industries": {
    width: 520,
    columns: [{ title: "Sectors", links: industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.name, d: i.short })) }],
    footer: { href: "/industries", label: "All industries" },
  },
};
