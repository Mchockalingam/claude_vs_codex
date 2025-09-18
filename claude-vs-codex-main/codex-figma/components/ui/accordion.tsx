"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

export function Accordion({
  items,
  className,
}: {
  items: AccordionItem[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className={cn("divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)]", className)}>
      {items.map((it) => {
        const open = it.id === openId;
        return (
          <div key={it.id}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : it.id)}
              className={cn(
                "w-full text-left px-5 py-4 flex items-center justify-between gap-4",
                open ? "bg-[var(--color-muted)]" : undefined,
              )}
            >
              <span className="text-base md:text-lg font-medium">{it.question}</span>
              <span className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-muted)] text-sm">
                {open ? "−" : "+"}
              </span>
            </button>
            <div className={cn("px-5 pb-5 text-[var(--color-muted-contrast)]", open ? "block" : "hidden")}>{it.answer}</div>
          </div>
        );
      })}
    </div>
  );
}

