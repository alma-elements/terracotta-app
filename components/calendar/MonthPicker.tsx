"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, panamaDateKey, weekdayOf, fromKey } from "@/lib/time";
import { useI18n } from "@/lib/i18n";
import { isStudioOpen } from "@/lib/schedule";

export function MonthPicker({ value, onChange }: { value: string; onChange: (k: string) => void }) {
  const { intl } = useI18n();
  const today = panamaDateKey();
  const [month, setMonth] = useState(value.slice(0, 7));
  const first = `${month}-01`;
  const lead = (weekdayOf(first) + 6) % 7;
  const start = addDays(first, -lead);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const shift = (n: number) => { const [y, m] = month.split("-").map(Number) as [number, number]; const d = new Date(Date.UTC(y, m - 1 + n, 1)); setMonth(d.toISOString().slice(0, 7)); };
  const label = new Intl.DateTimeFormat(intl, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${first}T12:00:00Z`));
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(intl, { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + i, 12))));
  return (
    <div className="px-4">
      <div className="flex items-center justify-between">
        <button type="button" className="flex size-11 items-center justify-center disabled:opacity-25" disabled={month <= today.slice(0, 7)} onClick={() => shift(-1)} aria-label="Previous month"><ChevronLeft size={20} aria-hidden /></button>
        <p className="font-display text-lg capitalize" aria-live="polite">{label}</p>
        <button type="button" className="flex size-11 items-center justify-center" onClick={() => shift(1)} aria-label="Next month"><ChevronRight size={20} aria-hidden /></button>
      </div>
      <div className="grid grid-cols-7 text-center text-[0.7rem] uppercase tracking-[0.1em] text-muted" aria-hidden>{weekdays.map((w, i) => <span key={i} className="py-1">{w}</span>)}</div>
      <div className="grid grid-cols-7 gap-1" role="grid">
        {cells.map((k) => {
          const inMonth = k.startsWith(month);
          const past = k < today;
          const sel = k === value;
          return (
            <button key={k} type="button" role="gridcell" disabled={past} onClick={() => onChange(k)} aria-selected={sel}
              aria-label={new Intl.DateTimeFormat(intl, { dateStyle: "full", timeZone: "America/Panama" }).format(fromKey(k))}
              className={`flex aspect-square items-center justify-center text-sm ${!inMonth ? "invisible" : ""} ${sel ? "bg-clay text-sand" : past ? "text-line" : isStudioOpen(k) ? "text-clay hover:bg-sand-deep" : "text-muted line-through decoration-line"}`}>
              {Number(k.slice(8))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
