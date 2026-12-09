"use client";

import Link from "next/link";
import { CommandMenuHotkey } from "@/components/command-menu";

export function SiteHeader() {
  return (
    <>
      <div className="blur-veil" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <nav className="top-nav" aria-label="Primary">
        <Link href="/">home</Link>
        <Link href="/notes">notes</Link>
        <Link href="/resume">resume</Link>
      </nav>
      <CommandMenuHotkey />
    </>
  );
}