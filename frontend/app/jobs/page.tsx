import type { Metadata } from "next";
import { getJobs } from "@/lib/api";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { JobGrid, JobsUnavailable } from "@/components/jobs/JobGrid";
import type { Job, JobFilters } from "@/types/job";

export const metadata: Metadata = {
  title: "Find jobs",
  description: "Browse every open role on JobSphere.",
};

type Props = {
  searchParams: Promise<JobFilters>;
};

export default async function JobsPage({ searchParams }: Props) {
  const { search, location, category } = await searchParams;
  const filtered = Boolean(search || location || category);

  let jobs: Job[] | null = null;
  try {
    jobs = await getJobs({ search, location, category });
  } catch {
    jobs = null;
  }

  const summary = [search && `“${search}”`, category, location].filter(Boolean).join(" · ");

  return (
    <>
      <PageHeader
        title={category ? `${category} jobs` : "Find your next job"}
        description={filtered ? `Results for ${summary}` : "Every open role on JobSphere, newest first."}
      >
        {jobs && (
          <p className="text-sm font-medium text-primary">
            {jobs.length} {jobs.length === 1 ? "job" : "jobs"} found
          </p>
        )}
      </PageHeader>

      <Container className="py-12 md:py-16">
        {jobs ? (
          <JobGrid
            jobs={jobs}
            variant="list"
            empty={{
              title: "No jobs match your search",
              description: "Try a different keyword or location, or clear the filters to see every job.",
              action: filtered ? { label: "Clear filters", href: "/jobs" } : undefined,
            }}
          />
        ) : (
          <JobsUnavailable />
        )}
      </Container>
    </>
  );
}
