import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, CalendarDays, Layers, MapPin, Star } from "lucide-react";
import { ApiError, getJobById, getJobs } from "@/lib/api";
import { timeAgo } from "@/lib/format";
import { categoryHref } from "@/lib/categories";
import { SITE_URL } from "@/lib/config";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CompanyLogo } from "@/components/jobs/CompanyLogo";
import { JobGrid } from "@/components/jobs/JobGrid";
import { ApplyButton } from "@/components/jobs/ApplyButton";
import { CopyLinkButton } from "@/components/jobs/CopyLinkButton";
import type { Job } from "@/types/job";

type Props = {
  params: Promise<{ id: string }>;
};

/** One request per page view, shared by the metadata and the page. Null when the job doesn't exist. */
const loadJob = cache(async (id: string): Promise<Job | null> => {
  try {
    return await getJobById(id);
  } catch (error) {
    // The API answers 404 for an unknown id and 400 for a malformed one.
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await loadJob((await params).id).catch(() => null);
  if (!job) return { title: "Job not found" };
  const title = `${job.title} at ${job.company}`;
  const description = summary(job.description);
  return {
    title,
    description,
    alternates: { canonical: `/jobs/${job._id}` },
    openGraph: { title, description, url: `/jobs/${job._id}` },
  };
}

/** First ~155 characters of the description on one line, cut at a word. */
function summary(text: string) {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length <= 155 ? flat : `${flat.slice(0, 155).replace(/\s+\S*$/, "")}…`;
}

/**
 * schema.org JobPosting, so search engines can show the job in their job listings.
 * Only fields we really have are included.
 */
function jobPostingJsonLd(job: Job) {
  const remote = /remote/i.test(job.location);
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.createdAt,
    hiringOrganization: { "@type": "Organization", name: job.company },
    industry: job.category,
    ...(remote
      ? { jobLocationType: "TELECOMMUTE" }
      : { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location } } }),
    url: `${SITE_URL}/jobs/${job._id}`,
  };
}

const dateFormat = new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" });

export default async function JobDetailsPage({ params }: Props) {
  const { id } = await params;
  const job = await loadJob(id);
  if (!job) notFound();

  const similar = await getJobs({ category: job.category })
    .then((jobs) => jobs.filter((j) => j._id !== job._id).slice(0, 3))
    .catch(() => [] as Job[]);

  const posted = timeAgo(job.createdAt);
  const paragraphs = job.description.split(/\n\s*\n/).filter((p) => p.trim());

  const facts = [
    { icon: Building2, label: "Company", value: job.company },
    { icon: MapPin, label: "Location", value: job.location },
    { icon: Layers, label: "Category", value: job.category },
    job.createdAt && { icon: CalendarDays, label: "Posted", value: dateFormat.format(new Date(job.createdAt)) },
  ].filter(Boolean) as { icon: React.ElementType; label: string; value: string }[];

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so text in a job can't close this script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd(job)).replace(/</g, "\\u003c") }}
      />

      {/* Header */}
      <div className="relative overflow-hidden border-b border-border bg-surface pt-[72px]">
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] size-[480px] rounded-full bg-primary/8 blur-3xl"
          aria-hidden
        />
        <Container className="relative flex flex-col gap-8 py-10 md:py-14">
          <Link
            href="/jobs"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden />
            All jobs
          </Link>

          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <CompanyLogo company={job.company} size="lg" className="md:size-20" />
            <div className="flex min-w-0 flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {job.featured && (
                  <span className="inline-flex h-7 items-center gap-1 rounded-full bg-coral/15 px-3 text-xs font-semibold text-coral-soft">
                    <Star className="size-3 fill-current" aria-hidden />
                    Featured
                  </span>
                )}
                <Link
                  href={categoryHref(job.category)}
                  className="inline-flex h-7 items-center rounded-full border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {job.category}
                </Link>
              </div>
              <h1 className="text-3xl font-bold leading-tight md:text-5xl">{job.title}</h1>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-muted-foreground">
                <li className="flex items-center gap-2 font-medium text-foreground/90">
                  <Building2 className="size-4 text-primary" aria-hidden />
                  {job.company}
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary" aria-hidden />
                  {job.location}
                </li>
                {posted && (
                  <li className="flex items-center gap-2">
                    <CalendarDays className="size-4 text-primary" aria-hidden />
                    Posted {posted}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Body */}
      <Container className="grid gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
        <article className="flex min-w-0 flex-col gap-8">
          <section className="flex flex-col gap-4" aria-labelledby="about-role">
            <h2 id="about-role" className="text-2xl font-semibold">
              About the role
            </h2>
            <div className="flex max-w-[68ch] flex-col gap-4 text-[17px] leading-[1.75] text-muted-foreground">
              {paragraphs.map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
            aria-labelledby="about-company"
          >
            <div className="flex items-center gap-4">
              <CompanyLogo company={job.company} size="md" />
              <div>
                <h2 id="about-company" className="text-lg font-semibold">
                  {job.company}
                </h2>
                <p className="text-sm text-muted-foreground">Hiring in {job.location}</p>
              </div>
            </div>
            <Link
              href={`/jobs?search=${encodeURIComponent(job.company)}`}
              className="w-fit text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              See all jobs at {job.company}
            </Link>
          </section>
        </article>

        {/* Apply card: sticky beside the text on large screens */}
        <aside className="hidden lg:block" aria-label="Apply">
          <div className="sticky top-[96px] flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-[0_20px_60px_-24px_rgb(0_0_0/0.6)]">
            <div className="flex flex-col gap-1">
              <p className="font-heading text-xl font-semibold">Interested?</p>
              <p className="text-sm text-muted-foreground">Send your CV link and a short note. It takes a minute.</p>
            </div>

            <dl className="flex flex-col divide-y divide-border rounded-xl border border-border">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 px-4 py-3">
                  <Icon className="size-4 shrink-0 text-primary" aria-hidden />
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="ml-auto truncate text-right text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-2">
              <ApplyButton jobId={job._id} jobTitle={job.title} company={job.company} />
              <CopyLinkButton />
            </div>
          </div>
        </aside>
      </Container>

      {similar.length > 0 && (
        <section className="border-t border-border bg-surface py-14 md:py-20">
          <Container className="flex flex-col gap-8">
            <SectionHeader
              title={`More ${job.category} jobs`}
              action={{ label: "View all", href: categoryHref(job.category) }}
            />
            <JobGrid jobs={similar} variant="compact" className="lg:grid-cols-3" />
          </Container>
        </section>
      )}

      {/* Apply bar: stays at the bottom of the screen on small screens, and stops above the footer */}
      <div className="sticky bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-lg lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <ApplyButton jobId={job._id} jobTitle={job.title} company={job.company} className="flex-1" />
          <CopyLinkButton iconOnly className="w-11 shrink-0 px-0" />
        </div>
      </div>
    </>
  );
}
