"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCw, TriangleAlert } from "lucide-react";
import { Container } from "@/components/shared/Container";

/** Shown when a page fails to render, e.g. the API returned something unexpected. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[80dvh] flex-col items-center justify-center gap-6 pt-[72px] text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-coral/15 text-coral">
        <TriangleAlert className="size-7" aria-hidden />
      </span>
      <div className="flex max-w-md flex-col gap-3">
        <h1 className="text-3xl font-bold md:text-4xl">Something went wrong</h1>
        <p className="text-lg text-muted-foreground">
          This page couldn&apos;t load. It&apos;s usually temporary, so please try again.
        </p>
        {error.digest && <p className="text-xs text-muted-foreground/70">Error reference: {error.digest}</p>}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-lime-hover"
        >
          <RotateCw className="size-4" aria-hidden />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-[15px] font-semibold transition-colors hover:border-primary hover:text-primary"
        >
          Back to home
        </Link>
      </div>
    </Container>
  );
}
