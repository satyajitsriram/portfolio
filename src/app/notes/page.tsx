import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { PAGE_COPY } from "@/content/site";
import { formatNoteDate, getAllNotes } from "@/lib/markdown";

const copy = PAGE_COPY.notes;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: "/notes" },
};

export default function NotesIndexPage() {
  const notes = getAllNotes();

  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">{copy.title}</h1>
          <p className="m-role">{copy.subtitle}</p>
        </header>
        {notes.length === 0 ? (
          <p className="appear">{copy.empty}</p>
        ) : (
          <ul className="m-index appear" style={{ animationDelay: "0.1s" }}>
            {notes.map((note) => (
              <li key={note.slug}>
                <time className="m-index-date" dateTime={note.date}>
                  {formatNoteDate(note.date)}
                </time>
                <Link href={`/notes/${note.slug}`} className="m-index-link">
                  {note.title}
                </Link>
                {note.summary ? <p className="m-index-desc">{note.summary}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </div>
      <SiteFooter />
    </>
  );
}
