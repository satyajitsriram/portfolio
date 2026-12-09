import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { PAGE_COPY } from "@/content/site";
import { getAllCaseStudies } from "@/lib/markdown";

const copy = PAGE_COPY.projects;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">{copy.title}</h1>
          <p className="m-role">{copy.subtitle}</p>
        </header>
        <ul className="m-index appear" style={{ animationDelay: "0.1s" }}>
          {getAllCaseStudies().map((c) => (
            <li key={c.slug}>
              <Link href={`/projects/${c.slug}`} className="m-index-link">
                {c.name}
              </Link>
              <p className="m-index-desc">{c.tagline}</p>
            </li>
          ))}
        </ul>
      </div>
      <SiteFooter />
    </>
  );
}
