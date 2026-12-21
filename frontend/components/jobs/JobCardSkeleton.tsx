import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { JobCardVariant } from "@/components/jobs/JobCard";

/** Loading placeholder shaped like a JobCard of the same variant. */
export function JobCardSkeleton({ variant = "compact", className }: { variant?: JobCardVariant; className?: string }) {
  const shell = cn("rounded-2xl border border-border bg-card", className);

  if (variant === "list") {
    return (
      <div className={cn(shell, "flex items-center gap-5 p-5")} aria-hidden>
        <Skeleton className="size-12 rounded-xl" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </div>
    );
  }

  if (variant === "featured") {
    return (
      <div className={cn(shell, "flex flex-col gap-5 p-6")} aria-hidden>
        <div className="flex gap-4">
          <Skeleton className="size-16 rounded-2xl" />
          <div className="flex flex-1 flex-col gap-2 pt-1">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <div className="flex justify-between border-t border-border pt-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn(shell, "flex flex-col gap-4 p-5")} aria-hidden>
      <Skeleton className="size-12 rounded-xl" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <Skeleton className="h-10 w-full rounded-xl" />
    </div>
  );
}
