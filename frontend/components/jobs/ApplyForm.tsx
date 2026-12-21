"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { applyToJob } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";

const COVER_NOTE_MAX = 1000;

/** Adds https:// when someone types "drive.google.com/…". */
const withProtocol = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  resume_link: z
    .string()
    .trim()
    .min(1, "Add a link to your CV")
    .transform(withProtocol)
    .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: "Enter a valid link, like https://…" })),
  cover_note: z.string().trim().max(COVER_NOTE_MAX, `Keep it under ${COVER_NOTE_MAX} characters`).optional(),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

type ApplyFormProps = {
  jobId: string;
  defaultName?: string;
  onSuccess?: () => void;
};

export function ApplyForm({ jobId, defaultName = "", onSuccess }: ApplyFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { name: defaultName, email: "", resume_link: "", cover_note: "" },
    mode: "onTouched",
  });

  const noteLength = useWatch({ control, name: "cover_note" })?.length ?? 0;

  const onSubmit = async (data: FormOutput) => {
    try {
      await applyToJob({ ...data, job_id: jobId });
      toast.success("Application sent", { description: "The employer will contact you by email." });
      onSuccess?.();
    } catch (error) {
      toast.error("Couldn't send your application", {
        description: error instanceof Error ? error.message : "Please try again in a moment.",
      });
    }
  };

  const inputClass = "h-11 rounded-xl px-3.5 text-[15px]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <FieldGroup className="gap-5">
        <Field data-invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor="apply-name">Full name</FieldLabel>
          <Input
            id="apply-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>

        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="apply-email">Email</FieldLabel>
          <Input
            id="apply-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>

        <Field data-invalid={Boolean(errors.resume_link)}>
          <FieldLabel htmlFor="apply-resume">Link to your CV</FieldLabel>
          <Input
            id="apply-resume"
            type="url"
            inputMode="url"
            placeholder="https://drive.google.com/…"
            aria-invalid={Boolean(errors.resume_link)}
            aria-describedby="apply-resume-hint"
            className={inputClass}
            {...register("resume_link")}
          />
          <FieldDescription id="apply-resume-hint">Google Drive, Dropbox, LinkedIn or your own site.</FieldDescription>
          <FieldError errors={[errors.resume_link]} />
        </Field>

        <Field data-invalid={Boolean(errors.cover_note)}>
          <div className="flex items-baseline justify-between gap-3">
            <FieldLabel htmlFor="apply-note">
              Cover note <span className="font-normal text-muted-foreground">(optional)</span>
            </FieldLabel>
            <span
              className={noteLength > COVER_NOTE_MAX ? "text-xs text-destructive" : "text-xs text-muted-foreground"}
              aria-hidden
            >
              {noteLength}/{COVER_NOTE_MAX}
            </span>
          </div>
          <Textarea
            id="apply-note"
            rows={4}
            placeholder="A few lines on why you're a good fit."
            aria-invalid={Boolean(errors.cover_note)}
            className="min-h-28 rounded-xl px-3.5 py-3 text-[15px]"
            {...register("cover_note")}
          />
          <FieldError errors={[errors.cover_note]} />
        </Field>
      </FieldGroup>

      <Button type="submit" size="xl" disabled={isSubmitting} className="w-full rounded-full hover:bg-lime-hover">
        {isSubmitting ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          <Send className="size-4" aria-hidden />
        )}
        {isSubmitting ? "Sending…" : "Send application"}
      </Button>
    </form>
  );
}
