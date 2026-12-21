import { CloudOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { JobCard, type JobCardVariant } from "@/components/jobs/JobCard";
import { JobCardSkeleton } from "@/components/jobs/JobCardSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import type { Job } from "@/types/job";

const layouts: Record<JobCardVariant, string> = {
  featured: "grid grid-cols-1 gap-5 md:grid-cols-2",
  compact: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
  list: "flex flex-col gap-3",
};

type JobGridProps = {
  jobs: Job[];
  variant?: JobCardVariant;
  className?: string;
  empty?: { title: string; description?: string; action?: { label: string; href: string } };
};

export function JobGrid({ jobs, variant = "compact", className, empty }: JobGridProps) {
  if (jobs.length === 0) {
    return (
      <EmptyState
        title={empty?.title ?? "No jobs yet"}
        description={empty?.description ?? "New roles are added every day. Check back soon."}
        action={empty?.action}
      />
    );
  }

  return (
    <div className={cn(layouts[variant], className)}>
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} variant={variant} />
      ))}
    </div>
  );
}

export function JobGridSkeleton({ variant = "compact", count = 4 }: { variant?: JobCardVariant; count?: number }) {
  return (
    <div className={layouts[variant]} role="status" aria-label="Loading jobs">
      {Array.from({ length: count }, (_, i) => (
        <JobCardSkeleton key={i} variant={variant} />
      ))}
    </div>
  );
}

/** Shown when the API can't be reached. */
export function JobsUnavailable() {
  return (
    <EmptyState
      icon={CloudOff}
      title="We couldn't load jobs right now"
      description="The job service didn't respond. Please refresh the page in a moment."
    />
  );
}
