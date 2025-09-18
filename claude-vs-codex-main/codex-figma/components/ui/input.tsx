import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  leftIcon?: React.ReactNode;
} & InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, leftIcon, ...props }: Props) {
  return (
    <div className={cn("relative", className)}>
      {leftIcon ? (
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--color-muted-contrast)]">
          {leftIcon}
        </span>
      ) : null}
      <input
        className={cn(
          "w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-muted)] border border-[var(--color-border)] text-sm text-[var(--color-card-foreground)] placeholder:[color:var(--color-muted-contrast)]",
          leftIcon ? "pl-10 pr-3" : "px-3",
          "focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-200)] focus:border-[var(--color-brand-300)]",
        )}
        {...props}
      />
    </div>
  );
}

