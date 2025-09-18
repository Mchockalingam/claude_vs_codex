import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "brand";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-[var(--color-muted)] text-[var(--color-card-foreground)]",
  success: "bg-[color-mix(in_oklab,var(--color-positive),white_80%)] text-[var(--color-positive)]",
  warning: "bg-[color-mix(in_oklab,var(--color-warning),white_80%)] text-[var(--color-warning)]",
  danger: "bg-[color-mix(in_oklab,var(--color-danger),white_80%)] text-[var(--color-danger)]",
  brand: "bg-[color-mix(in_oklab,var(--color-primary),white_80%)] text-[var(--color-primary)]",
};

export function Badge({ children, className, tone = "neutral" }: PropsWithChildren<{ className?: string; tone?: BadgeTone }>) {
  return (
    <span className={cn("inline-flex items-center h-6 px-2 rounded-full text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}

