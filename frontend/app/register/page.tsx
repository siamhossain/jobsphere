import type { Metadata } from "next";
import { safeRedirect } from "@/lib/redirect";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create your account",
  description: "Create a free JobSphere account and apply for jobs in a minute.",
  alternates: { canonical: "/register" },
};

type Props = { searchParams: Promise<{ redirect?: string | string[] }> };

export default async function RegisterPage({ searchParams }: Props) {
  const redirect = safeRedirect((await searchParams).redirect);

  return (
    <AuthShell
      title="Create your account"
      description={redirect?.startsWith("/jobs/") ? "Sign up free, then send your application." : "It's free and takes less than a minute."}
    >
      <RegisterForm redirect={redirect} />
    </AuthShell>
  );
}
