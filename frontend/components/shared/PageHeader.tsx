import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/Container";

type PageHeaderProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Shown under the description, e.g. a result count or a search bar. */
  children?: React.ReactNode;
  className?: string;
};

/** Top band of an inner page. Includes room for the fixed navbar (72px). */
export function PageHeader({ title, description, children, className }: PageHeaderProps) {
  return (
    <div className={cn("relative overflow-hidden border-b border-border bg-surface pt-[72px]", className)}>
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] size-[480px] rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <Container className="relative flex flex-col gap-4 py-12 md:py-16">
        <h1 className="text-4xl font-bold leading-[1.05] md:text-5xl">{title}</h1>
        {description && <p className="max-w-2xl text-lg text-muted-foreground">{description}</p>}
        {children}
      </Container>
    </div>
  );
}
