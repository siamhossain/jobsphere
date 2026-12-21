import Link from "next/link";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { jobsHref, type Facet } from "@/lib/jobs";
import type { JobSearchParams } from "@/types/job";

type JobFilterPanelProps = {
  params: JobSearchParams;
  categories: Facet[];
  locations: Facet[];
  total: number;
  featuredCount: number;
};

/**
 * Filter options as plain links, so filtering works without JavaScript and every
 * result page has its own URL. Used in the desktop sidebar and the mobile sheet.
 */
export function JobFilterPanel({ params, categories, locations, total, featuredCount }: JobFilterPanelProps) {
  return (
    <div className="flex flex-col gap-8">
      <FilterGroup title="Category">
        <Option href={jobsHref(params, { category: undefined })} active={!params.category} count={total}>
          All categories
        </Option>
        {categories.map((c) => (
          <Option
            key={c.name}
            href={jobsHref(params, { category: params.category === c.name ? undefined : c.name })}
            active={params.category === c.name}
            count={c.count}
          >
            {c.name}
          </Option>
        ))}
      </FilterGroup>

      <FilterGroup title="Location">
        <Option href={jobsHref(params, { location: undefined })} active={!params.location} count={total}>
          Anywhere
        </Option>
        {locations.slice(0, 8).map((l) => {
          const active = params.location?.toLowerCase() === l.name.toLowerCase();
          return (
            <Option
              key={l.name}
              href={jobsHref(params, { location: active ? undefined : l.name })}
              active={active}
              count={l.count}
            >
              {l.name}
            </Option>
          );
        })}
      </FilterGroup>

      {featuredCount > 0 && (
        <FilterGroup title="Show">
          <Link
            href={jobsHref(params, { featured: params.featured ? undefined : "1" })}
            role="switch"
            aria-checked={Boolean(params.featured)}
            className="group flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 text-[15px] text-muted-foreground transition-colors hover:bg-forest-700/60 hover:text-foreground"
          >
            <span className="flex items-center gap-2.5">
              <Star className="size-4 text-coral" aria-hidden />
              Featured only
            </span>
            <span
              className={cn(
                "relative h-6 w-10 shrink-0 rounded-full border border-border bg-forest-700 transition-colors",
                params.featured && "border-primary bg-primary",
              )}
              aria-hidden
            >
              <span
                className={cn(
                  "absolute top-0.5 left-0.5 size-[18px] rounded-full bg-muted-foreground transition-transform motion-reduce:transition-none",
                  params.featured && "translate-x-4 bg-primary-foreground",
                )}
              />
            </span>
          </Link>
        </FilterGroup>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="px-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{title}</h2>
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </section>
  );
}

function Option({
  href,
  active,
  count,
  children,
}: {
  href: string;
  active: boolean;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        scroll={false}
        aria-current={active ? "true" : undefined}
        className={cn(
          "flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors",
          active
            ? "bg-primary/12 font-semibold text-foreground"
            : "text-muted-foreground hover:bg-forest-700/60 hover:text-foreground",
        )}
      >
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
            active ? "border-primary bg-primary text-primary-foreground" : "border-border",
          )}
          aria-hidden
        >
          {active && <Check className="size-3.5" strokeWidth={3} />}
        </span>
        <span className="min-w-0 flex-1 truncate">{children}</span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs tabular-nums",
            active ? "bg-primary text-primary-foreground" : "bg-forest-700 text-muted-foreground",
          )}
        >
          {count}
        </span>
      </Link>
    </li>
  );
}
