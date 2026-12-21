"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shows admin pages only to signed-in admins. Signed-out people go to login and
 * come back here afterwards; signed-in non-admins see a short notice.
 * The API checks the role on every change too, so this is about the experience,
 * not the security.
 */
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
  }, [loading, user, router, pathname]);

  if (loading || !user) return <AdminSkeleton />;

  if (!isAdmin) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-coral/15 text-coral">
          <ShieldAlert className="size-6" aria-hidden />
        </span>
        <h1 className="text-2xl font-semibold">Admins only</h1>
        <p className="max-w-sm text-muted-foreground">
          You&apos;re signed in as {user.name}, but this area is for JobSphere admins.
        </p>
        <Link
          href="/jobs"
          className="mt-2 inline-flex h-11 items-center rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-lime-hover"
        >
          Browse jobs
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}

export function AdminSkeleton() {
  return (
    <div className="flex flex-col gap-8" role="status" aria-label="Loading dashboard">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-48" />
          <Skeleton className="h-5 w-64" />
        </div>
        <Skeleton className="h-11 w-36 rounded-full" />
      </div>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-32 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="h-[420px] rounded-2xl" />
    </div>
  );
}
