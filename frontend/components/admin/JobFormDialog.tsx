"use client";

import { toast } from "sonner";
import { createJob, updateJob } from "@/lib/api";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { JobForm, type JobFormValues } from "@/components/admin/JobForm";
import { useAdminError } from "@/components/admin/useAdminError";
import type { Job } from "@/types/job";

type JobFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The job to edit. Leave out to post a new one. */
  job?: Job | null;
  categories: string[];
  onSaved: (job: Job, created: boolean) => void;
};

export function JobFormDialog({ open, onOpenChange, job, categories, onSaved }: JobFormDialogProps) {
  const handleError = useAdminError();
  const editing = Boolean(job);

  const submit = async (values: JobFormValues) => {
    try {
      const saved = job ? await updateJob(job._id, values) : await createJob(values);
      toast.success(editing ? "Job updated" : "Job posted", { description: saved.title });
      onSaved(saved, !editing);
      onOpenChange(false);
    } catch (error) {
      handleError(error, editing ? "save the job" : "post the job");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] gap-6 overflow-y-auto rounded-2xl border border-border bg-card p-6 sm:max-w-2xl sm:p-8">
        <DialogHeader className="gap-1.5 pr-8">
          <DialogTitle className="font-heading text-2xl">{editing ? "Edit job" : "Post a new job"}</DialogTitle>
          <DialogDescription className="text-[15px]">
            {editing ? "Changes go live as soon as you save." : "The job goes live on JobSphere as soon as you post it."}
          </DialogDescription>
        </DialogHeader>
        {/* key: start from a clean form each time the dialog opens for another job */}
        <JobForm
          key={job?._id ?? "new"}
          defaultValues={job ?? undefined}
          categories={categories}
          submitLabel={editing ? "Save changes" : "Post job"}
          onSubmit={submit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
