"use client";

import { useSyncExternalStore } from "react";
import { formatRelativeTime } from "@/lib/deploy";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

export function RelativeTime({ iso }: { iso: string }) {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);
  return (
    <time dateTime={iso} suppressHydrationWarning>
      {minute === null ? "recently" : formatRelativeTime(new Date(iso), new Date(minute * 60_000))}
    </time>
  );
}
