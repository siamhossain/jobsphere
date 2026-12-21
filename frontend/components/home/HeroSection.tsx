import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { HeroSearch } from "@/components/home/HeroSearch";
import { HeroVisual } from "@/components/home/HeroVisual";
import { categoryHref } from "@/lib/categories";
import type { HomeData } from "@/lib/home";

export default function HeroSection({ data }: { data: HomeData | null }) {
  const tags = data?.categories.slice(0, 4) ?? [];

  return (
    <section className="relative overflow-hidden pt-[72px]">
      {/* Background: faint grid fading out, plus a lime glow behind the cards */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(239_245_234/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(239_245_234/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-24 right-[-8%] size-[560px] rounded-full bg-primary/12 blur-[120px]"
        aria-hidden
      />

      <Container className="relative grid items-center gap-14 py-16 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:py-24">
        <div className="flex flex-col gap-7 duration-700 animate-in fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
          {data && data.totalJobs > 0 && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-coral" />
              </span>
              {data.totalJobs} open {data.totalJobs === 1 ? "role" : "roles"} right now
            </span>
          )}

          <h1 className="text-[2.75rem] leading-[1.02] font-bold sm:text-6xl lg:text-[4.25rem]">
            Find the job that fits your life, <span className="text-primary">not just your CV</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Search roles from teams that are hiring now, filter by what matters to you, and apply in a few minutes.
          </p>

          <HeroSearch />

          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted-foreground">Popular:</span>
              {tags.map((tag) => (
                <Link
                  key={tag.name}
                  href={categoryHref(tag.name)}
                  className="inline-flex h-9 items-center rounded-full border border-border px-3.5 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {data && (
          <div className="hidden md:block">
            <HeroVisual featuredJob={data.featuredJob} categories={data.categories} companies={data.companies} />
          </div>
        )}
      </Container>
    </section>
  );
}
