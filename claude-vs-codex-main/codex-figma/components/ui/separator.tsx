export function Separator({ orientation = "horizontal" }: { orientation?: "horizontal" | "vertical" }) {
  if (orientation === "vertical") {
    return <div className="w-px self-stretch bg-[var(--color-border)]" />;
  }
  return <div className="h-px w-full bg-[var(--color-border)]" />;
}

