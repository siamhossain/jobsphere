import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div"> & {
  /** "default" 1240px, "narrow" 880px for reading pages and forms, "wide" 1400px. */
  size?: "default" | "narrow" | "wide";
};

const sizes = {
  narrow: "max-w-[880px]",
  default: "max-w-[1240px]",
  wide: "max-w-[1400px]",
};

export function Container({ size = "default", className, ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)} {...props} />;
}
