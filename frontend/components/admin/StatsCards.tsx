import Link from "next/link";
import { ArrowUpRight, Briefcase, Building2, Inbox, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { countByJob } from "@/components/admin/useApplications";
import type { Application, Job } from "@/types/job";

type Stat = {
  label: string;
  value: number | string;
  icon: typeof Briefcase;
  accent?: boolean;
  note?: string;
  href?: string;
};

/**
 * Four headline numbers. `applications` is null while they load (or if they
 * couldn't be loaded), which shows a dash.
 */
export function StatsCards({ jobs, applications }: { jobs: Job[]; applications: Application[] | null }) {
  const featured = jobs.filter((job) => job.featured).length;
  const jobsWithApplicants = countByJob(applications).size;
  const stats: Stat[] = [
    { label: "Open jobs", value: jobs.length, icon: Briefcase, accent: true },
    { label: "Featured", value: featured, icon: Star, note: jobs.length ? `${Math.round((featured / jobs.length) * 100)}% of jobs` : undefined },
    { label: "Companies", value: new Set(jobs.map((j) => j.company.trim().toLowerCase())).size, icon: Building2 },
    {
      label: "Applications",
      value: applications?.length ?? "—",
      icon: Inbox,
      note: applications?.length ? `across ${jobsWithApplicants} ${jobsWithApplicants === 1 ? "job" : "jobs"}` : undefined,
      href: "/admin/applications",
    },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, accent, note, href }) => (
        <div
          key={label}
          className={cn(
            "relative flex flex-col gap-4 rounded-2xl border p-5",
            href && "transition-colors focus-within:border-primary hover:border-primary/60",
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
            {href && (
              // Stretched link: the whole card is clickable, the list stays valid.
              <Link href={href} className="ml-auto self-center text-primary outline-none after:absolute after:inset-0 after:rounded-2xl">
                <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">View all {label.toLowerCase()}</span>
              </Link>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
