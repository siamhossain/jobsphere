import Link from "next/link";
import { X } from "lucide-react";
import { jobsHref } from "@/lib/jobs";
import type { JobSearchParams } from "@/types/job";

/** Removable chips for every filter in use, plus "Clear all". */
export function ActiveFilters({ params }: { params: JobSearchParams }) {
  const chips = [
    params.search && { label: `“${params.search}”`, href: jobsHref(params, { search: undefined }) },
    params.category && { label: params.category, href: jobsHref(params, { category: undefined }) },
    params.location && { label: params.location, href: jobsHref(params, { location: undefined }) },
    params.featured && { label: "Featured only", href: jobsHref(params, { featured: undefined }) },
  ].filter(Boolean) as { label: string; href: string }[];

  if (chips.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((chip) => (
        <li key={chip.label}>
          <Link
            href={chip.href}
            scroll={false}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 pr-2 pl-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/20"
          >
            {chip.label}
            <X className="size-3.5 text-primary" aria-hidden />
            <span className="sr-only">Remove filter</span>
          </Link>
        </li>
      ))}
      {chips.length > 1 && (
        <li>
          <Link
            href={jobsHref({ sort: params.sort })}
            scroll={false}
            className="px-2 text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            Clear all
          </Link>
        </li>
      )}
    </ul>
  );
}
