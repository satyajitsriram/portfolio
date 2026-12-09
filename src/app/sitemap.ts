import type { MetadataRoute } from "next";
import { PAGES } from "@/content/site";
import { getAllCaseStudies, getAllNotes } from "@/lib/markdown";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const notes = getAllNotes();

  return [
    ...PAGES.map((p) => ({
      url: `${base}${p.href === "/" ? "" : p.href}`,
      changeFrequency: "monthly" as const,
      priority: p.href === "/" ? 1 : 0.7,
    })),
    ...getAllCaseStudies().map((c) => ({
      url: `${base}/projects/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...notes.map((n) => ({
      url: `${base}/notes/${n.slug}`,
      lastModified: n.date || undefined,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${base}/resume.pdf`, changeFrequency: "monthly" as const, priority: 0.5 },
  ];
}
