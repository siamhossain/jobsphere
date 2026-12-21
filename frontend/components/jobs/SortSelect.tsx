"use client";

import { useRouter } from "next/navigation";
import { ArrowDownUp } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SORT_OPTIONS, jobsHref } from "@/lib/jobs";
import type { JobSearchParams, JobSort } from "@/types/job";

export function SortSelect({ params }: { params: JobSearchParams }) {
  const router = useRouter();

  return (
    <Select
      items={SORT_OPTIONS}
      value={params.sort ?? "newest"}
      onValueChange={(value) => router.push(jobsHref(params, { sort: (value as JobSort) ?? undefined }), { scroll: false })}
    >
      <SelectTrigger
        aria-label="Sort jobs"
        className="h-11! gap-2 rounded-full border-border bg-card! px-4 text-sm font-semibold"
      >
        <ArrowDownUp className="size-4 text-primary" aria-hidden />
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
