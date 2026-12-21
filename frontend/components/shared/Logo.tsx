import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Hide the word mark and show only the icon. */
  iconOnly?: boolean;
  href?: string;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn("flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground", className)}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="size-5">
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4a12 12 0 0 1 0 16" />
      </svg>
    </span>
  );
}

export function Logo({ className, iconOnly, href = "/" }: LogoProps) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)} aria-label="JobSphere home">
      <LogoMark />
      {!iconOnly && <span className="font-heading text-xl font-bold tracking-tight text-foreground">JobSphere</span>}
    </Link>
  );
}
