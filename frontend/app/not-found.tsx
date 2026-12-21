import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="flex min-h-[80dvh] flex-col items-center justify-center gap-6 pt-[72px] text-center">
      <p className="font-heading text-[7rem] leading-none font-bold tracking-tighter text-primary md:text-[10rem]" aria-hidden>
        404
      </p>
      <div className="flex max-w-md flex-col gap-3">
        <h1 className="text-3xl font-bold md:text-4xl">This page doesn&apos;t exist</h1>
        <p className="text-lg text-muted-foreground">
          The link may be old or mistyped. The jobs are still here, though.
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Link
          href="/jobs"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-lime-hover"
        >
          <Search className="size-4" aria-hidden />
          Browse jobs
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-5 text-[15px] font-semibold transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to home
        </Link>
      </div>
    </Container>
  );
}
