import { CheckCircle2 } from "lucide-react";
import { getHomeData } from "@/lib/home";
import { LogoMark } from "@/components/shared/Logo";
import { CompanyLogo } from "@/components/jobs/CompanyLogo";

type AuthShellProps = {
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
};

const perks = [
  "Search by keyword, category and location",
  "Apply with a link to your CV, no long forms",
  "Free for job seekers",
];

/** Split screen for login and sign-up: the form on the left, a brand panel with live job numbers on the right. */
export async function AuthShell({ title, description, children }: AuthShellProps) {
  const data = await getHomeData();

  return (
    <div className="grid min-h-dvh pt-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex items-center justify-center px-5 py-12 sm:px-8 md:py-16">
        <div className="flex w-full max-w-[420px] flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
            <p className="text-[15px] text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-border bg-surface lg:flex" aria-hidden>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgb(239_245_234/6%)_1px,transparent_1px),linear-gradient(to_bottom,rgb(239_245_234/6%)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <div className="pointer-events-none absolute -top-32 -right-32 size-[520px] rounded-full bg-primary/12 blur-3xl" />

        <div className="relative m-auto flex w-full max-w-md flex-col gap-8 p-10">
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-heading text-xl font-bold tracking-tight">JobSphere</span>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl bg-primary p-8 text-primary-foreground shadow-[0_30px_80px_-30px_rgb(198_244_50/0.45)]">
            {data ? (
              <>
                <p className="font-heading text-6xl font-bold leading-none tracking-tight">{data.totalJobs}</p>
                <p className="text-lg font-semibold">
                  open roles from {data.companies.length} companies, ready for you to apply.
                </p>
                <div className="flex -space-x-2 pt-2">
                  {data.companies.slice(0, 6).map((company) => (
                    <CompanyLogo
                      key={company}
                      company={company}
                      size="sm"
                      className="ring-2 ring-primary"
                    />
                  ))}
                </div>
              </>
            ) : (
              <p className="font-heading text-3xl font-bold leading-tight">Your next role is one search away.</p>
            )}
          </div>

          <ul className="flex flex-col gap-3">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-[15px] text-foreground/90">
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
