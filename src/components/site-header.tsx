"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { CommandMenuTrigger } from "@/components/command-menu";
import { NycClock } from "@/components/nyc-clock";
import { SkimToggle } from "@/components/skim-mode";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand">
          {SITE.name}
        </Link>
        <nav className="site-header__nav" aria-label="Primary">
          <Link href="/notes" className="link-quiet">
            Notes
          </Link>
          <Link href="/changelog" className="link-quiet">
            Changelog
          </Link>
        </nav>
        <div className="site-header__tools">
          <NycClock />
          <SkimToggle />
          <button
            type="button"
            className="btn-ghost hidden sm:inline-flex"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
          >
            Theme
          </button>
          <CommandMenuTrigger />
        </div>
      </div>
    </header>
  );
}