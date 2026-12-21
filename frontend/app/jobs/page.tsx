import type { Metadata } from "next";
import { getJobs } from "@/lib/api";
import { facet, filterJobs, hasFilters, jobsHref, parseJobParams } from "@/lib/jobs";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { HeroSearch } from "@/components/home/HeroSearch";
import { JobGrid, JobsUnavailable } from "@/components/jobs/JobGrid";
import { JobFilterPanel } from "@/components/jobs/JobFilterPanel";
import { MobileFilters } from "@/components/jobs/MobileFilters";
import { SortSelect } from "@/components/jobs/SortSelect";
import { ActiveFilters } from "@/components/jobs/ActiveFilters";
import type { Job } from "@/types/job";

export const metadata: Metadata = {
  title: "Find jobs",
  description: "Search and filter every open role on JobSphere by keyword, category and location.",
  alternates: { canonical: "/jobs" },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function JobsPage({ searchParams }: Props) {
  const params = parseJobParams(await searchParams);

  // One request for every job: the counts in the filters need the full list,
  // and the list is small enough to filter here.
  let all: Job[] | null = null;
  try {
    all = await getJobs();
  } catch {
    all = null;
  }

  const jobs = all ? filterJobs(all, params) : [];
  const filtered = hasFilters(params);
  const activeCount = [params.category, params.location, params.featured].filter(Boolean).length;

  const panel = all && (
    <JobFilterPanel
      params={params}
      categories={facet(all, "category")}
      locations={facet(all, "location")}
      total={all.length}
      featuredCount={all.filter((job) => job.featured).length}
    />
  );

  return (
    <>
      <PageHeader
        title={params.category ? `${params.category} jobs` : "Find your next job"}
        description={
          all ? `${all.length} open roles from ${new Set(all.map((j) => j.company)).size} companies.` : undefined
        }
      >
        <HeroSearch
          key={`${params.search ?? ""}|${params.location ?? ""}`}
          defaultSearch={params.search}
          defaultLocation={params.location}
          keep={{ category: params.category, featured: params.featured, sort: params.sort }}
          className="mt-2 max-w-3xl"
        />
      </PageHeader>

      <Container className="py-10 md:py-14">
        {all ? (
          <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
            <aside className="hidden lg:block" aria-label="Filters">
              <div className="sticky top-[96px]">{panel}</div>
            </aside>

            <section className="flex min-w-0 flex-col gap-5" aria-labelledby="results-heading">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="results-heading" className="text-lg font-semibold" aria-live="polite">
                  <span className="text-primary">{jobs.length}</span> {jobs.length === 1 ? "job" : "jobs"}
                  {filtered ? (jobs.length === 1 ? " matches your filters" : " match your filters") : " open now"}
                </h2>
                <div className="flex items-center gap-2">
                  <MobileFilters activeCount={activeCount}>{panel}</MobileFilters>
                  <SortSelect params={params} />
                </div>
              </div>

              <ActiveFilters params={params} />

              <JobGrid
                jobs={jobs}
                variant="list"
                empty={{
                  title: "No jobs match your filters",
                  description: "Try another keyword or location, or remove a filter to see more roles.",
                  action: filtered ? { label: "Clear all filters", href: jobsHref({ sort: params.sort }) } : undefined,
                }}
              />
            </section>
          </div>
        ) : (
          <JobsUnavailable />
        )}
      </Container>
    </>
  );
}
