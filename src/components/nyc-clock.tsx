"use client";

import { PROFILE } from "@/content/site";
import { useSyncExternalStore, type ReactNode } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: PROFILE.timeZone,
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

function getSnapshot() {
  return formatter.format(Date.now());
}

function getServerSnapshot() {
  return "";
}

export function LocalTime({ label, children }: { label: string; children?: ReactNode }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <p className="m-time" title={PROFILE.timeZone}>
      <time className="inline-block min-w-[5.6em]">{time}</time> {label}
      {children}
    </p>
  );
}
