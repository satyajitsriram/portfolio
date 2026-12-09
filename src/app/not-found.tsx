import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { PAGE_COPY, PAGES } from "@/content/site";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

export default function NotFound() {
  const copy = PAGE_COPY.notFound;
  return (
    <>
      <div className="m-prose m-404">
        <header className="appear">
          <p className="m-404-code" aria-hidden>
            404
          </p>
          <h1 className="m-page-title">{copy.title}</h1>
          <p>{copy.body}</p>
        </header>
        <ul className="m-404-links appear" style={{ animationDelay: "0.1s" }}>
          {PAGES.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>{p.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <SiteFooter />
    </>
  );
}
