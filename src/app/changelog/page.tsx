import { Prose } from "@/components/prose";
import { SiteFooter } from "@/components/site-footer";
import { getChangelogHtml } from "@/lib/markdown";

export const metadata = {
  title: "Changelog",
};

export default async function ChangelogPage() {
  const html = await getChangelogHtml();

  return (
    <>
      <div className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-serif text-3xl tracking-tight">Changelog</h1>
        <p className="mt-3 text-muted">Site updates kept in a single Markdown file.</p>
        <div className="mt-8">
          <Prose html={html} />
        </div>
      </div>
      <SiteFooter />
    </>
  );
}