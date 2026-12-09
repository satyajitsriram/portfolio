import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";
import { CASE_STUDIES, getCaseStudy } from "@/lib/projects";

export const alt = "Case study by Satyajit Sriram";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return renderOg({ eyebrow: "Case study", title: study?.name ?? "Projects", subtitle: study?.tagline });
}
