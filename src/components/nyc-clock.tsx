"use client";

import { useEffect, useState } from "react";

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
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () => setTime(formatNyc(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs tabular-nums text-muted" suppressHydrationWarning>
      NYC {time || "..."}
    </span>
  );
}