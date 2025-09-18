"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { cn } from "@/lib/utils";

export function Shell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-dvh w-full grid grid-rows-[auto,1fr] lg:grid-cols-[16rem,1fr] lg:grid-rows-[1fr] bg-[var(--color-bg)]">
      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-opacity",
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setDrawerOpen(false)}
        aria-hidden
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-[var(--color-card)] border-r border-[var(--color-border)] transform transition-transform duration-300 lg:hidden",
          drawerOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <Sidebar onNavigate={() => setDrawerOpen(false)} />
      </div>

      {/* Desktop sidebar */}
      <Sidebar />

      <div className="flex flex-col min-w-0">
        <Header onOpenSidebar={() => setDrawerOpen(true)} />
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-[var(--color-bg)]">{children}</main>
      </div>
    </div>
  );
}

