"use client";

import { useEffect, useState } from "react";
import { LABELS } from "@/content/site";
import { formatRelativeTime, getDeployInfo } from "@/lib/deploy";

export function LastDeployed() {
  const info = getDeployInfo();
  const [relative, setRelative] = useState<string | null>(null);

  useEffect(() => {
    if (!info) return;
    const update = () =>
      setRelative(formatRelativeTime(new Date(info.deployedAt), new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [info]);

  if (!info || !relative) return null;

  return (
    <span>
      {LABELS.deployed} <time dateTime={info.deployedAt}>{relative}</time>
    </span>
  );
}