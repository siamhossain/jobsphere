import { getJobs } from "@/lib/api";
import type { Job } from "@/types/job";

export type CategoryCount = { name: string; jobCount: number };

export type HomeData = {
  totalJobs: number;
  companies: string[];
  categories: CategoryCount[];
  cityCount: number;
  featuredJob: Job | null;
};

/** Everything the landing page shows, computed from one jobs request. Null if the API is down. */
export async function getHomeData(): Promise<HomeData | null> {
  let jobs: Job[];
  try {
    jobs = await getJobs();
  } catch {
    return null;
  }

  const categoryCounts = new Map<string, number>();
  for (const job of jobs) categoryCounts.set(job.category, (categoryCounts.get(job.category) ?? 0) + 1);

  const companies = [...new Set(jobs.map((job) => job.company.trim()))];
  const cities = new Set(
    jobs
      .map((job) => job.location.split(",")[0].trim().toLowerCase())
      .filter((city) => city && city !== "remote"),
  );

  return {
    totalJobs: jobs.length,
    companies,
    categories: [...categoryCounts.entries()]
      .map(([name, jobCount]) => ({ name, jobCount }))
      .sort((a, b) => b.jobCount - a.jobCount),
    cityCount: cities.size,
    featuredJob: jobs.find((job) => job.featured) ?? jobs[0] ?? null,
  };
}
