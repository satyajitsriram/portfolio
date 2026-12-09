import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { getNowEntries } from "@/lib/now";

export const metadata: Metadata = {
  title: "Now",
  description: "A dated log of what Satyajit Sriram is building.",
  alternates: { canonical: "/now" },
};

export default async function NowPage() {
  const entries = await getNowEntries();

  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">Now</h1>
          <p className="m-role">A dated log of what I am building</p>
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
