import Link from "next/link";
import { CopyrightYear } from "@/components/copyright-year";
import { LastDeployed } from "@/components/last-deployed";
import { SkimToggle } from "@/components/skim-mode";
import { ThemeCycle } from "@/components/theme-cycle";
import { FEATURES } from "@/content/features";
import { LABELS, PROFILE } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="m-footer">
      <p>
        <CopyrightYear /> © {PROFILE.name}
      </p>
      <div className="m-footer-links">
        <ThemeCycle />
        {FEATURES.skim ? <SkimToggle /> : null}
        <Link href="/changelog">{LABELS.changelog}</Link>
        <span className="m-footer-deployed">
          <LastDeployed />
        </span>
      </div>
    </footer>
  );
}