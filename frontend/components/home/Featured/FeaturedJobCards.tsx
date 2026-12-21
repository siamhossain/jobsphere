import { getFeaturedJobs } from "@/lib/api";
import { JobGrid, JobsUnavailable } from "@/components/jobs/JobGrid";
import type { Job } from "@/types/job";

export default async function FeaturedJobCards({ limit }: { limit?: number }) {
  let jobs: Job[];
  try {
    jobs = await getFeaturedJobs();
  } catch {
    return <JobsUnavailable />;
  }

  return (
    <JobGrid
      jobs={limit ? jobs.slice(0, limit) : jobs}
      variant="featured"
      empty={{ title: "No featured jobs yet", action: { label: "Browse all jobs", href: "/jobs" } }}
    />
  );
}
