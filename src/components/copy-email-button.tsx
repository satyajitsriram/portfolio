"use client";

import { useCallback, useState } from "react";
import { SITE } from "@/lib/site";

type CopyEmailButtonProps = {
  className?: string;
  compact?: boolean;
};

export function CopyEmailButton({ className = "", compact }: CopyEmailButtonProps) {
  const [toast, setToast] = useState<string | null>(null);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setToast("Email copied");
    } catch {
      setToast("Could not copy");
    }
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  return (
  <span className={`relative inline-flex ${className}`}>
      <button type="button" onClick={copy} className="link-quiet text-sm">
        {compact ? "Copy email" : SITE.email}
      </button>
      {toast ? (
        <span
          className="toast-pop absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap"
          role="status"
        >
          {toast}
        </span>
      ) : null}
    </span>
  );
}