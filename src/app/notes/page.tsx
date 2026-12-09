import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { SiteFooter } from "@/components/site-footer";
import { getAllNotes } from "@/lib/markdown";

export const metadata = {
  title: "Notes",
};

export default function NotesIndexPage() {
  const notes = getAllNotes();

  return (
    <>
      <CardWrap>
        <h1 className="font-serif text-3xl tracking-tight">Notes</h1>
        <p className="mt-3 text-muted">Short writeups stored as Markdown in this repository.</p>
        {notes.length === 0 ? (
          <p className="mt-10 text-sm text-muted">No notes yet.</p>
        ) : (
          <ul className="mt-10 divide-y divide-border">
            {notes.map((note, i) => (
              <FadeIn key={note.slug} delayMs={i * 60} className="py-5">
                <Link href={`/notes/${note.slug}`} className="group block">
                  <p className="text-xs text-muted">{note.date}</p>
                  <h2 className="mt-1 font-serif text-xl group-hover:underline">{note.title}</h2>
                  {note.summary ? <p className="mt-2 text-sm text-muted">{note.summary}</p> : null}
                </Link>
              </FadeIn>
            ))}
          </ul>
        )}
      </CardWrap>
      <SiteFooter />
    </>
  );
}

function CardWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">{children}</div>
  );
}