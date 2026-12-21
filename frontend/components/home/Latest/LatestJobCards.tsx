import { getLatestJobs } from "@/lib/api";
import { JobGrid, JobsUnavailable } from "@/components/jobs/JobGrid";
import type { Job } from "@/types/job";

export default async function LatestJobCards({ limit }: { limit?: number }) {
  let jobs: Job[];
  try {
    jobs = await getLatestJobs();
  } catch {
    return <JobsUnavailable />;
  }

  return <JobGrid jobs={limit ? jobs.slice(0, limit) : jobs} variant="compact" />;
}
