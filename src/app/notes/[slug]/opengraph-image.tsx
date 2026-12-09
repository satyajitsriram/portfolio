import { getAllNotes, getNoteSlugs } from "@/lib/markdown";
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Note by Satyajit Sriram";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getAllNotes().find((n) => n.slug === slug);
  return renderOg({ eyebrow: "Note", title: note?.title ?? "Notes", subtitle: note?.blurb });
}
