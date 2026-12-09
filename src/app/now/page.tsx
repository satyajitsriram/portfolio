import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { PAGE_COPY } from "@/content/site";
import { getNowEntries } from "@/lib/markdown";

const copy = PAGE_COPY.now;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: "/now" },
};

export default async function NowPage() {
  const entries = await getNowEntries();

  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">{copy.title}</h1>
          <p className="m-role">{copy.subtitle}</p>
        </header>
        <ol className="m-log appear" style={{ animationDelay: "0.1s" }}>
          {entries.map((e) => (
            <li key={e.date}>
              <time dateTime={e.date} className="m-log-date">
                {e.label}
              </time>
              <div className="m-log-body" dangerouslySetInnerHTML={{ __html: e.html }} />
            </li>
          ))}
        </ol>
      </div>
      <SiteFooter />
    </>
  );
}
