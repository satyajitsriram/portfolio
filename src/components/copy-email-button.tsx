"use client";

import { useCallback, useState } from "react";
import { SITE } from "@/lib/site";

type CopyEmailButtonProps = {
  variant?: "primary" | "quiet";
  label?: string;
};

export function CopyEmailButton({ variant = "quiet", label }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState<null | "ok" | "fail">(null);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    window.setTimeout(() => setCopied(null), 2000);
  }, []);

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={copy}
        className={variant === "primary" ? "btn-primary" : "link-quiet"}
      >
        {label ?? (variant === "primary" ? "Copy email" : SITE.email)}
      </button>
      <span
        className={`toast-pop ${copied ? "is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {copied === "fail" ? "Could not copy" : `Copied ${SITE.email}`}
      </span>
    </span>
  );
}