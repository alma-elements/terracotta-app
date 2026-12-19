"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, fromKey, panamaDateKey, weekdayOf } from "@/lib/time";
import { useI18n } from "@/lib/i18n";
import { isStudioOpen } from "@/lib/schedule";

/** Horizontal week selector. Days are Panama dates regardless of phone time zone. */
export function WeekStrip({ value, onChange, weekStart, onWeekChange }: { value: string; onChange: (k: string) => void; weekStart: string; onWeekChange: (k: string) => void }) {
  const { intl, t } = useI18n();
  const today = panamaDateKey();
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const canPrev = weekStart > today;
  return (
    <div className="flex items-stretch gap-1 px-2" role="group" aria-label={t("calendar.chooseDate")}>
      <button type="button" onClick={() => onWeekChange(addDays(weekStart, -7))} disabled={!canPrev} aria-label={t("calendar.prevWeek")}
        className="flex w-9 shrink-0 items-center justify-center text-clay disabled:opacity-25"><ChevronLeft size={20} aria-hidden /></button>
      <ul className="grid flex-1 grid-cols-7 gap-1">
        {days.map((k) => {
          const d = fromKey(k);
          const sel = k === value;
          const past = k < today;
          const closed = !isStudioOpen(k);
          return (
            <li key={k}>
              <button type="button" disabled={past} onClick={() => onChange(k)} aria-pressed={sel}
                title={new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", timeZone: "America/Panama" }).format(d)}
                className={`flex h-16 w-full flex-col items-center justify-center gap-0.5 transition-colors ${sel ? "bg-clay text-sand" : past ? "text-line" : "text-clay hover:bg-sand-deep"}`}>
                <span className="text-[0.68rem] uppercase tracking-[0.1em]">{new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "America/Panama" }).format(d).replace(".", "")}</span>
                <span className="font-display text-[1.25rem] leading-none">{d.getUTCDate()}</span>
                <span className={`h-1 w-1 rounded-full ${k === today ? (sel ? "bg-sand" : "bg-rose") : "bg-transparent"}`} aria-hidden />
                {closed && !past && <span className="sr-only">closed</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => onWeekChange(addDays(weekStart, 7))} aria-label={t("calendar.nextWeek")}
        className="flex w-9 shrink-0 items-center justify-center text-clay"><ChevronRight size={20} aria-hidden /></button>
    </div>
  );
}

export const startOfWeek = (k: string) => addDays(k, -((weekdayOf(k) + 6) % 7)); // Monday-first
