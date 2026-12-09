"use client";

import { LABELS } from "@/content/site";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const ORDER = ["system", "light", "dark"] as const;
const LABEL: Record<string, string> = LABELS.themes;

const noop = () => () => {};

export function ThemeCycle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const current = mounted ? (theme ?? "system") : "system";

  return (
    <button
      type="button"
      onClick={() => {
        const i = ORDER.indexOf(current as (typeof ORDER)[number]);
        setTheme(ORDER[(i + 1) % ORDER.length]);
      }}
      aria-label="Change color theme"
    >
      {LABELS.theme}: <span className="m-dotted">{LABEL[current] ?? LABEL.system}</span>
    </button>
  );
}