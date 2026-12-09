"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const ORDER = ["system", "light", "dark"] as const;
const LABEL: Record<string, string> = { system: "System", light: "Light", dark: "Dark" };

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
      Theme: <span className="m-dotted">{LABEL[current] ?? "System"}</span>
    </button>
  );
}