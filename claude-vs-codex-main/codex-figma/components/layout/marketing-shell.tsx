import type { PropsWithChildren } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export function MarketingShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-dvh grid grid-rows-[auto,1fr,auto] bg-[var(--color-bg)]">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

