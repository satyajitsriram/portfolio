export type DeployInfo = {
  deployedAt: string;
};

export function getDeployInfo(): DeployInfo | null {
  const deployedAt =
    process.env.VERCEL_GIT_COMMIT_DATE ??
    process.env.BUILD_TIMESTAMP ??
    process.env.NEXT_PUBLIC_BUILD_TIMESTAMP;

  if (!deployedAt) return null;

  const parsed = new Date(deployedAt);
  if (Number.isNaN(parsed.getTime())) return null;

  return { deployedAt: parsed.toISOString() };
}

export function formatRelativeTime(from: Date, to: Date): string {
  const diffMs = to.getTime() - from.getTime();
  const diffSec = Math.round(diffMs / 1000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  const absSec = Math.abs(diffSec);
  if (absSec < 60) return rtf.format(-diffSec, "second");
  const diffMin = Math.round(diffSec / 60);
  if (Math.abs(diffMin) < 60) return rtf.format(-diffMin, "minute");
  const diffHr = Math.round(diffMin / 60);
  if (Math.abs(diffHr) < 48) return rtf.format(-diffHr, "hour");
  const diffDay = Math.round(diffHr / 24);
  return rtf.format(-diffDay, "day");
}