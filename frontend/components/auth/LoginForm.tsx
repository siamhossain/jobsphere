"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { loginUser } from "@/lib/auth";
import { withRedirect } from "@/lib/redirect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { FormAlert } from "@/components/auth/FormAlert";
import { useRedirectWhenSignedIn } from "@/components/auth/useRedirectWhenSignedIn";

const schema = z.object({
  email: z.string().trim().pipe(z.email("Enter a valid email address")),
  password: z.string().min(1, "Enter your password"),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export const inputClass = "h-12 rounded-xl px-4 text-[15px]";

export function LoginForm({ redirect }: { redirect: string | null }) {
  const leaving = useRedirectWhenSignedIn(redirect);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = async ({ email, password }: FormOutput) => {
    setServerError(null);
    try {
      const user = await loginUser(email, password);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      // useRedirectWhenSignedIn moves on once the saved session updates.
    } catch (error) {
      setServerError(
        error instanceof Error && error.message !== "Invalid credentials"
          ? error.message
          : "That email and password don't match an account.",
      );
    }
  };

  // After a successful submit, keep the form up until the page changes.
  const redirecting = isSubmitSuccessful && leaving;
  const busy = isSubmitting || redirecting;

  if (leaving && !busy) return <FormSkeleton fields={2} />;

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
        <FormAlert message={serverError} />

        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel htmlFor="login-email">Email</FieldLabel>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              autoFocus
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
              {...register("email")}
            />
            <FieldError errors={[errors.email]} />
          </Field>

          <Field data-invalid={Boolean(errors.password)}>
            <FieldLabel htmlFor="login-password">Password</FieldLabel>
            <PasswordInput
              id="login-password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              className={inputClass}
              {...register("password")}
            />
            <FieldError errors={[errors.password]} />
          </Field>
        </FieldGroup>

        <Button type="submit" size="xl" disabled={busy} className="h-12 w-full rounded-full hover:bg-lime-hover">
          {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {redirecting ? "Taking you there…" : isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>

      <p className="text-center text-[15px] text-muted-foreground">
        New to JobSphere?{" "}
        <Link
          href={withRedirect("/register", redirect)}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Create a free account
        </Link>
      </p>
    </div>
  );
}

export function FormSkeleton({ fields }: { fields: number }) {
  return (
    <div className="flex flex-col gap-5" role="status" aria-label="Loading">
      {Array.from({ length: fields }, (_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-12 rounded-xl" />
        </div>
      ))}
      <Skeleton className="mt-1 h-12 rounded-full" />
    </div>
  );
}
