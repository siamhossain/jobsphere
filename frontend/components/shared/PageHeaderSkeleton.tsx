import { Container } from "@/components/shared/Container";
import { Skeleton } from "@/components/ui/skeleton";

/** Placeholder for PageHeader while a page loads. */
export function PageHeaderSkeleton() {
  return (
    <div className="border-b border-border bg-surface pt-[72px]">
      <Container className="flex flex-col gap-4 py-12 md:py-16">
        <Skeleton className="h-12 w-72 max-w-full" />
        <Skeleton className="h-6 w-96 max-w-full" />
      </Container>
    </div>
  );
}
