import Link from "next/link";
import { CopyEmailButton } from "@/components/copy-email-button";
import { CopyrightYear } from "@/components/copyright-year";
import { LastDeployed } from "@/components/last-deployed";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="footer-shell">
      <div className="footer-row">
        <p>
          © <CopyrightYear /> {SITE.name}. {SITE.location}.
        </p>
        <p className="footer-links">
          <CopyEmailButton label="Email" />
          <Link href="/resume" className="link-quiet">
            Resume
          </Link>
          <Link href={SITE.linkedIn} className="link-quiet" target="_blank" rel="noreferrer">
            LinkedIn
          </Link>
        </p>
      </div>
      <div className="mt-3">
        <LastDeployed />
      </div>
    </footer>
  );
}