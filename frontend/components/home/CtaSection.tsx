import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";

export default function CtaSection() {
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 md:py-16">
          <span
            className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full border-[40px] border-primary-foreground/8"
            aria-hidden
          />
          <span
            className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full border-[32px] border-primary-foreground/6"
            aria-hidden
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="text-3xl leading-[1.08] font-bold md:text-5xl">Your next role is one search away</h2>
              <p className="text-lg text-primary-foreground/75">
                Create a free account to apply to any job on JobSphere in a few minutes.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/register"
                className="inline-flex h-13 items-center gap-2 rounded-full bg-primary-foreground px-7 text-base font-semibold text-primary transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                Create free account
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/jobs"
                className="inline-flex h-13 items-center rounded-full border-2 border-primary-foreground/25 px-7 text-base font-semibold transition-colors hover:border-primary-foreground"
              >
                Browse jobs
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
