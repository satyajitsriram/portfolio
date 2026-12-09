import { getCurrentlyBuildingEntries } from "@/lib/currently-building";

export function CurrentlyBuildingCard() {
  const entries = getCurrentlyBuildingEntries();
  if (entries.length === 0) return null;

  const [latest, ...older] = entries;

  return (
    <section aria-label="Currently building" className="currently-building">
      <h2 className="section-kicker">Currently building</h2>
      <article className="mt-2">
        <p className="meta-line">{latest.date}</p>
        <h3 className="mt-1 text-base font-semibold">{latest.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{latest.body}</p>
      </article>
      {older.length > 0 ? (
        <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-muted">
          {older.map((entry) => (
            <li key={`${entry.date}-${entry.title}`}>
              <span className="meta-line">{entry.date}</span> · {entry.title}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}