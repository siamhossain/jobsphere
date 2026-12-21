"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type HeroSearchProps = {
  defaultSearch?: string;
  defaultLocation?: string;
  /** Other /jobs params to keep when searching again, e.g. the chosen category. */
  keep?: Record<string, string | undefined>;
  className?: string;
};

/** Keyword + location search that sends people to /jobs with the filters in the URL. */
export function HeroSearch({ defaultSearch = "", defaultLocation = "", keep, className }: HeroSearchProps) {
  const router = useRouter();
  const [search, setSearch] = useState(defaultSearch);
  const [location, setLocation] = useState(defaultLocation);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(keep ?? {})) if (value) params.set(key, value);
    if (search.trim()) params.set("search", search.trim());
    if (location.trim()) params.set("location", location.trim());
    const query = params.toString();
    router.push(query ? `/jobs?${query}` : "/jobs");
  };

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className={cn(
        "flex flex-col gap-1.5 rounded-2xl border border-border bg-card p-1.5 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.5)] sm:flex-row sm:items-center",
        className,
      )}
    >
      <label className="flex min-h-12 flex-[1.3] items-center gap-3 rounded-xl px-4 transition-colors focus-within:bg-forest-700/60">
        <Search className="size-5 shrink-0 text-primary" aria-hidden />
        <span className="sr-only">Job title or keyword</span>
        <input
                    value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Job title or keyword"
          autoComplete="off"
          className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
      </label>

      <span className="hidden h-8 w-px bg-border sm:block" aria-hidden />

      <label className="flex min-h-12 flex-1 items-center gap-3 rounded-xl px-4 transition-colors focus-within:bg-forest-700/60">
        <MapPin className="size-5 shrink-0 text-primary" aria-hidden />
        <span className="sr-only">Location</span>
        <input
                    value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City or remote"
          autoComplete="off"
          className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
      </label>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-lime-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
      >
        <Search className="size-4 sm:hidden" aria-hidden />
        Search jobs
      </button>
    </form>
  );
}
