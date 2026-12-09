"use client";

import { useEffect, useState } from "react";

type PathResponse = {
  ok: boolean;
  arrival?: { minutesLabel: string };
};

export function PathTrainLine({ label: prefix }: { label: string }) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/path");
        if (!res.ok) return;
        const data = (await res.json()) as PathResponse;
        if (!cancelled && data.ok && data.arrival?.minutesLabel) {
          setLabel(data.arrival.minutesLabel);
        }
      } catch {
        // hide on failure
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!label) return null;

  return (
    <p className="meta-line text-xs text-muted">
      {prefix} <span className="text-foreground">{label}</span>
    </p>
  );
}