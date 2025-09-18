"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/ui/icon";

export type NavItem = { label: string; href: string; icon: IconName };

const NAV: NavItem[] = [
  { label: "Overview", href: "/", icon: "home" },
  { label: "Members", href: "/members", icon: "users" },
  { label: "Analytics", href: "/analytics", icon: "chart" },
  { label: "Tasks", href: "/tasks", icon: "tasks" },
  { label: "Settings", href: "/settings", icon: "settings" },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-[var(--color-border)] bg-[var(--color-card)]">
      <div className="flex items-center gap-3 h-16 px-5 border-b border-[var(--color-border)]">
        <Icon name="logo" className="h-6 w-6" />
        <span className="text-base font-semibold">Alliatus</span>
      </div>
      <nav className="p-3 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              onClick={onNavigate}
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 h-10 rounded-[var(--radius-md)] text-sm",
                active
                  ? "bg-[var(--color-brand-50)] text-[var(--color-primary)]"
                  : "hover:bg-[var(--color-muted)]",
              )}
            >
              <Icon name={item.icon} className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto p-4 text-xs text-[var(--color-muted-contrast)]">
        <div className="rounded-[var(--radius-lg)] bg-[var(--color-muted)] p-3">
          <div className="font-medium text-[var(--color-card-foreground)] mb-1">Upgrade</div>
          <p>Unlock advanced analytics and automations.</p>
        </div>
      </div>
    </aside>
  );
}

