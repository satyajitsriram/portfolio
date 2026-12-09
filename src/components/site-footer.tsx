import Link from "next/link";
import { CopyrightYear } from "@/components/copyright-year";
import { LastDeployed } from "@/components/last-deployed";
import { ThemeCycle } from "@/components/theme-cycle";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="m-footer">
      <p>
        <a
          href="https://mayurbhoi.com"
          className="m-dotted"
          title="Visual design after mayurbhoi.com by Mayur Bhoi"
          target="_blank"
          rel="noreferrer"
        >
          Design after Mayur Bhoi
        </a>
        <span className="ml-2">
          <CopyrightYear /> © {SITE.name}
        </span>
      </p>
      <div className="m-footer-links">
        <ThemeCycle />
        <Link href="/changelog">Changelog</Link>
        <span className="m-footer-deployed">
          <LastDeployed />
        </span>
      </div>
    </footer>
  );
}