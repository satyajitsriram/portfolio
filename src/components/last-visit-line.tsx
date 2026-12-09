"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "portfolio-last-visit";

export function LastVisitLine({ label }: { label: string }) {
  const [city, setCity] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const cached = sessionStorage.getItem(SESSION_KEY);
    if (cached !== null) {
      queueMicrotask(() => {
        if (!cancelled && cached) setCity(cached);
      });
      return () => {
        cancelled = true;
      };
    }
    (async () => {
      try {
        const res = await fetch("/api/visit", { method: "POST" });
        const data = res.status === 200 ? ((await res.json()) as { city?: string }) : null;
        sessionStorage.setItem(SESSION_KEY, data?.city ?? "");
        if (!cancelled && data?.city) setCity(data.city);
      } catch {
        // stays hidden
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!city) return null;

  return (
    <p className="meta-line">
      {label} <span className="text-foreground">{city}</span>
    </p>
  );
}
