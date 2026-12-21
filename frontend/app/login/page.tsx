import type { Metadata } from "next";
import { safeRedirect } from "@/lib/redirect";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to JobSphere to apply for jobs.",
  alternates: { canonical: "/login" },
};

type Props = { searchParams: Promise<{ redirect?: string | string[] }> };

export default async function LoginPage({ searchParams }: Props) {
  const redirect = safeRedirect((await searchParams).redirect);

  return (
    <AuthShell
      title="Welcome back"
      description={redirect?.startsWith("/jobs/") ? "Log in to finish applying for this job." : "Log in to apply for jobs and pick up where you left off."}
    >
      <LoginForm redirect={redirect} />
    </AuthShell>
  );
}
