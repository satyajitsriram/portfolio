"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { CommandMenuTrigger } from "@/components/command-menu";
import { NycClock } from "@/components/nyc-clock";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="site-header sticky top-0 z-40 w-full">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="font-serif text-sm tracking-tight text-foreground">
          {SITE.name}
        </Link>
        <nav className="hidden items-center gap-5 text-sm sm:flex" aria-label="Primary">
          <Link href="/notes" className="link-quiet">
            Notes
          </Link>
          <Link href="/changelog" className="link-quiet">
            Changelog
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <NycClock />
          <button
            type="button"
            className="btn-ghost hidden sm:inline-flex"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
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