import Link from "next/link";
import { CopyEmailButton } from "@/components/copy-email-button";
import { LastDeployedFooterStub } from "@/components/phase-stubs";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-20 max-w-3xl border-t border-border px-5 py-10">
      <div className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2025 {SITE.name}. {SITE.location}.
        </p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <CopyEmailButton compact />
          <Link href={SITE.linkedIn} className="link-quiet" target="_blank" rel="noreferrer">
            LinkedIn
          </Link>
        </p>
      </div>
      <div className="mt-6">
        <LastDeployedFooterStub />
      </div>
    </footer>
  );
}