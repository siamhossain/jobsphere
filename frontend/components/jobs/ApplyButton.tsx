"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ApplyForm } from "@/components/jobs/ApplyForm";

type ApplyButtonProps = {
  jobId: string;
  jobTitle: string;
  company: string;
  className?: string;
};

/**
 * "Apply now" for signed-in people, which opens the application in a dialog.
 * Signed-out people are sent to log in and brought back to this job.
 */
export function ApplyButton({ jobId, jobTitle, company, className }: ApplyButtonProps) {
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const buttonClass = cn("w-full rounded-full hover:bg-lime-hover", className);

  if (loading) return <Skeleton className={cn("h-11 w-full rounded-full", className)} />;

  if (!user) {
    return (
      <Button size="xl" className={buttonClass} nativeButton={false} render={<Link href={`/login?redirect=/jobs/${jobId}`} />}>
        <LogIn className="size-4" aria-hidden />
        Log in to apply
      </Button>
    );
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setSent(false);
      }}
    >
      <DialogTrigger render={<Button size="xl" className={buttonClass} />}>
        Apply now
        <ArrowUpRight className="size-4" aria-hidden />
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] gap-6 overflow-y-auto rounded-2xl border border-border bg-card p-6 sm:max-w-lg sm:p-8">
        {sent ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
              <CheckCircle2 className="size-8" aria-hidden />
            </span>
            <DialogHeader className="items-center gap-2">
              <DialogTitle className="font-heading text-2xl">Application sent</DialogTitle>
              <DialogDescription className="text-[15px]">
                {company} has your application for {jobTitle}. They&apos;ll reply by email.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-2 flex w-full flex-col gap-2 sm:flex-row">
              <Button size="xl" variant="outline" className="flex-1 rounded-full" onClick={() => setOpen(false)}>
                Close
              </Button>
              <Button size="xl" className="flex-1 rounded-full hover:bg-lime-hover" nativeButton={false} render={<Link href="/jobs" />}>
                Find more jobs
              </Button>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader className="gap-1.5 pr-8">
              <DialogTitle className="font-heading text-2xl">Apply for {jobTitle}</DialogTitle>
              <DialogDescription className="text-[15px]">
                at {company} · It takes about a minute.
              </DialogDescription>
            </DialogHeader>
            <ApplyForm jobId={jobId} defaultName={user.name} onSuccess={() => setSent(true)} />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
