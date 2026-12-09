import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { CASE_STUDIES } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies: a clinical AI agent at Kennar Health, Jobzy and Subtext.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="m-prose">
        <header className="appear">
          <h1 className="m-page-title">Projects</h1>
          <p className="m-role">What I built, why, and with what</p>
        </header>
        <ul className="m-index appear" style={{ animationDelay: "0.1s" }}>
          {CASE_STUDIES.map((c) => (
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
