"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import type { JobInput } from "@/types/job";

const text = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, min === 1 ? `Enter the ${label}` : `${label[0].toUpperCase() + label.slice(1)} needs at least ${min} characters`)
    .max(max, `Keep the ${label} under ${max} characters`);

const schema = z.object({
  title: text("job title", 3, 100),
  company: text("company name", 1, 80),
  location: text("location", 2, 80),
  category: text("category", 2, 40),
  description: text("description", 20, 5000),
  featured: z.boolean(),
});

export type JobFormValues = z.infer<typeof schema>;

const empty: JobFormValues = { title: "", company: "", location: "", category: "", description: "", featured: false };

type JobFormProps = {
  /** Existing job when editing; leave out to create one. */
  defaultValues?: Partial<JobInput>;
  /** Existing categories, offered as suggestions so new jobs reuse the same names. */
  categories?: string[];
  submitLabel: string;
  onSubmit: (values: JobFormValues) => Promise<void>;
  onCancel?: () => void;
};

/** Create and edit form for a job, used in the dashboard dialog and on the edit page. */
export function JobForm({ defaultValues, categories = [], submitLabel, onSubmit, onCancel }: JobFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<JobFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...empty, ...defaultValues, featured: defaultValues?.featured ?? false },
    mode: "onTouched",
  });

  const input = "h-11 rounded-xl px-3.5 text-[15px]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <FieldGroup className="gap-5">
        <Field data-invalid={Boolean(errors.title)}>
          <FieldLabel htmlFor="job-title">Job title</FieldLabel>
          <Input id="job-title" placeholder="e.g. Product Designer" aria-invalid={Boolean(errors.title)} className={input} {...register("title")} />
          <FieldError errors={[errors.title]} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.company)}>
            <FieldLabel htmlFor="job-company">Company</FieldLabel>
            <Input id="job-company" placeholder="e.g. Canva" aria-invalid={Boolean(errors.company)} className={input} {...register("company")} />
            <FieldError errors={[errors.company]} />
          </Field>

          <Field data-invalid={Boolean(errors.location)}>
            <FieldLabel htmlFor="job-location">Location</FieldLabel>
            <Input id="job-location" placeholder="e.g. Dhaka, Bangladesh or Remote" aria-invalid={Boolean(errors.location)} className={input} {...register("location")} />
            <FieldError errors={[errors.location]} />
          </Field>
        </div>

        <Field data-invalid={Boolean(errors.category)}>
          <FieldLabel htmlFor="job-category">Category</FieldLabel>
          <Input
            id="job-category"
            list="job-category-options"
            placeholder="e.g. Design"
            autoComplete="off"
            aria-invalid={Boolean(errors.category)}
            className={input}
            {...register("category")}
          />
          <datalist id="job-category-options">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <FieldDescription>Pick an existing category so the job shows up under the right filter.</FieldDescription>
          <FieldError errors={[errors.category]} />
        </Field>

        <Field data-invalid={Boolean(errors.description)}>
          <FieldLabel htmlFor="job-description">Description</FieldLabel>
          <Textarea
            id="job-description"
            rows={6}
            placeholder="What the role involves, who you're looking for, and how you work."
            aria-invalid={Boolean(errors.description)}
            className="min-h-36 rounded-xl px-3.5 py-3 text-[15px]"
            {...register("description")}
          />
          <FieldDescription>Leave a blank line between paragraphs.</FieldDescription>
          <FieldError errors={[errors.description]} />
        </Field>

        <Controller
          control={control}
          name="featured"
          render={({ field }) => (
            <label
              htmlFor="job-featured"
              className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border bg-forest-700/40 px-4 py-3.5"
            >
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold">Feature this job</span>
                <span className="text-sm text-muted-foreground">Featured jobs appear on the home page and get a coral badge.</span>
              </span>
              <Switch id="job-featured" checked={field.value} onCheckedChange={field.onChange} onBlur={field.onBlur} />
            </label>
          )}
        />
      </FieldGroup>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button type="button" size="xl" variant="outline" className="rounded-full" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" size="xl" disabled={isSubmitting} className="rounded-full hover:bg-lime-hover">
          {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
