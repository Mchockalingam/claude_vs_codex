import { Card, CardContent } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type Stat = {
  label: string;
  value: string;
  delta?: { value: string; direction: "up" | "down" };
  icon?: IconName;
};

export function StatsGrid({ items }: { items: Stat[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map((s) => (
        <Card key={s.label}>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm text-[var(--color-muted-contrast)]">{s.label}</div>
                <div className="text-2xl font-semibold">{s.value}</div>
                {s.delta ? (
                  <div
                    className={cn(
                      "inline-flex items-center gap-1 text-xs font-medium",
                      s.delta.direction === "up" ? "text-[var(--color-positive)]" : "text-[var(--color-danger)]",
                    )}
                  >
                    <Icon
                      name={s.delta.direction === "up" ? "arrow-up" : "arrow-down"}
                      className="h-4 w-4"
                    />
                    <span>{s.delta.value}</span>
                    <span className="text-[var(--color-muted-contrast)]">vs last week</span>
                  </div>
                ) : null}
              </div>
              {s.icon ? (
                <div className="h-10 w-10 rounded-lg bg-[var(--color-brand-50)] text-[var(--color-primary)] grid place-items-center">
                  <Icon name={s.icon} className="h-5 w-5" />
                </div>
              ) : null}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

