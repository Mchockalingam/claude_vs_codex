import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, children }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("bg-[var(--color-card)] text-[var(--color-card-foreground)] rounded-[var(--radius-lg)] card-shadow border border-[var(--color-border)]", className)}>
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: string | ReactNode;
  subtitle?: string | ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 p-5 border-b border-[var(--color-border)]">
      <div>
        <h3 className="text-sm font-medium text-[color-mix(in_oklab,var(--color-card-foreground),black_10%)]">{subtitle}</h3>
        <div className="text-lg font-semibold leading-6">{title}</div>
      </div>
      {action}
    </div>
  );
}

export function CardContent({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn("p-5", className)}>{children}</div>;
}

