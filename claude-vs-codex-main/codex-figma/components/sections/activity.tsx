import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";

export type ActivityItem = {
  id: string;
  actor: string;
  action: string;
  time: string;
  type: "join" | "task" | "comment";
};

export function Activity({ title, items }: { title: string; items: ActivityItem[] }) {
  return (
    <Card>
      <CardHeader title={title} />
      <CardContent className="space-y-4">
        {items.map((i) => (
          <div key={i.id} className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-full bg-[var(--color-brand-50)] text-[var(--color-primary)] grid place-items-center">
              {i.type === "join" && <Icon name="users" className="h-4 w-4" />}
              {i.type === "task" && <Icon name="tasks" className="h-4 w-4" />}
              {i.type === "comment" && <Icon name="more" className="h-4 w-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm">
                <span className="font-medium">{i.actor}</span> {i.action}
              </div>
              <div className="text-xs text-[var(--color-muted-contrast)]">{i.time}</div>
            </div>
            <Badge tone="neutral">{i.type}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

