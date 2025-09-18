"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string };

const NAV: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-card)]/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="#" className="flex items-center gap-2 text-base font-semibold">
          <Icon name="logo" className="h-6 w-6" />
          Alliatus
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="text-[var(--color-muted-contrast)] hover:text-[var(--color-card-foreground)]">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" className="h-10">Sign in</Button>
          <Button className="h-10">Get started</Button>
        </div>
        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-[var(--color-muted)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </Container>
      <div className={cn("md:hidden border-t border-[var(--color-border)]", open ? "block" : "hidden")}> 
        <Container className="py-3">
          <nav className="grid gap-2 text-sm">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="rounded-md px-2 py-2 hover:bg-[var(--color-muted)]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex gap-2">
            <Button variant="ghost" className="flex-1">Sign in</Button>
            <Button className="flex-1">Get started</Button>
          </div>
        </Container>
      </div>
    </header>
  );
}

