import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { getSiteUrl } from "@/lib/site-url";
import { formatNoteDate, getAllNotes, getNoteBySlug, getNoteSlugs } from "@/lib/markdown";
import { PAGE_COPY, PROFILE } from "@/content/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!getNoteSlugs().includes(slug)) return { title: "Note" };
  const note = await getNoteBySlug(slug);
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      publishedTime: note.date,
      authors: [PROFILE.name],
    },
  };
}

export default async function NotePage({ params }: PageProps) {
  const { slug } = await params;
  if (!getNoteSlugs().includes(slug)) notFound();

  const note = await getNoteBySlug(slug);
  const others = getAllNotes().filter((n) => n.slug !== slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: note.title,
          description: note.summary,
          datePublished: note.date,
          url: `${getSiteUrl()}/notes/${slug}`,
          image: `${getSiteUrl()}/notes/${slug}/opengraph-image`,
          author: { "@type": "Person", name: PROFILE.name, url: getSiteUrl() },
        }}
      />
      <article className="m-prose">
        <div className="appear">
          <Link href="/notes" className="m-back">
            &#8592; {PAGE_COPY.note.back}
          </Link>
        </div>
        <header className="appear" style={{ animationDelay: "0.08s" }}>
          <h1 className="m-article-title">{note.title}</h1>
          <p className="m-meta">
            <time dateTime={note.date}>{formatNoteDate(note.date)}</time> · {note.minutes} {PAGE_COPY.note.readTime}
          </p>
        </header>
        <div
          className="m-article appear"
          style={{ animationDelay: "0.16s" }}
          dangerouslySetInnerHTML={{ __html: note.html }}
        />
        {others.length > 0 ? (
          <aside className="m-article-more appear" style={{ animationDelay: "0.24s" }}>
            <p className="m-col-title">{PAGE_COPY.notes.more}</p>
            {others.map((n) => (
              <p key={n.slug}>
                <Link href={`/notes/${n.slug}`}>{n.title}</Link>
              </p>
            ))}
          </aside>
        ) : null}
      </article>
      <SiteFooter />
    </>
  );
}
