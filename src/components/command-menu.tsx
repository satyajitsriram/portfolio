"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useState } from "react";
import { SITE } from "@/lib/site";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function CommandMenuTrigger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="cmd-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
      >
        <span className="hidden sm:inline">Search</span>
        <kbd className="kbd">⌘K</kbd>
      </button>
      <CommandMenu open={open} onOpenChange={setOpen} />
    </>
  );
}

export function CommandMenuHotkey() {
  const [open, setOpen] = useState(false);
  return <CommandMenu open={open} onOpenChange={setOpen} />;
}

type CommandMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  const run = useCallback(
    (fn: () => void) => {
      onOpenChange(false);
      fn();
    },
    [onOpenChange],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="cmd-overlay" role="presentation" onClick={() => onOpenChange(false)}>
      <div
        className="cmd-panel"
        role="dialog"
        aria-label="Command menu"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Portfolio command menu" className="cmd-root">
          <Command.Input placeholder="Jump anywhere..." className="cmd-input" autoFocus />
          <Command.List className="cmd-list">
            <Command.Empty className="cmd-empty">No results.</Command.Empty>

            <Command.Group heading="Pages" className="cmd-group">
              <Command.Item
                className="cmd-item"
                onSelect={() => run(() => router.push("/"))}
              >
                Home
              </Command.Item>
              <Command.Item
                className="cmd-item"
                onSelect={() => run(() => router.push("/notes"))}
              >
                Notes
              </Command.Item>
              <Command.Item
                className="cmd-item"
                onSelect={() => run(() => router.push("/resume"))}
              >
                Resume
              </Command.Item>
              <Command.Item
                className="cmd-item"
                onSelect={() => run(() => router.push("/changelog"))}
              >
                Changelog
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Sections" className="cmd-group">
              <Command.Item className="cmd-item" onSelect={() => run(() => scrollToId("story"))}>
                Career story
              </Command.Item>
              <Command.Item
                className="cmd-item"
                onSelect={() => run(() => scrollToId("highlights"))}
              >
                Project carousel
              </Command.Item>
              <Command.Item className="cmd-item" onSelect={() => run(() => scrollToId("columns"))}>
                Building, projects, writing
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Actions" className="cmd-group">
              <Command.Item
                className="cmd-item"
                onSelect={() =>
                  run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
                }
              >
                Toggle theme
              </Command.Item>
              <Command.Item
                className="cmd-item"
                onSelect={() =>
                  run(async () => {
                    await navigator.clipboard.writeText(SITE.email);
                  })
                }
              >
                Copy email ({SITE.email})
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}