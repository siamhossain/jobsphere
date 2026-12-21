"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteJob } from "@/lib/api";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAdminError } from "@/components/admin/useAdminError";
import type { Job } from "@/types/job";

type DeleteJobDialogProps = {
  job: Job | null;
  onOpenChange: (open: boolean) => void;
  onDeleted: (id: string) => void;
};

export function DeleteJobDialog({ job, onOpenChange, onDeleted }: DeleteJobDialogProps) {
  const handleError = useAdminError();
  const [deleting, setDeleting] = useState(false);

  const confirm = async () => {
    if (!job) return;
    setDeleting(true);
    try {
      await deleteJob(job._id);
      toast.success("Job deleted", { description: job.title });
      onDeleted(job._id);
      onOpenChange(false);
    } catch (error) {
      handleError(error, "delete the job");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AlertDialog open={Boolean(job)} onOpenChange={(open) => !deleting && onOpenChange(open)}>
      <AlertDialogContent className="gap-6 rounded-2xl border border-border bg-card p-6 sm:max-w-md">
        <AlertDialogHeader className="gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
            <Trash2 className="size-5" aria-hidden />
          </span>
          <AlertDialogTitle className="font-heading text-xl">Delete this job?</AlertDialogTitle>
          <AlertDialogDescription className="text-[15px]">
            <strong className="text-foreground">{job?.title}</strong> at {job?.company} will be removed from JobSphere
            straight away. This can&apos;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel size="xl" className="rounded-full" disabled={deleting}>
            Keep job
          </AlertDialogCancel>
          <AlertDialogAction
            size="xl"
            onClick={confirm}
            disabled={deleting}
            className="rounded-full bg-destructive text-white hover:bg-destructive/85"
          >
            {deleting && <Loader2 className="size-4 animate-spin" aria-hidden />}
            {deleting ? "Deleting…" : "Delete job"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
