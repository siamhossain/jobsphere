import { Container } from "@/components/shared/Container";
import { Skeleton } from "@/components/ui/skeleton";
import { JobGridSkeleton } from "@/components/jobs/JobGrid";

export default function Loading() {
  return (
    <>
      <div className="border-b border-border bg-surface pt-[72px]">
        <Container className="flex flex-col gap-4 py-12 md:py-16">
          <Skeleton className="h-12 w-72 max-w-full" />
          <Skeleton className="h-6 w-96 max-w-full" />
          <Skeleton className="mt-2 h-[60px] w-full max-w-3xl rounded-2xl" />
        </Container>
      </div>
      <Container className="py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <div className="hidden flex-col gap-2 lg:flex">
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-11 rounded-xl" />
            ))}
          </div>
          <div className="flex flex-col gap-5">
            <Skeleton className="h-11 w-48" />
            <JobGridSkeleton variant="list" count={6} />
          </div>
        </div>
      </Container>
    </>
  );
}
