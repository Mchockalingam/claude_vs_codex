import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl";

const sizes: Record<ContainerSize, string> = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
};

export function Container({
  children,
  className,
  size = "xl",
}: PropsWithChildren<{ className?: string; size?: ContainerSize }>) {
  return (
    <div className={cn("mx-auto w-full px-4 md:px-6", sizes[size], className)}>{children}</div>
  );
}

