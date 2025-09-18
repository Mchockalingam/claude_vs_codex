import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge, type BadgeTone } from "@/components/ui/badge";

export type Column<T> = { key: keyof T; header: string; width?: string };

export type MemberRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "pending" | "inactive";
};

const statusTone: Record<MemberRow["status"], BadgeTone> = {
  active: "success",
  pending: "warning",
  inactive: "danger",
};

export function MembersTable({ title, rows }: { title: string; rows: MemberRow[] }) {
  const cols: Column<MemberRow>[] = [
    { key: "name", header: "Member", width: "w-2/5" },
    { key: "email", header: "Email" },
    { key: "role", header: "Role" },
    { key: "status", header: "Status" },
  ];

  return (
    <Card>
      <CardHeader title={title} />
      <CardContent className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-[var(--color-muted-contrast)]">
              {cols.map((c) => (
                <th key={String(c.key)} className={`py-2 font-medium ${c.width ?? ""}`}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-[var(--color-border)]">
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={r.name} />
                    <div>
                      <div className="font-medium">{r.name}</div>
                      <div className="text-xs text-[var(--color-muted-contrast)]">#{r.id}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3">{r.email}</td>
                <td className="py-3">{r.role}</td>
                <td className="py-3">
                  <Badge tone={statusTone[r.status]}>{r.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

