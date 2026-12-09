import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { getChangelogHtml } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Everything that changed on this site.",
  alternates: { canonical: "/changelog" },
};

export default async function ChangelogPage() {
  const html = await getChangelogHtml();

  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">Changelog</h1>
          <p className="m-role">Everything that changed on this site</p>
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
