import type { Job, JobSearchParams, JobSort } from "@/types/job";

export const SORT_OPTIONS: { value: JobSort; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title (A–Z)" },
];

export type Facet = { name: string; count: number };

const includes = (value: string | undefined, query: string) => value?.toLowerCase().includes(query) ?? false;
const time = (job: Job) => (job.createdAt ? new Date(job.createdAt).getTime() : 0);

/** Reads the URL params of /jobs into a clean object, dropping empty or unknown values. */
export function parseJobParams(params: Record<string, string | string[] | undefined>): JobSearchParams {
  const one = (key: string) => {
    const value = params[key];
    const text = (Array.isArray(value) ? value[0] : value)?.trim();
    return text || undefined;
  };
  const sort = one("sort");
  return {
    search: one("search"),
    location: one("location"),
    category: one("category"),
    featured: one("featured") === "1" ? "1" : undefined,
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as JobSort) : undefined,
  };
}

/**
 * Filters and sorts jobs on our side. The API only searches titles, so doing it
 * here also lets the keyword match the company, category and description.
 */
export function filterJobs(jobs: Job[], params: JobSearchParams): Job[] {
  const search = params.search?.toLowerCase();
  const location = params.location?.toLowerCase();

  const result = jobs.filter(
    (job) =>
      (!search || [job.title, job.company, job.category, job.description].some((v) => includes(v, search))) &&
      (!location || includes(job.location, location)) &&
      (!params.category || job.category === params.category) &&
      (!params.featured || job.featured),
  );

  switch (params.sort) {
    case "oldest":
      return result.sort((a, b) => time(a) - time(b));
    case "title":
      return result.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return result.sort((a, b) => time(b) - time(a));
  }
}

/** Counts jobs per value of one field, most common first. */
export function facet(jobs: Job[], field: "category" | "location"): Facet[] {
  const counts = new Map<string, number>();
  for (const job of jobs) {
    const name = job[field]?.trim();
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Builds a /jobs link from the current params with some changed. `undefined` removes a param. */
export function jobsHref(current: JobSearchParams, patch: Partial<JobSearchParams> = {}): string {
  const merged = { ...current, ...patch };
  const query = new URLSearchParams();
  for (const key of ["search", "location", "category", "featured", "sort"] as const) {
    const value = merged[key];
    if (value && !(key === "sort" && value === "newest")) query.set(key, value);
  }
  const text = query.toString();
  return text ? `/jobs?${text}` : "/jobs";
}

export const hasFilters = (p: JobSearchParams) => Boolean(p.search || p.location || p.category || p.featured);
