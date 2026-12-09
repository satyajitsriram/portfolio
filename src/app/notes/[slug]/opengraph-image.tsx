import { OG } from "@/content/site";
import { getAllNotes, getNoteSlugs } from "@/lib/markdown";
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = OG.note.eyebrow;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getAllNotes().find((n) => n.slug === slug);
  return renderOg({ eyebrow: OG.note.eyebrow, title: note?.title ?? OG.notes.title, subtitle: note?.blurb });
}
