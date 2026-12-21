"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";
import { CompanyLogo } from "@/components/jobs/CompanyLogo";
import { categoryHref } from "@/lib/categories";
import type { CategoryCount } from "@/lib/home";
import type { Job } from "@/types/job";

type HeroVisualProps = {
  featuredJob: Job | null;
  categories: CategoryCount[];
  companies: string[];
};

/** Three floating cards built from real data: a featured job, roles per category, and hiring companies. */
export function HeroVisual({ featuredJob, categories, companies }: HeroVisualProps) {
  const reduce = useReducedMotion();
  const top = categories.slice(0, 4);
  const max = Math.max(1, ...top.map((c) => c.jobCount));

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const float = (offset: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -8, 0] },
          transition: { duration: 6, delay: offset, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <div className="relative mx-auto flex w-full max-w-[460px] flex-col gap-4">
      {featuredJob && (
        <motion.div {...enter(0.15)}>
          <motion.div {...float(0)}>
            <Link
              href={`/jobs/${featuredJob._id}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)] transition-colors hover:border-primary/50"
            >
              <CompanyLogo company={featuredJob.company} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-heading font-semibold text-foreground group-hover:text-primary">
                  {featuredJob.title}
                </p>
                <p className="truncate text-sm text-muted-foreground">
                  {featuredJob.company} · {featuredJob.location}
                </p>
              </div>
              {featuredJob.featured ? (
                <span className="inline-flex h-6 shrink-0 items-center gap-1 rounded-full bg-coral px-2.5 text-xs font-bold text-forest-950">
                  <Star className="size-3 fill-current" aria-hidden />
                  Featured
                </span>
              ) : (
                <ArrowUpRight className="size-5 text-muted-foreground" aria-hidden />
              )}
            </Link>
          </motion.div>
        </motion.div>
      )}

      {top.length > 0 && (
        <motion.div {...enter(0.3)} className="sm:ml-10">
          <motion.div {...float(1.5)}>
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)]">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-medium text-muted-foreground">Open roles by category</p>
                <p className="font-heading text-2xl font-bold text-foreground">{categories.reduce((n, c) => n + c.jobCount, 0)}</p>
              </div>
              <ul className="flex flex-col gap-3">
                {top.map((c, i) => (
                  <li key={c.name}>
                    <Link href={categoryHref(c.name)} className="group flex flex-col gap-1.5">
                      <span className="flex justify-between text-sm">
                        <span className="font-medium text-foreground group-hover:text-primary">{c.name}</span>
                        <span className="text-muted-foreground">{c.jobCount}</span>
                      </span>
                      <span className="h-2 overflow-hidden rounded-full bg-forest-950">
                        <motion.span
                          className="block h-full rounded-full bg-primary"
                          style={{ width: `${(c.jobCount / max) * 100}%`, transformOrigin: "left" }}
                          {...(reduce
                            ? {}
                            : {
                                initial: { scaleX: 0 },
                                animate: { scaleX: 1 },
                                transition: { duration: 0.9, delay: 0.6 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
                              })}
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}

      {companies.length > 0 && (
        <motion.div {...enter(0.45)} className="sm:ml-4 sm:mr-8">
          <motion.div {...float(3)}>
            <div className="flex items-center gap-4 rounded-2xl bg-primary p-4 text-primary-foreground shadow-[0_24px_60px_-24px_rgb(198_244_50/0.35)]">
              <div className="flex -space-x-3">
                {companies.slice(0, 4).map((company) => (
                  <CompanyLogo key={company} company={company} size="sm" className="ring-2 ring-primary" />
                ))}
              </div>
              <p className="font-heading text-[15px] font-bold leading-snug">
                {companies.length} {companies.length === 1 ? "company is" : "companies are"} hiring on JobSphere
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
