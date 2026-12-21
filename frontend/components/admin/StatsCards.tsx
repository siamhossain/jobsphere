import { Briefcase, Building2, Layers, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Job } from "@/types/job";

/** Four headline numbers, all counted from the current job list. */
export function StatsCards({ jobs }: { jobs: Job[] }) {
  const featured = jobs.filter((job) => job.featured).length;
  const stats = [
    { label: "Open jobs", value: jobs.length, icon: Briefcase, accent: true },
    { label: "Featured", value: featured, icon: Star, note: jobs.length ? `${Math.round((featured / jobs.length) * 100)}% of jobs` : undefined },
    { label: "Companies", value: new Set(jobs.map((j) => j.company.trim().toLowerCase())).size, icon: Building2 },
    { label: "Categories", value: new Set(jobs.map((j) => j.category.trim())).size, icon: Layers },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, accent, note }) => (
        <div
          key={label}
          className={cn(
            "flex flex-col gap-4 rounded-2xl border p-5",
            accent ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <dt className={cn("text-sm font-semibold", accent ? "text-primary-foreground/80" : "text-muted-foreground")}>
              {label}
            </dt>
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-xl",
                accent ? "bg-primary-foreground/10" : label === "Featured" ? "bg-coral/15 text-coral" : "bg-forest-700 text-primary",
              )}
            >
              <Icon className="size-4" aria-hidden />
            </span>
          </div>
          <dd className="flex items-baseline gap-2">
            <span className="font-heading text-4xl font-bold tabular-nums">{value}</span>
            {note && <span className="text-xs text-muted-foreground">{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
