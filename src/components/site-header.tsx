"use client";

import Link from "next/link";
import { useState } from "react";
import { CommandMenu, type MenuNote } from "@/components/command-menu";

export function SiteHeader({ notes }: { notes: MenuNote[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="blur-veil" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <nav className="top-nav" aria-label="Primary">
        <Link href="/">home</Link>
        <Link href="/projects">projects</Link>
        <Link href="/notes">notes</Link>
        <Link href="/resume">resume</Link>
        <button
          type="button"
          className="top-nav-k"
          onClick={() => setOpen(true)}
          aria-label="Open command menu"
          aria-keyshortcuts="Meta+K Control+K"
          title="Command menu (⌘K or Ctrl K)"
        >
          ⌘K
        </button>
      </nav>
      <CommandMenu open={open} onOpenChange={setOpen} notes={notes} />
    </>
  );
}
