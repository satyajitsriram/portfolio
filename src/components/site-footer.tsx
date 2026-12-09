import Link from "next/link";
import { CopyrightYear } from "@/components/copyright-year";
import { LastDeployed } from "@/components/last-deployed";
import { SkimToggle } from "@/components/skim-mode";
import { ThemeCycle } from "@/components/theme-cycle";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="m-footer">
      <p>
        <CopyrightYear /> © {SITE.name}
      </p>
      <div className="m-footer-links">
        <ThemeCycle />
        <SkimToggle />
        <Link href="/changelog">Changelog</Link>
        <span className="m-footer-deployed">
          <LastDeployed />
        </span>
      </div>
    </footer>
  );
}