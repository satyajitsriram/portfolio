"use client";

import { useEffect, useState } from "react";

export function LastVisitLine() {
  const [city, setCity] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/visit");
        if (res.status === 204 || !res.ok) return;
        const data = (await res.json()) as { ok?: boolean; city?: string };
        if (!cancelled && data.ok && data.city) {
          setCity(data.city);
        }
      } catch {
        // hide on failure
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!city) return null;

  return (
    <p className="meta-line">
      Last visit from <span className="text-foreground">{city}</span>
    </p>
  );
}