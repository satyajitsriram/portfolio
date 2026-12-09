"use client";

import { useLayoutEffect, useState } from "react";

function formatNyc(now: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(now);
}

export function NycClock() {
  const [time, setTime] = useState<string | null>(null);

  useLayoutEffect(() => {
    const tick = () => setTime(formatNyc(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="meta-pill font-mono tabular-nums" aria-live="polite">
      NYC {time ? <time>{time}</time> : <span className="inline-block min-w-[4.5rem]" />}
    </span>
  );
}