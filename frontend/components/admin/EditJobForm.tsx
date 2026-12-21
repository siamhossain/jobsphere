"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateJob } from "@/lib/api";
import { JobForm, type JobFormValues } from "@/components/admin/JobForm";
import { useAdminError } from "@/components/admin/useAdminError";
import type { Job } from "@/types/job";

export function EditJobForm({ job, categories }: { job: Job; categories: string[] }) {
  const router = useRouter();
  const handleError = useAdminError();

  const submit = async (values: JobFormValues) => {
    try {
      await updateJob(job._id, values);
      toast.success("Job updated", { description: values.title });
      router.push("/admin");
    } catch (error) {
      handleError(error, "save the job");
    }
  };

  return (
    <JobForm
      defaultValues={job}
      categories={categories}
      submitLabel="Save changes"
      onSubmit={submit}
      onCancel={() => router.push("/admin")}
    />
  );
}
