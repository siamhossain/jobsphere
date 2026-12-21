import Link from "next/link";
import { ArrowUpRight, Clock, Layers, MapPin, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { timeAgo } from "@/lib/format";
import { CompanyLogo } from "@/components/jobs/CompanyLogo";
import type { Job } from "@/types/job";

export type JobCardVariant = "featured" | "compact" | "list";

type JobCardProps = {
  job: Job;
  /**
   * featured: large card with description, for 2-column grids.
   * compact: small vertical card, for 3–4 column grids.
   * list: one horizontal row, for search results.
   */
  variant?: JobCardVariant;
  className?: string;
};

/**
 * One card for every job listing. The whole card is a single link to the job,
 * so it is one tab stop and one click target.
 */
export function JobCard({ job, variant = "compact", className }: JobCardProps) {
  const href = `/jobs/${job._id}`;
  const posted = timeAgo(job.createdAt);

  const shell = cn(
    "group relative flex rounded-2xl border border-border bg-card text-card-foreground transition-all duration-200",
    "hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_12px_40px_-12px_rgb(198_244_50/0.18)]",
    "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background",
    "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
    className,
  );

  const title = (
    <Link
      href={href}
      className="font-heading font-semibold leading-snug text-foreground outline-none transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-2xl"
    >
      {job.title}
    </Link>
  );

  const badges = (
    <div className="flex flex-wrap gap-2">
      {job.featured && (
        <Pill className="bg-coral/15 text-coral-soft">
          <Star className="size-3 fill-current" aria-hidden />
          Featured
        </Pill>
      )}
      {job.type && <Pill className="bg-primary/12 text-primary">{job.type}</Pill>}
      <Pill className="border border-border text-muted-foreground">{job.category}</Pill>
    </div>
  );

  if (variant === "list") {
    return (
      <article className={cn(shell, "items-center gap-4 p-4 sm:gap-5 sm:p-5")}>
        <CompanyLogo company={job.company} size="md" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h3 className="truncate text-base sm:text-lg">{title}</h3>
          <Meta job={job} posted={posted} />
        </div>
        <div className="hidden md:block">{badges}</div>
        <ArrowUpRight
          className="size-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          aria-hidden
        />
      </article>
    );
  }

  if (variant === "featured") {
    return (
      <article className={cn(shell, "flex-col gap-5 p-6")}>
        <div className="flex items-start gap-4">
          <CompanyLogo company={job.company} size="lg" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="text-xl">{title}</h3>
            <p className="text-sm text-muted-foreground">
              {job.company} · {job.location}
            </p>
          </div>
        </div>

        {job.description && <p className="line-clamp-2 text-[15px] leading-relaxed text-muted-foreground">{job.description}</p>}

        {badges}

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4">
          <span className="text-sm text-muted-foreground">{posted ? `Posted ${posted}` : "Open now"}</span>
          <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-lime-hover">
            Apply now
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </div>
      </article>
    );
  }

  // compact
  return (
    <article className={cn(shell, "flex-col gap-4 p-5")}>
      <div className="flex items-start justify-between gap-3">
        <CompanyLogo company={job.company} size="md" />
        {job.featured && (
          <Pill className="bg-coral/15 text-coral-soft">
            <Star className="size-3 fill-current" aria-hidden />
            Featured
          </Pill>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-lg">{title}</h3>
        <p className="text-sm text-muted-foreground">{job.company}</p>
      </div>

      <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
        <MetaItem icon={MapPin}>{job.location}</MetaItem>
        <MetaItem icon={Layers}>{job.category}</MetaItem>
        {posted && <MetaItem icon={Clock}>{posted}</MetaItem>}
      </ul>

      <span className="mt-auto inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border text-sm font-semibold text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
        View details
        <ArrowUpRight className="size-4" aria-hidden />
      </span>
    </article>
  );
}

function Pill({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-xs font-semibold", className)}>
      {children}
    </span>
  );
}

function MetaItem({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <li className="flex min-w-0 items-center gap-2">
      <Icon className="size-4 shrink-0 text-primary/80" aria-hidden />
      <span className="truncate">{children}</span>
    </li>
  );
}

function Meta({ job, posted }: { job: Job; posted: string | null }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
      <li className="font-medium text-foreground/80">{job.company}</li>
      <MetaItem icon={MapPin}>{job.location}</MetaItem>
      {posted && <MetaItem icon={Clock}>{posted}</MetaItem>}
    </ul>
  );
}
