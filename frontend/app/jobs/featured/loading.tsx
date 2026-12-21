import { Container } from "@/components/shared/Container";
import { PageHeaderSkeleton } from "@/components/shared/PageHeaderSkeleton";
import { JobGridSkeleton } from "@/components/jobs/JobGrid";

export default function Loading() {
  return (
    <>
      <PageHeaderSkeleton />
      <Container className="py-12 md:py-16">
        <JobGridSkeleton variant="featured" count={4} />
      </Container>
    </>
  );
}
