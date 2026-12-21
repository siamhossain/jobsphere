import { createElement } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { categoryHref, categoryIcon } from "@/lib/categories";

type Category = { name: string; jobCount: number };

const plural = (n: number) => `${n} open ${n === 1 ? "job" : "jobs"}`;

/**
 * Bento grid: the biggest category is a large lime tile, the rest are small tiles.
 * Tile counts are chosen so the 4-column grid never leaves holes (1+4 or 1+8).
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  if (categories.length < 5) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <CategoryTile key={c.name} category={c} />
        ))}
      </div>
    );
  }

  const [top, ...rest] = categories;
  const small = rest.slice(0, rest.length >= 8 ? 8 : 4);

  return (
    <div className="grid auto-rows-[minmax(150px,auto)] grid-cols-2 gap-4 lg:grid-cols-4">
      <CategoryTile category={top} large />
      {small.map((c) => (
        <CategoryTile key={c.name} category={c} />
      ))}
    </div>
  );
}

export function CategoryTile({ category, large }: { category: Category; large?: boolean }) {
  return (
    <Link
      href={categoryHref(category.name)}
      className={cn(
        "group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border p-5 transition-all duration-200 motion-reduce:transition-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        large
          ? "col-span-2 row-span-2 border-primary bg-primary p-7 text-primary-foreground hover:bg-lime-hover"
          : "border-border bg-surface text-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex items-center justify-center rounded-xl",
            large ? "size-14 bg-primary-foreground text-primary" : "size-11 bg-forest-700 text-primary",
          )}
        >
          {createElement(categoryIcon(category.name), { className: large ? "size-7" : "size-5", "aria-hidden": true })}
        </span>
        <ArrowUpRight
          className={cn(
            "size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            large ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary",
          )}
          aria-hidden
        />
      </div>

      <div className="flex flex-col gap-1">
        <span className={cn("font-heading font-bold leading-tight", large ? "text-3xl md:text-4xl" : "text-lg")}>
          {category.name}
        </span>
        <span className={cn("text-sm", large ? "text-primary-foreground/75" : "text-muted-foreground")}>
          {plural(category.jobCount)}
        </span>
      </div>

      {large && (
        <span
          className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full border-[28px] border-primary-foreground/8"
          aria-hidden
        />
      )}
    </Link>
  );
}
