"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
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

export function LocalTime() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <p className="m-time" title="America/New_York">
      <time className="inline-block min-w-[5.6em]">{time}</time> local time in NYC
    </p>
  );
}

export function NycClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span className="clock" title="Local time in New York">
      <span className="clock__dot" aria-hidden />
      NYC <time className="inline-block min-w-[5.6em]">{time}</time>
    </span>
  );
}