"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { updateJob } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { StatsCards } from "@/components/admin/StatsCards";
import { JobsTable } from "@/components/admin/JobsTable";
import { JobFormDialog } from "@/components/admin/JobFormDialog";
import { DeleteJobDialog } from "@/components/admin/DeleteJobDialog";
import { useAdminError } from "@/components/admin/useAdminError";
import { countByJob, useApplications } from "@/components/admin/useApplications";
import type { Job } from "@/types/job";

const byNewest = (a: Job, b: Job) => (b.createdAt ?? "").localeCompare(a.createdAt ?? "");

export function AdminDashboard({ initialJobs }: { initialJobs: Job[] }) {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const handleError = useAdminError();

  const [jobs, setJobs] = useState(() => [...initialJobs].sort(byNewest));
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);
  const [deleting, setDeleting] = useState<Job | null>(null);
  const [pending, setPending] = useState<Set<string>>(new Set());

  // "Post a job" in the navbar links to /admin?new=1.
  const createFromLink = searchParams.get("new") === "1";
  const formOpen = creating || createFromLink || Boolean(editing);

  const { applications } = useApplications();
  const applicantCounts = useMemo(() => (applications ? countByJob(applications) : null), [applications]);

  const categories = useMemo(() => [...new Set(jobs.map((j) => j.category.trim()))].sort(), [jobs]);

  const closeForm = () => {
    setCreating(false);
    setEditing(null);
    if (createFromLink) router.replace("/admin", { scroll: false });
  };

  const saveJob = (saved: Job, created: boolean) =>
    setJobs((prev) => (created ? [saved, ...prev] : prev.map((j) => (j._id === saved._id ? saved : j))));

  const toggleFeatured = async (job: Job) => {
    const next = !job.featured;
    setPending((p) => new Set(p).add(job._id));
    setJobs((prev) => prev.map((j) => (j._id === job._id ? { ...j, featured: next } : j)));
    try {
      const { title, company, location, category, description } = job;
      await updateJob(job._id, { title, company, location, category, description, featured: next });
      toast.success(next ? "Job featured" : "Job no longer featured", { description: job.title });
    } catch (error) {
      setJobs((prev) => prev.map((j) => (j._id === job._id ? { ...j, featured: !next } : j)));
      handleError(error, "update the job");
    } finally {
      setPending((p) => {
        const copy = new Set(p);
        copy.delete(job._id);
        return copy;
      });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-3xl font-bold md:text-4xl">Dashboard</h1>
          <p className="text-muted-foreground">
            {user ? `Welcome back, ${user.name.split(" ")[0]}. ` : ""}Post, edit and feature jobs here.
          </p>
        </div>
        <Button size="xl" className="rounded-full hover:bg-lime-hover" onClick={() => setCreating(true)}>
          <Plus className="size-4" aria-hidden />
          Post a job
        </Button>
      </header>

      <StatsCards jobs={jobs} applications={applications} />

      <JobsTable
        jobs={jobs}
        pending={pending}
        applicantCounts={applicantCounts}
        onEdit={setEditing}
        onDelete={setDeleting}
        onToggleFeatured={toggleFeatured}
      />

      <JobFormDialog
        open={formOpen}
        onOpenChange={(open) => !open && closeForm()}
        job={editing}
        categories={categories}
        onSaved={saveJob}
      />

      <DeleteJobDialog
        job={deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        onDeleted={(id) => setJobs((prev) => prev.filter((j) => j._id !== id))}
      />
    </div>
  );
}
