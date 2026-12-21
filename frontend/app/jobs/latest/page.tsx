import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import LatestJobCards from "@/components/home/Latest/LatestJobCards";

export const metadata: Metadata = {
  title: "Latest jobs",
  description: "The newest openings on JobSphere.",
  alternates: { canonical: "/jobs/latest" },
};

export default function LatestJobsPage() {
  return (
    <>
      <PageHeader title="Latest jobs" description="Fresh openings, newest first." />
      <Container className="py-12 md:py-16">
        <LatestJobCards />
      </Container>
    </>
  );
}
