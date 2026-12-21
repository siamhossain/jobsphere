import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Small label above the title, e.g. "Featured". */
  eyebrow?: React.ReactNode;
  action?: { label: string; href: string };
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({ title, description, eyebrow, action, align = "left", className }: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 md:mb-12",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("flex max-w-2xl flex-col gap-3", centered && "items-center")}>
        {eyebrow && (
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-coral" aria-hidden />
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl font-bold leading-[1.1] md:text-4xl">{title}</h2>
        {description && <p className="text-base text-muted-foreground md:text-lg">{description}</p>}
      </div>

      {action && !centered && (
        <Link
          href={action.href}
          className="group inline-flex w-fit shrink-0 items-center gap-2 font-semibold text-primary transition-colors hover:text-lime-hover"
        >
          {action.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      )}
    </div>
  );
}
