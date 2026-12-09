import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/prose";
import { SiteFooter } from "@/components/site-footer";
import { getAllNotes, getNoteBySlug, getNoteSlugs } from "@/lib/markdown";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  try {
    const note = await getNoteBySlug(slug);
    return { title: note.title, description: note.summary };
  } catch {
    return { title: "Note" };
  }
}

export default async function NotePage({ params }: PageProps) {
  const { slug } = await params;
  const slugs = getNoteSlugs();
  if (!slugs.includes(slug)) notFound();

  const note = await getNoteBySlug(slug);
  const all = getAllNotes();
  const others = all.filter((n) => n.slug !== slug);

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-10">
        <p className="text-xs text-muted">{note.date}</p>
        <h1 className="mt-2 font-serif text-4xl tracking-tight">{note.title}</h1>
        <div className="mt-8">
          <Prose html={note.html} />
        </div>
        <p className="mt-12 border-t border-border pt-8">
          <Link href="/notes" className="link-quiet">
            All notes
          </Link>
        </p>
        {others.length > 0 ? (
          <aside className="mt-8 text-sm text-muted">
            More:{" "}
            {others.map((n, i) => (
              <span key={n.slug}>
                {i > 0 ? ", " : null}
                <Link href={`/notes/${n.slug}`} className="link-underline">
                  {n.title}
                </Link>
              </span>
            ))}
          </aside>
        ) : null}
      </article>
      <SiteFooter />
    </>
  );
}