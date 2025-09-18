"use client";

import type { SVGProps } from "react";

export type IconName =
  | "logo"
  | "home"
  | "users"
  | "chart"
  | "tasks"
  | "settings"
  | "bell"
  | "search"
  | "chevron-down"
  | "menu"
  | "more"
  | "arrow-up"
  | "arrow-down"
  | "dot";

const base = "fill-none stroke-current";

const Icons: Record<IconName, (props: SVGProps<SVGSVGElement>) => JSX.Element> = {
  logo: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden focusable={false} {...p}>
      <path className="fill-[var(--color-primary)]" d="M12 2l8 4.5v10.9L12 22l-8-4.6V6.5L12 2z" />
      <path className="fill-[var(--color-brand-300)]" d="M12 6l4 2.2v7.6L12 18l-4-2.2V8.2L12 6z" />
    </svg>
  ),
  home: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10.5V21h14V10.5" />
    </svg>
  ),
  users: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M16 14c2.8 0 5 2.2 5 5v1H3v-1c0-2.8 2.2-5 5-5" />
      <circle cx="8" cy="8" r="4" />
      <circle cx="16" cy="8" r="3" />
    </svg>
  ),
  chart: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M4 20V4M4 20h16" />
      <path d="M7 16l3-3 3 2 4-6" />
    </svg>
  ),
  tasks: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M4 6h12M4 12h12M4 18h12" />
      <path d="M18 6l2 2 4-4" />
    </svg>
  ),
  settings: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      <path d="M19.4 15a7.9 7.9 0 0 0 .1-6l2-1.2-2-3.4-2.3.8a8 8 0 0 0-4.5-2.6L12 0l-1.7 2.6a8 8 0 0 0-4.5 2.6L3.5 4.4l-2 3.4L3.6 9a7.9 7.9 0 0 0 0 6l-2.1 1.3 2 3.4 2.3-.9a8 8 0 0 0 4.5 2.7l1.7 2.5 1.7-2.6a8 8 0 0 0 4.5-2.6l2.3.8 2-3.4-2-1.2z" />
    </svg>
  ),
  bell: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M18 8a6 6 0 10-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  search: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  ),
  "chevron-down": (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  menu: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  ),
  more: (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <circle cx="6" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="18" cy="12" r="2" />
    </svg>
  ),
  "arrow-up": (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </svg>
  ),
  "arrow-down": (p) => (
    <svg viewBox="0 0 24 24" className={base} strokeWidth={1.8} {...p}>
      <path d="M12 5v14" />
      <path d="M19 12l-7 7-7-7" />
    </svg>
  ),
  dot: (p) => (
    <svg viewBox="0 0 8 8" {...p}>
      <circle cx="4" cy="4" r="4" className="fill-current" />
    </svg>
  ),
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Cmp = Icons[name];
  return <Cmp className={className} />;
}

