import type { MetadataRoute } from "next";
import { getJobs } from "@/lib/api";
import { SITE_URL } from "@/lib/config";

/** Rebuilt at most once an hour, so new jobs show up for search engines. */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/jobs`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/jobs/featured`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/jobs/latest`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/register`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/login`, changeFrequency: "yearly", priority: 0.2 },
  ];

  // If the API is down, still publish the fixed pages.
  const jobs = await getJobs().catch(() => []);

  return [
    ...pages,
    ...jobs.map((job) => ({
      url: `${SITE_URL}/jobs/${job._id}`,
      lastModified: job.updatedAt ?? job.createdAt,
      changeFrequency: "weekly" as const,
      priority: job.featured ? 0.8 : 0.6,
    })),
  ];
}
