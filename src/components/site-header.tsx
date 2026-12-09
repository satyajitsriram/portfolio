"use client";

import Link from "next/link";
import { useState } from "react";
import { CommandMenu, type MenuNote, type MenuProject } from "@/components/command-menu";
import { LABELS, NAV } from "@/content/site";

export function SiteHeader({ notes, projects }: { notes: MenuNote[]; projects: MenuProject[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link">
        {LABELS.skipToContent}
      </a>
      <div className="blur-veil" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <nav className="top-nav" aria-label="Primary">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <button
          type="button"
          className="top-nav-k"
          onClick={() => setOpen(true)}
          aria-label="Open command menu"
          aria-keyshortcuts="Meta+K Control+K"
          title="Command menu (⌘K or Ctrl K)"
        >
          {LABELS.commandHint}
        </button>
      </nav>
      <CommandMenu open={open} onOpenChange={setOpen} notes={notes} projects={projects} />
    </>
  );
}
