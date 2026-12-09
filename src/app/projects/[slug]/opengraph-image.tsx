import { OG } from "@/content/site";
import { getAllCaseStudies, getCaseStudySlugs } from "@/lib/markdown";
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = OG.project.eyebrow;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getAllCaseStudies().find((c) => c.slug === slug);
  return renderOg({ eyebrow: OG.project.eyebrow, title: study?.name ?? OG.projects.title, subtitle: study?.tagline });
}
