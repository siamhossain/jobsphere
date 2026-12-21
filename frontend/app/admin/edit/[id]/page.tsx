import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ApiError, getJobById, getJobs } from "@/lib/api";
import { EditJobForm } from "@/components/admin/EditJobForm";

export const metadata: Metadata = { title: "Edit job" };

type Props = { params: Promise<{ id: string }> };

/** Direct link to edit one job. The dashboard edits in a dialog; this page is for bookmarks and shared links. */
export default async function EditJobPage({ params }: Props) {
  const { id } = await params;

  const job = await getJobById(id).catch((error) => {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  });
  if (!job) notFound();

  const categories = await getJobs()
    .then((jobs) => [...new Set(jobs.map((j) => j.category.trim()))].sort())
    .catch(() => []);

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Link
          href="/admin"
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Dashboard
        </Link>
        <h1 className="text-3xl font-bold md:text-4xl">Edit job</h1>
        <p className="text-muted-foreground">
          {job.title} at {job.company}
        </p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <EditJobForm job={job} categories={categories} />
      </div>
    </div>
  );
}
