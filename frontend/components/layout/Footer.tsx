import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";

const columns = [
  {
    title: "Find work",
    links: [
      { label: "Browse all jobs", href: "/jobs" },
      { label: "Featured jobs", href: "/jobs/featured" },
      { label: "Latest jobs", href: "/jobs/latest" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Create an account", href: "/register" },
      { label: "Log in", href: "/login" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.6fr] md:gap-10">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-[15px] leading-relaxed text-muted-foreground">
            Find the job that fits your life. Search roles from teams that are hiring now and apply in minutes.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
            <h2 className="font-heading text-base font-semibold text-foreground">{column.title}</h2>
            <ul className="flex flex-col gap-1">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-[15px] text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
          <h2 className="font-heading text-xl font-bold leading-tight">Ready for your next role?</h2>
          <p className="text-[15px] text-muted-foreground">
            Create a free account to apply to jobs and keep track of your applications.
          </p>
          <Link
            href="/register"
            className="inline-flex h-11 w-fit items-center gap-1.5 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-lime-hover"
          >
            Get started
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} JobSphere. All rights reserved.</p>
          <p>Made for job seekers and the teams hiring them.</p>
        </Container>
      </div>
    </footer>
  );
}
