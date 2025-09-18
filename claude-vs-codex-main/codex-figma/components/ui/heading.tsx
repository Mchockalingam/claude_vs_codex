import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

export type HeadingAs = "h1" | "h2" | "h3" | "h4";
export type HeadingSize = "display" | "xl" | "lg" | "md";

const sizeMap: Record<HeadingSize, string> = {
  display: "text-4xl md:text-6xl leading-[1.05] tracking-tight",
  xl: "text-3xl md:text-4xl leading-tight",
  lg: "text-2xl md:text-3xl leading-snug",
  md: "text-xl md:text-2xl leading-snug",
};

export function Heading({
  as: As = "h2",
  size = "lg",
  className,
  children,
}: PropsWithChildren<{ as?: HeadingAs; size?: HeadingSize; className?: string }>) {
  return <As className={cn("font-semibold text-[var(--color-card-foreground)]", sizeMap[size], className)}>{children}</As>;
}

export function Subheading({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <p className={cn("text-base md:text-lg text-[var(--color-muted-contrast)]", className)}>{children}</p>;
}

