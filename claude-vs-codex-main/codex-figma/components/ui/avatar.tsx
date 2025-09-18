import { cn } from "@/lib/utils";

export type AvatarSize = "sm" | "md" | "lg" | "xl";
export type AvatarProps = { name: string; src?: string; size?: AvatarSize; className?: string };

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}

const sizeClass: Record<AvatarSize, string> = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-7 w-7 text-[11px]",
  lg: "h-9 w-9 text-xs",
  xl: "h-12 w-12 text-sm",
};

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-[var(--color-muted)] text-[var(--color-card-foreground)] border border-[var(--color-border)] overflow-hidden",
        sizeClass[size],
        className,
      )}
      aria-label={name}
      title={name}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span className="font-semibold select-none">{initials(name)}</span>
      )}
    </div>
  );
}
