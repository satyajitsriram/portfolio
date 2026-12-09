"use client";

import { useSyncExternalStore } from "react";

const SERVER_YEAR = Number(process.env.NEXT_PUBLIC_BUILD_YEAR ?? "2026");

function subscribe() {
  return () => {};
}

function getYear() {
  return new Date().getFullYear();
}

export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, getYear, () => SERVER_YEAR);
  return <>{year}</>;
}