import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { PAGE_COPY } from "@/content/site";
import { getChangelogHtml } from "@/lib/markdown";

const copy = PAGE_COPY.changelog;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: "/changelog" },
};

export default async function ChangelogPage() {
  const html = await getChangelogHtml();

  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">{copy.title}</h1>
          <p className="m-role">{copy.subtitle}</p>
        </header>
        <div
          className="m-article appear"
          style={{ animationDelay: "0.1s" }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <SiteFooter />
    </>
  );
}
