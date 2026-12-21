"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type MobileFiltersProps = {
  activeCount: number;
  children: React.ReactNode;
};

/** The filter panel in a bottom sheet, for screens without the sidebar. Closes when a filter is picked. */
export function MobileFilters({ activeCount, children }: MobileFiltersProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden">
        <SlidersHorizontal className="size-4" aria-hidden />
        Filters
        {activeCount > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
            {activeCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent side="bottom" className="max-h-[85dvh] gap-0 rounded-t-3xl border-border bg-background p-0">
        <SheetHeader className="border-b border-border p-5">
          <SheetTitle className="font-heading text-lg">Filter jobs</SheetTitle>
          <SheetDescription>Pick a category, location or featured roles.</SheetDescription>
        </SheetHeader>
        <div
          className="overflow-y-auto p-3 pb-8"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
