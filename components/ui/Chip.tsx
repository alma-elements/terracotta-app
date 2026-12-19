"use client";
import type { ReactNode } from "react";
export function Chip({ active, onClick, children, label }: { active?: boolean; onClick?: () => void; children: ReactNode; label?: string }) {
  return (
    <button
      type="button" onClick={onClick} aria-pressed={active} aria-label={label}
      className={`min-h-10 shrink-0 whitespace-nowrap rounded-[var(--radius-pill)] border px-4 text-sm tracking-[0.05em] transition-colors ${active ? "border-clay bg-clay text-sand" : "border-line text-clay hover:border-clay"}`}
    >{children}</button>
  );
}
