"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { CommandMenuTrigger } from "@/components/command-menu";
import { NycClock } from "@/components/nyc-clock";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand" aria-label={`${SITE.name}, home`}>
          <span className="brand-mark" aria-hidden>
            s
          </span>
          <span className="hidden sm:inline">{SITE.name}</span>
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
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
              <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
            </svg>
          </button>
          <CommandMenuTrigger />
        </div>
      </div>
    </header>
  );
}