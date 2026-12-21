"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Inbox, MoreHorizontal, Pencil, Search, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { timeAgo } from "@/lib/format";
import { CompanyLogo } from "@/components/jobs/CompanyLogo";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Job } from "@/types/job";

type View = "all" | "featured" | "standard";

const views: { value: View; label: string }[] = [
  { value: "all", label: "All" },
  { value: "featured", label: "Featured" },
  { value: "standard", label: "Not featured" },
];

type JobsTableProps = {
  jobs: Job[];
  /** Jobs whose featured switch is waiting for the API. */
  pending: Set<string>;
  /** Applications per job id; null while they load. */
  applicantCounts: Map<string, number> | null;
  onEdit: (job: Job) => void;
  onDelete: (job: Job) => void;
  onToggleFeatured: (job: Job) => void;
};

export function JobsTable({ jobs, pending, applicantCounts, onEdit, onDelete, onToggleFeatured }: JobsTableProps) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("all");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter(
      (job) =>
        (view === "all" || (view === "featured") === Boolean(job.featured)) &&
        (!q || [job.title, job.company, job.location, job.category].some((v) => v.toLowerCase().includes(q))),
    );
  }, [jobs, query, view]);

  return (
    <section className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card" aria-labelledby="jobs-heading">
      <div className="flex flex-col gap-4 border-b border-border p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-baseline gap-2">
          <h2 id="jobs-heading" className="text-lg font-semibold">
            Jobs
          </h2>
          <span className="text-sm text-muted-foreground" aria-live="polite">
            {visible.length === jobs.length ? jobs.length : `${visible.length} of ${jobs.length}`}
          </span>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex rounded-full border border-border bg-background p-1" role="group" aria-label="Show">
            {views.map((v) => (
              <button
                key={v.value}
                type="button"
                onClick={() => setView(v.value)}
                aria-pressed={view === v.value}
                className={cn(
                  "h-8 flex-1 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition-colors",
                  view === v.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {v.label}
              </button>
            ))}
          </div>

          <label className="flex h-10 items-center gap-2 rounded-full border border-border bg-background px-3.5 transition-colors focus-within:border-primary sm:w-64">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <span className="sr-only">Search jobs</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, company…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="px-5 py-16 text-center text-muted-foreground">
          {jobs.length === 0 ? "No jobs yet. Post your first one to get started." : "No jobs match. Try another search or view."}
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="h-11 pl-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Job</TableHead>
              <TableHead className="hidden text-xs font-semibold tracking-wide text-muted-foreground uppercase md:table-cell">Category</TableHead>
              <TableHead className="hidden text-xs font-semibold tracking-wide text-muted-foreground uppercase lg:table-cell">Posted</TableHead>
              <TableHead className="hidden text-xs font-semibold tracking-wide text-muted-foreground uppercase sm:table-cell">Applicants</TableHead>
              <TableHead className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Featured</TableHead>
              <TableHead className="w-12 pr-3 sm:pr-5">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((job) => (
              <TableRow key={job._id} className="border-border hover:bg-forest-700/40">
                <TableCell className="py-3 pl-4 sm:pl-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <CompanyLogo company={job.company} size="sm" />
                    <div className="flex min-w-0 flex-col">
                      <button
                        type="button"
                        onClick={() => onEdit(job)}
                        className="max-w-[8rem] truncate min-[420px]:max-w-[12rem] text-left text-[15px] font-semibold hover:text-primary sm:max-w-xs"
                      >
                        {job.title}
                      </button>
                      <span className="max-w-[8rem] truncate min-[420px]:max-w-[12rem] text-sm text-muted-foreground sm:max-w-xs">
                        {job.company} · {job.location}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <span className="inline-flex h-6 items-center rounded-full border border-border px-2.5 text-xs font-semibold text-muted-foreground">
                    {job.category}
                  </span>
                </TableCell>
                <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">{timeAgo(job.createdAt) ?? "—"}</TableCell>
                <TableCell className="hidden sm:table-cell">
                  <ApplicantCount jobId={job._id} title={job.title} count={applicantCounts?.get(job._id)} loading={!applicantCounts} />
                </TableCell>
                <TableCell>
                  <Switch
                    checked={Boolean(job.featured)}
                    disabled={pending.has(job._id)}
                    onCheckedChange={() => onToggleFeatured(job)}
                    aria-label={`Feature ${job.title}`}
                  />
                </TableCell>
                <TableCell className="pr-3 text-right sm:pr-5">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-forest-700 hover:text-foreground data-popup-open:bg-forest-700"
                      aria-label={`Actions for ${job.title}`}
                    >
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-44">
                      <DropdownMenuItem onClick={() => onEdit(job)}>
                        <Pencil aria-hidden />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem render={<Link href={`/admin/applications?job=${job._id}`} />}>
                        <Inbox aria-hidden />
                        Applicants
                      </DropdownMenuItem>
                      <DropdownMenuItem render={<Link href={`/jobs/${job._id}`} target="_blank" rel="noreferrer" />}>
                        <ExternalLink aria-hidden />
                        View live
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive" onClick={() => onDelete(job)}>
                        <Trash2 aria-hidden />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  );
}

function ApplicantCount({ jobId, title, count = 0, loading }: { jobId: string; title: string; count?: number; loading: boolean }) {
  if (loading) return <span className="text-sm text-muted-foreground">—</span>;
  if (count === 0) return <span className="text-sm text-muted-foreground">None yet</span>;

  return (
    <Link
      href={`/admin/applications?job=${jobId}`}
      aria-label={`${count} ${count === 1 ? "applicant" : "applicants"} for ${title}`}
      className="inline-flex h-7 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 text-sm font-semibold text-primary tabular-nums transition-colors hover:bg-primary/20"
    >
      <Inbox className="size-3.5" aria-hidden />
      {count}
    </Link>
  );
}
