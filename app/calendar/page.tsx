"use client";
import { useEffect, useRef, useState } from "react";
import { useQuery, replaceQuery } from "@/hooks/useQuery";
import { SlidersHorizontal, CalendarRange } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { WeekStrip, startOfWeek } from "@/components/calendar/WeekStrip";
import { MonthPicker } from "@/components/calendar/MonthPicker";
import { DayAgenda, defaultFilters, type Filters } from "@/components/calendar/DayAgenda";
import { Chip } from "@/components/ui/Chip";
import { useI18n } from "@/lib/i18n";
import { panamaDateKey, addDays, formatDay } from "@/lib/time";
import { useLocalStore } from "@/hooks/useLocalStore";
import { track } from "@/lib/analytics";

export default function CalendarPage() {
  const { t, intl } = useI18n();
  const sp = useQuery();
  const today = panamaDateKey();
  const q = sp.get("d");
  const day = q && /^\d{4}-\d{2}-\d{2}$/.test(q) && q >= today ? q : today;
  const [weekOverride, setWeek] = useState<{ for: string; start: string } | null>(null);
  const week = weekOverride?.for === day ? weekOverride.start : startOfWeek(day);
  const [month, setMonth] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useLocalStore<Filters>("tc.calendar.filters", defaultFilters); // preserved across detail pages
  const touch = useRef<number | null>(null);

  useEffect(() => { track("calendar_viewed"); }, []);
  const setDay = (k: string) => { if (k < today) return; replaceQuery(new URLSearchParams({ d: k })); track("date_selected", { source: "calendar" }); };
  const f = (p: Partial<Filters>) => setFilters({ ...filters, ...p });
  const active = JSON.stringify(filters) !== JSON.stringify(defaultFilters);

  return (
    <>
      <TopBar title={t("calendar.title")} back={false} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        <div className="flex items-center gap-2 px-5 pt-4">
          <Chip active={day === today} onClick={() => setDay(today)}>{t("common.today")}</Chip>
          <Chip active={day === addDays(today, 1)} onClick={() => setDay(addDays(today, 1))}>{t("common.tomorrow")}</Chip>
          <span className="flex-1" />
          <button type="button" onClick={() => setMonth((m) => !m)} aria-expanded={month} aria-label={t("calendar.month")} className={`flex size-11 items-center justify-center border ${month ? "border-clay" : "border-line"}`}><CalendarRange size={19} aria-hidden /></button>
          <button type="button" onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters} aria-label={t("calendar.filters")} className={`relative flex size-11 items-center justify-center border ${showFilters ? "border-clay" : "border-line"}`}>
            <SlidersHorizontal size={19} aria-hidden />{active && <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-rose" aria-hidden />}
          </button>
        </div>

        {showFilters && (
          <div className="mt-3 space-y-2 border-y border-line bg-paper py-3">
            <Row>{(["all", "morning", "afternoon"] as const).map((p) => <Chip key={p} active={filters.part === p} onClick={() => f({ part: p })}>{p === "all" ? t("cat.all") : t(`calendar.${p}`)}</Chip>)}</Row>
            <Row>{(["all", "daily", "kids", "membership", "private"] as const).map((c) => <Chip key={c} active={filters.cat === c} onClick={() => f({ cat: c })}>{t(`cat.${c}`)}</Chip>)}</Row>
            <Row>
              <Chip active={filters.lang === "es"} onClick={() => f({ lang: filters.lang === "es" ? "all" : "es" })}>{t("common.language")}: {t("common.langEs")}</Chip>
              <Chip active={filters.availableOnly} onClick={() => f({ availableOnly: !filters.availableOnly })}>{t("calendar.available")}</Chip>
              {active && <button type="button" className="min-h-10 px-2 text-sm underline" onClick={() => setFilters(defaultFilters)}>{t("common.clear")}</button>}
            </Row>
          </div>
        )}

        <div className="mt-4">{month ? <MonthPicker value={day} onChange={(k) => { setDay(k); setMonth(false); }} /> : <WeekStrip value={day} onChange={setDay} weekStart={week} onWeekChange={(s) => setWeek({ for: day, start: s })} />}</div>

        <h1 className="mt-5 px-5 text-[1.5rem] capitalize" aria-live="polite">{formatDay(day, intl, { weekday: "long", day: "numeric", month: "long" })}</h1>
        <p className="px-5 pb-2 text-[0.75rem] tracking-[0.06em] text-muted">{t("common.panamaTime")}</p>
        <div
          onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => { const x0 = touch.current; const x1 = e.changedTouches[0]?.clientX; touch.current = null; if (x0 == null || x1 == null || Math.abs(x1 - x0) < 60) return; setDay(addDays(day, x1 < x0 ? 1 : -1)); }}
        >
          <DayAgenda dateKey={day} filters={filters} onPickDate={setDay} />
        </div>
      </main>
    </>
  );
}

function Row({ children }: { children: React.ReactNode }) { return <div className="no-scrollbar flex gap-2 relative overflow-x-auto px-5">{children}</div>; }
