"use client";

import { useState } from "react";
import { btnQuiet } from "@/lib/ui";
import { CheckIcon, CopyIcon } from "./Icons";

export function CopyButton({ text, compact = false, appearance = "default" }: { text: string; compact?: boolean; appearance?: "default" | "code" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className={appearance === "code" ? "inline-flex size-10 shrink-0 items-center justify-center rounded-md text-[#f8f8f2] hover:bg-[#44475a] focus-visible:outline-[#8be9fd]" : `${btnQuiet} shrink-0`} onClick={copy} aria-label={compact ? "Copy code" : undefined} title={compact ? (copied ? "Copied" : "Copy code") : undefined}>
      {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      {!compact && (copied ? "Copied" : "Copy")}
      <span className="sr-only" role="status">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
