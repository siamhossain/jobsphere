"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

/** Copies the current page address, e.g. to share a job. */
export function CopyLinkButton({ className, iconOnly }: { className?: string; iconOnly?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy the link");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-5 text-[15px] font-semibold text-foreground transition-colors hover:border-primary hover:text-primary",
        className,
      )}
    >
      {copied ? <Check className="size-4 text-primary" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
      <span className={iconOnly ? "sr-only" : undefined}>{copied ? "Copied" : "Copy link"}</span>
    </button>
  );
}
