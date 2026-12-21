import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import FeaturedJobCards from "@/components/home/Featured/FeaturedJobCards";

export const metadata: Metadata = {
  title: "Featured jobs",
  description: "Hand-picked roles from teams that are actively hiring.",
  alternates: { canonical: "/jobs/featured" },
};

export default function FeaturedJobsPage() {
  return (
    <>
      <PageHeader title="Featured jobs" description="Hand-picked roles from teams that are actively hiring." />
      <Container className="py-12 md:py-16">
        <FeaturedJobCards />
      </Container>
    </>
  );
}
