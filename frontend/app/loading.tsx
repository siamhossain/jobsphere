import { Container } from "@/components/shared/Container";
import { PageHeaderSkeleton } from "@/components/shared/PageHeaderSkeleton";
import { JobGridSkeleton } from "@/components/jobs/JobGrid";

/** Fallback for any page without its own loading state. */
export default function Loading() {
  return (
    <>
      <PageHeaderSkeleton />
      <Container className="py-12 md:py-16">
        <JobGridSkeleton variant="compact" count={8} />
      </Container>
    </>
  );
}
