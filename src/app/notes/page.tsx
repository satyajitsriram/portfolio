import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { formatNoteDate, getAllNotes } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short notes on what Satyajit Sriram builds, written from his own work.",
  alternates: { canonical: "/notes" },
};

export default function NotesIndexPage() {
  const notes = getAllNotes();

  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">Notes</h1>
          <p className="m-role">Short writeups on things I have built</p>
        </header>
        {notes.length === 0 ? (
          <p className="appear">No notes yet.</p>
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
