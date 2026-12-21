"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Briefcase, FileText, Inbox, Mail, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { initials, timeAgo } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { safeHttpUrl, useApplications } from "@/components/admin/useApplications";
import type { Application } from "@/types/job";

const ALL = "all";

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

/** Everyone who applied, newest first, filterable by job (?job=<id>) and searchable. */
export function ApplicationsView() {
  const { applications, failed } = useApplications();
  const router = useRouter();
  const jobId = useSearchParams().get("job");
  const [query, setQuery] = useState("");

  // Jobs that have applicants, for the filter.
  const jobOptions = useMemo(() => {
    const jobs = new Map<string, { label: string; count: number }>();
    for (const app of applications ?? []) {
      if (!app.job_id) continue;
      const entry = jobs.get(app.job_id._id);
      if (entry) entry.count++;
      else jobs.set(app.job_id._id, { label: `${app.job_id.title} · ${app.job_id.company}`, count: 1 });
    }
    return [
      { value: ALL, label: "All jobs" },
      ...[...jobs]
        .map(([value, { label, count }]) => ({ value, label: `${label} (${count})` }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    ];
  }, [applications]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (applications ?? []).filter(
      (app) =>
        (!jobId || app.job_id?._id === jobId) &&
        (!q || [app.name, app.email, app.job_id?.title ?? ""].some((v) => v.toLowerCase().includes(q))),
    );
  }, [applications, jobId, query]);

  const jobKnown = !jobId || jobOptions.some((o) => o.value === jobId);
  const total = applications?.length ?? 0;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-bold md:text-4xl">Applications</h1>
        <p className="text-muted-foreground">
          {applications
            ? `${total} ${total === 1 ? "candidate has" : "candidates have"} applied so far.`
            : "Everyone who has applied to your jobs."}
        </p>
      </header>

      <section className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card" aria-labelledby="applications-heading">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-baseline gap-2">
            <h2 id="applications-heading" className="text-lg font-semibold">
              Candidates
            </h2>
            {applications && (
              <span className="text-sm text-muted-foreground" aria-live="polite">
                {visible.length === total ? total : `${visible.length} of ${total}`}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Select
              items={jobOptions}
              value={jobKnown ? (jobId ?? ALL) : ALL}
              onValueChange={(value) =>
                router.replace(value && value !== ALL ? `/admin/applications?job=${value}` : "/admin/applications", {
                  scroll: false,
                })
              }
              disabled={!applications}
            >
              <SelectTrigger aria-label="Filter by job" className="h-10! w-full gap-2 rounded-full border-border bg-background! px-3.5 text-sm font-semibold sm:w-64">
                <Briefcase className="size-4 shrink-0 text-primary" aria-hidden />
                <span className="min-w-0 flex-1 truncate text-left">
                  <SelectValue />
                </span>
              </SelectTrigger>
              <SelectContent align="end" alignItemWithTrigger={false}>
                {jobOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <label className="flex h-10 items-center gap-2 rounded-full border border-border bg-background px-3.5 transition-colors focus-within:border-primary sm:w-60">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <span className="sr-only">Search candidates</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or email…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>
          </div>
        </div>

        {failed ? (
          <Empty title="Couldn't load applications" body="Check that the API is running, then reload the page." />
        ) : !applications ? (
          <ListSkeleton />
        ) : !jobKnown ? (
          <Empty
            title="No applicants for this job yet"
            body="When someone applies, they'll show up here."
            action={{ href: "/admin/applications", label: "Show all applications" }}
          />
        ) : visible.length === 0 ? (
          total === 0 ? (
            <Empty title="No applications yet" body="Candidates who apply to your jobs will show up here." />
          ) : (
            <Empty title="No candidates match" body="Try another name, email or job." />
          )
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((app) => (
              <li key={app._id}>
                <ApplicationRow app={app} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function ApplicationRow({ app }: { app: Application }) {
  const cv = safeHttpUrl(app.resume_link);
  const job = app.job_id;
  const subject = job ? `Your application for ${job.title}` : "Your application";

  return (
    <article className="flex flex-col gap-4 p-4 sm:p-5 md:flex-row md:items-start md:gap-5">
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest-700 font-heading text-sm font-bold text-primary"
        aria-hidden
      >
        {initials(app.name)}
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-[15px] font-semibold">{app.name}</h3>
          <time dateTime={app.createdAt} title={dateFormat.format(new Date(app.createdAt))} className="text-sm text-muted-foreground">
            {timeAgo(app.createdAt) ?? "—"}
          </time>
        </div>

        <p className="flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
          <span>Applied for</span>
          {job ? (
            <>
              <Link href={`/jobs/${job._id}`} target="_blank" className="font-semibold text-foreground hover:text-primary">
                {job.title}
              </Link>
              <span>· {job.company}</span>
            </>
          ) : (
            <span className="italic">a job that has been deleted</span>
          )}
        </p>

        {app.cover_note?.trim() && <CoverNote text={app.cover_note.trim()} />}

        <div className="flex flex-wrap gap-2 pt-1">
          {cv ? (
            <a
              href={cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-lime-hover"
            >
              <FileText className="size-4" aria-hidden />
              View CV
              <ArrowUpRight className="size-3.5" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <span className="inline-flex h-9 items-center rounded-full border border-border px-4 text-sm text-muted-foreground">
              No valid CV link
            </span>
          )}
          <a
            href={`mailto:${app.email}?subject=${encodeURIComponent(subject)}`}
            className="inline-flex h-9 max-w-full items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="size-4 shrink-0" aria-hidden />
            <span className="truncate">{app.email}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

const LONG_NOTE = 220;

function CoverNote({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > LONG_NOTE;

  return (
    <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
      <p className={cn("text-sm leading-relaxed whitespace-pre-line text-foreground/90", long && !open && "line-clamp-3")}>{text}</p>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-1.5 text-sm font-semibold text-primary hover:underline"
        >
          {open ? "Show less" : "Read full note"}
        </button>
      )}
    </div>
  );
}

function Empty({ title, body, action }: { title: string; body: string; action?: { href: string; label: string } }) {
  return (
    <div className="flex flex-col items-center gap-3 px-5 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-forest-700 text-primary">
        <Inbox className="size-5" aria-hidden />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="max-w-sm text-muted-foreground">{body}</p>
      {action && (
        <Link href={action.href} className="mt-1 text-sm font-semibold text-primary hover:underline">
          {action.label}
        </Link>
      )}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="divide-y divide-border" role="status" aria-label="Loading applications">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex gap-5 p-5">
          <Skeleton className="size-11 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2.5">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-9 w-56 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ApplicationsSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-5 w-72" />
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <Skeleton className="h-10 w-full rounded-full md:ml-auto md:w-[31rem]" />
        </div>
        <ListSkeleton />
      </div>
    </div>
  );
}
