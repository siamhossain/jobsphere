import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/Container";

type SectionProps = React.ComponentProps<"section"> & {
  /** "default" is the page background, "surface" a slightly lighter band, "lime" the brand colour. */
  tone?: "default" | "surface" | "lime";
  /** Vertical padding. */
  spacing?: "sm" | "md" | "lg";
  containerSize?: React.ComponentProps<typeof Container>["size"];
  containerClassName?: string;
};

const tones = {
  default: "bg-background text-foreground",
  surface: "bg-surface text-foreground border-y border-border",
  lime: "bg-primary text-primary-foreground",
};

const spacings = {
  sm: "py-10 md:py-14",
  md: "py-14 md:py-20",
  lg: "py-20 md:py-28",
};

export function Section({
  tone = "default",
  spacing = "md",
  containerSize,
  containerClassName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(tones[tone], spacings[spacing], className)} {...props}>
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
