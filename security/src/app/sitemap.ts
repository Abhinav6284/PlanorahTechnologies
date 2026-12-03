import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { solutions } from "@/lib/content/solutions";
import { obligations } from "@/lib/content/obligations";
import { industries } from "@/lib/content/industries";

export const dynamic = "force-static";

// Served at /security/sitemap.xml; the main site's robots.txt points to it.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/solutions/", 0.9],
    ...solutions.map((s): [string, number] => [`/solutions/${s.slug}/`, 0.8]),
    ["/dpdp/", 0.9],
    ...obligations.map((o): [string, number] => [`/dpdp/obligations/${o.slug}/`, 0.8]),
    ["/dpdp/timeline/", 0.7],
    ["/dpdp/glossary/", 0.6],
    ["/dpdp/penalties/", 0.7],
    ["/dpdp/checklist/", 0.7],
    ["/industries/", 0.8],
    ...industries.map((i): [string, number] => [`/industries/${i.slug}/`, 0.7]),
    ["/team/", 0.6],
    ["/about/", 0.6],
    ["/contact/", 0.7],
    ["/readiness-check/", 0.7],
    ["/privacy/", 0.3],
    ["/terms/", 0.3],
  ];
  return pages.map(([p, priority]) => ({ url: site.url + p, priority }));
}
