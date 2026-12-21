import { Container } from "@/components/shared/Container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <div className="border-b border-border bg-surface pt-[72px]">
        <Container className="flex flex-col gap-8 py-10 md:py-14">
          <Skeleton className="h-5 w-20" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <Skeleton className="size-16 rounded-2xl md:size-20" />
            <div className="flex flex-1 flex-col gap-3">
              <Skeleton className="h-7 w-40 rounded-full" />
              <Skeleton className="h-12 w-full max-w-xl" />
              <Skeleton className="h-5 w-72 max-w-full" />
            </div>
          </div>
        </Container>
      </div>
      <Container className="grid gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-8 w-48" />
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-5 w-full" />
          ))}
        </div>
        <Skeleton className="hidden h-[380px] rounded-2xl lg:block" />
      </Container>
    </>
  );
}
