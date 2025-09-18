import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SectionTone = "default" | "muted" | "contrast";

const toneClass: Record<SectionTone, string> = {
  default: "bg-transparent",
  muted: "bg-[var(--color-muted)]",
  contrast: "bg-[color-mix(in_oklab,var(--color-primary),white_92%)]",
};

export function Section({
  id,
  tone = "default",
  className,
  children,
  header,
}: PropsWithChildren<{ id?: string; tone?: SectionTone; className?: string; header?: ReactNode }>) {
  return (
    <section id={id} className={cn("py-14 md:py-20", toneClass[tone], className)}>
      {header}
      {children}
    </section>
  );
}

