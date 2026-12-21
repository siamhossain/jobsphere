"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { registerUser } from "@/lib/auth";
import { withRedirect } from "@/lib/redirect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { FormAlert } from "@/components/auth/FormAlert";
import { FormSkeleton, inputClass } from "@/components/auth/LoginForm";
import { useRedirectWhenSignedIn } from "@/components/auth/useRedirectWhenSignedIn";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(60, "Keep your name under 60 characters"),
  email: z.string().trim().pipe(z.email("Enter a valid email address")),
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    // bcrypt only reads the first 72 bytes.
    .max(72, "Use 72 characters or fewer"),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

const levels = [
  { label: "Too short", color: "bg-destructive" },
  { label: "Weak", color: "bg-destructive" },
  { label: "Fair", color: "bg-coral" },
  { label: "Good", color: "bg-primary/70" },
  { label: "Strong", color: "bg-primary" },
];

/** 0 = under 8 characters, then one point each for length 12+, mixed case, a digit and a symbol (max 4). */
function strength(password: string) {
  if (password.length < 8) return 0;
  const points = [
    password.length >= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
  return Math.max(1, points);
}

export function RegisterForm({ redirect }: { redirect: string | null }) {
  const leaving = useRedirectWhenSignedIn(redirect);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "" },
    mode: "onTouched",
  });

  const password = useWatch({ control, name: "password" }) ?? "";
  const score = strength(password);

  const onSubmit = async (data: FormOutput) => {
    setServerError(null);
    try {
      const user = await registerUser(data);
      toast.success(`Welcome to JobSphere, ${user.name.split(" ")[0]}`);
    } catch (error) {
      setServerError(
        error instanceof Error && error.message === "User already exists"
          ? "An account with this email already exists. Try logging in instead."
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      );
    }
  };

  // After a successful submit, keep the form up until the page changes.
  const redirecting = isSubmitSuccessful && leaving;
  const busy = isSubmitting || redirecting;

  if (leaving && !busy) return <FormSkeleton fields={3} />;

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
        <FormAlert message={serverError} />

        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(errors.name)}>
            <FieldLabel htmlFor="register-name">Full name</FieldLabel>
            <Input
              id="register-name"
              autoComplete="name"
              autoFocus
              aria-invalid={Boolean(errors.name)}
              className={inputClass}
              {...register("name")}
            />
            <FieldError errors={[errors.name]} />
          </Field>

          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel htmlFor="register-email">Email</FieldLabel>
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
              {...register("email")}
            />
            <FieldError errors={[errors.email]} />
          </Field>

          <Field data-invalid={Boolean(errors.password)}>
            <FieldLabel htmlFor="register-password">Password</FieldLabel>
            <PasswordInput
              id="register-password"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby="register-password-strength"
              className={inputClass}
              {...register("password")}
            />
            <div className="flex items-center gap-3" id="register-password-strength">
              <div className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden>
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      "h-1.5 rounded-full bg-forest-700 transition-colors",
                      password && score >= step && levels[score].color,
                    )}
                  />
                ))}
              </div>
              <FieldDescription className="w-20 text-right text-xs" aria-live="polite">
                {password ? levels[score].label : "8+ characters"}
              </FieldDescription>
            </div>
            <FieldError errors={[errors.password]} />
          </Field>
        </FieldGroup>

        <Button type="submit" size="xl" disabled={busy} className="h-12 w-full rounded-full hover:bg-lime-hover">
          {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {redirecting ? "Taking you there…" : isSubmitting ? "Creating your account…" : "Create account"}
        </Button>
      </form>

      <p className="text-center text-[15px] text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={withRedirect("/login", redirect)}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
