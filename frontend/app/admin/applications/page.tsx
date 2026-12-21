import { Suspense } from "react";
import type { Metadata } from "next";
import { ApplicationsView, ApplicationsSkeleton } from "@/components/admin/ApplicationsView";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage() {
  return (
    <Suspense fallback={<ApplicationsSkeleton />}>
      <ApplicationsView />
    </Suspense>
  );
}
