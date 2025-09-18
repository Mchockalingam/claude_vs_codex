"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function Header({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  const [q, setQ] = useState("");
  return (
    <header className="flex items-center gap-3 h-16 px-4 border-b border-[var(--color-border)] bg-[var(--color-card)]">
      <button className="lg:hidden -ml-1 p-2 rounded-md hover:bg-[var(--color-muted)]" onClick={onOpenSidebar} aria-label="Open navigation">
        <Icon name="menu" className="h-5 w-5" />
      </button>
      <div className="hidden lg:flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 text-sm text-[var(--color-muted-contrast)]">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-[var(--color-card-foreground)] font-medium">Overview</span>
        </div>
      </div>
      <div className="flex-1 max-w-xl">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search members, tasks, insights..."
          leftIcon={<Icon name="search" className="h-4 w-4" />}
        />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" aria-label="Notifications" className="h-10 w-10 p-0">
          <Icon name="bell" className="h-5 w-5" />
        </Button>
        <div className="h-6 w-px bg-[var(--color-border)] mx-1" />
        <Avatar name="Alex Morgan" size="md" />
        <Button variant="ghost" className="h-8 px-2">
          <span className="text-sm">Alex</span>
          <Icon name="chevron-down" className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
