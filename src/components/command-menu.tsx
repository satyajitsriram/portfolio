"use client";

import { Command } from "cmdk";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useSkim } from "@/components/skim-mode";
import { CASE_STUDIES } from "@/lib/projects";
import { SITE } from "@/lib/site";

export type MenuNote = { slug: string; title: string };

type CommandMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notes: MenuNote[];
};

const PAGES = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Notes", href: "/notes" },
  { label: "Now", href: "/now" },
  { label: "Resume", href: "/resume" },
  { label: "Changelog", href: "/changelog" },
];

function Item({
  children,
  hint,
  value,
  onSelect,
}: {
  children: ReactNode;
  hint?: string;
  value?: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item className="cmd-item" value={value} onSelect={onSelect}>
      <span>{children}</span>
      {hint ? <span className="cmd-item-hint">{hint}</span> : null}
    </Command.Item>
  );
}

export function CommandMenu({ open, onOpenChange, notes }: CommandMenuProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { setTheme, resolvedTheme } = useTheme();
  const { skimActive, setSkim } = useSkim();
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const returnFocus = useRef<HTMLElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2000);
  }, []);

  const run = useCallback(
    (fn: () => void) => {
      onOpenChange(false);
      fn();
    },
    [onOpenChange],
  );

  const go = useCallback((href: string) => run(() => router.push(href)), [run, router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      returnFocus.current?.focus?.();
    };
  }, [open]);

  const copyEmail = () =>
    run(async () => {
      try {
        await navigator.clipboard.writeText(SITE.email);
        showToast(`Copied ${SITE.email}`);
      } catch {
        showToast("Could not copy");
      }
    });

  return (
    <>
      {open ? (
        <div className="cmd-overlay" role="presentation" onClick={() => onOpenChange(false)}>
          <div
            className="cmd-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label="Command menu" className="cmd-root" loop>
              <Command.Input placeholder="Type a command or search..." className="cmd-input" autoFocus />
              <Command.List className="cmd-list">
                <Command.Empty className="cmd-empty">No results.</Command.Empty>

                <Command.Group heading="Pages" className="cmd-group">
                  {PAGES.map((p) => (
                    <Item key={p.href} value={`page ${p.label}`} onSelect={() => go(p.href)}>
                      {p.label}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Projects" className="cmd-group">
                  {CASE_STUDIES.map((c) => (
                    <Item
                      key={c.slug}
                      value={`project ${c.name} ${c.tagline}`}
                      hint={c.tagline}
                      onSelect={() => go(`/projects/${c.slug}`)}
                    >
                      {c.name}
                    </Item>
                  ))}
                </Command.Group>

                {notes.length > 0 ? (
                  <Command.Group heading="Notes" className="cmd-group">
                    {notes.map((n) => (
                      <Item key={n.slug} value={`note ${n.title}`} onSelect={() => go(`/notes/${n.slug}`)}>
                        {n.title}
                      </Item>
                    ))}
                  </Command.Group>
                ) : null}

                <Command.Group heading="Actions" className="cmd-group">
                  <Item value="copy email" hint={SITE.email} onSelect={copyEmail}>
                    Copy email
                  </Item>
                  <Item
                    value="toggle theme dark light"
                    hint={resolvedTheme === "dark" ? "Dark" : "Light"}
                    onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
                  >
                    Toggle theme
                  </Item>
                  <Item
                    value="skim mode recruiter 10 second view"
                    hint={skimActive && pathname === "/" ? "On" : "10 second view"}
                    onSelect={() =>
                      run(() => {
                        const on = pathname === "/" ? !skimActive : true;
                        setSkim(on);
                        if (pathname !== "/") router.push("/");
                      })
                    }
                  >
                    Skim mode
                  </Item>
                  <Item value="open resume" onSelect={() => go("/resume")}>
                    Open resume
                  </Item>
                  <Item
                    value="download resume pdf"
                    hint="PDF, 1 page"
                    onSelect={() => run(() => window.open("/resume.pdf", "_blank", "noopener"))}
                  >
                    Download resume
                  </Item>
                  <Item
                    value="linkedin"
                    hint="linkedin.com"
                    onSelect={() => run(() => window.open(SITE.linkedIn, "_blank", "noopener"))}
                  >
                    Open LinkedIn
                  </Item>
                </Command.Group>
              </Command.List>
              <div className="cmd-foot" aria-hidden>
                <span>
                  <kbd>↑</kbd>
                  <kbd>↓</kbd> to move
                </span>
                <span>
                  <kbd>↵</kbd> to select
                </span>
                <span>
                  <kbd>esc</kbd> to close
                </span>
              </div>
            </Command>
          </div>
        </div>
      ) : null}
      <div className={`cmd-toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
