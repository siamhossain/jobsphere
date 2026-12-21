import { Suspense } from "react";
import type { Metadata } from "next";
import { getJobs } from "@/lib/api";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminSkeleton } from "@/components/admin/AdminGuard";
import { JobsUnavailable } from "@/components/jobs/JobGrid";
import type { Job } from "@/types/job";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminPage() {
  let jobs: Job[] | null = null;
  try {
    jobs = await getJobs();
  } catch {
    jobs = null;
  }

  if (!jobs) return <JobsUnavailable />;

  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminDashboard initialJobs={jobs} />
    </Suspense>
  );
}
