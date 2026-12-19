"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ExternalLink, Sun, Users } from "lucide-react";
import { publicAgenda, isStudioOpen, nextOpenDay, isMorning } from "@/lib/schedule";
import { formatClock, formatDay, formatInstant, panamaToUtc } from "@/lib/time";
import { useI18n } from "@/lib/i18n";
import { isLive } from "@/lib/wix/config";
import { services } from "@/content/services";
import { studio } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import type { Service, ServiceCategory } from "@/types/content";
import { useNow } from "@/hooks/useNow";
import type { LiveSlot } from "@/lib/wix/bookings";

export interface Filters { part: "all" | "morning" | "afternoon"; cat: "all" | ServiceCategory | "kids"; lang: "all" | "es"; availableOnly: boolean }
export const defaultFilters: Filters = { part: "all", cat: "all", lang: "all", availableOnly: false };

const passes = (s: Service, f: Filters) =>
  (f.cat === "all" || (f.cat === "kids" ? !!s.kids : s.category === f.cat)) && (f.lang === "all" || s.teachingLanguage === f.lang);

export function DayAgenda({ dateKey, filters = defaultFilters, onPickDate, compact }: { dateKey: string; filters?: Filters; onPickDate?: (k: string) => void; compact?: boolean }) {
  const { t, intl, pick } = useI18n();
  const live = isLive();

  if (!isStudioOpen(dateKey)) {
    const next = nextOpenDay(dateKey);
    return (
      <div className="mx-5 border border-line px-5 py-6 text-center">
        <p>{t("calendar.nothing")}</p>
        {onPickDate && <button type="button" onClick={() => onPickDate(next)} className="mt-3 min-h-11 underline underline-offset-4">{t("calendar.nextOpen", { day: formatDay(next, intl, { weekday: "long", day: "numeric", month: "long" }) })}</button>}
      </div>
    );
  }

  const items = publicAgenda(dateKey).filter((i) => {
    if (i.kind === "published") {
      if (filters.part === "afternoon" && isMorning(i.start)) return false;
      if (filters.part === "morning" && !isMorning(i.start)) return false;
      if (filters.availableOnly && !i.available) return false;
      return i.services.some((s) => passes(s, filters));
    }
    if (i.kind === "openStudio") return filters.cat === "all" && filters.lang === "all";
    return !live;
  });

  return (
    <ol className="space-y-0">
      {items.map((i, idx) => {
        if (i.kind === "openStudio") return (
          <li key={idx} className="flex gap-4 border-b border-line px-5 py-4">
            <div className="w-16 shrink-0 pt-1 text-[0.85rem] text-muted">{formatClock(i.start, intl)}</div>
            <Link href="/open-studio/" className="flex-1">
              <p className="font-display text-[1.15rem]">{t("calendar.openStudioAllDay")}</p>
              <p className="text-[0.85rem] text-muted">{t("calendar.openStudioHours", { from: formatClock(i.start, intl), to: formatClock(i.end, intl) })}</p>
            </Link>
            <Sun size={18} className="mt-1 text-clay-soft" aria-hidden />
          </li>
        );
        if (i.kind === "published") return (
          <li key={idx} className="flex gap-4 border-b border-line px-5 py-4">
            <div className="w-16 shrink-0 pt-1 text-[0.85rem] text-muted">{formatClock(i.start, intl)}</div>
            <div className="flex-1 space-y-3">
              {i.services.filter((s) => passes(s, filters)).map((s) => (
                <Link key={s.slug} href={`/workshops/${s.slug}/?d=${dateKey}`} className="flex items-center gap-3">
                  <Photo id={s.images[0]} alt="" ratio={1} sizes="56px" className="w-14 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display text-[1.1rem] leading-snug">{s.name}</p>
                    <p className="text-[0.82rem] text-muted">
                      {s.booking === "unavailable" ? t("calendar.notAvailable") : `$${s.price.amount} · ${s.durationMinutes ? `${s.durationMinutes} min` : ""}`}
                      {s.publishedSchedule?.[0]?.note ? ` · ${pick(s.publishedSchedule[0].note)}` : ""}
                    </p>
                  </div>
                </Link>
              ))}
              <p className="text-[0.72rem] tracking-[0.08em] text-muted">{t("calendar.published")}</p>
            </div>
          </li>
        );
        return (
          <li key={idx} className="px-5 py-5">
            <p className="font-display text-[1.15rem]">{t("calendar.dailyWorkshops")}</p>
            <p className="mt-1 text-[0.9rem] text-muted">{t("calendar.dailyWorkshopsText")}</p>
            <a href={`${studio.siteUrl}/calendar`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-12 items-center gap-2 border border-clay px-5 text-[0.95rem] tracking-[0.05em] hover:bg-clay hover:text-sand">
              {t("calendar.seeLive")} <ExternalLink size={16} aria-hidden />
            </a>
          </li>
        );
      })}
      {live && <LiveSlots key={dateKey} dateKey={dateKey} filters={filters} compact={compact} />}
    </ol>
  );
}

/** Live Wix availability for the selected day (LIVE mode only). */
function LiveSlots({ dateKey, filters, compact }: { dateKey: string; filters: Filters; compact?: boolean }) {
  const { t, intl } = useI18n();
  const [state, setState] = useState<{ status: "loading" | "ok" | "error"; slots: (LiveSlot & { s: Service })[] }>({ status: "loading", slots: [] });
  const now = useNow();
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { resolveServiceId, listSlots } = await import("@/lib/wix/bookings");
        const candidates = services.filter((s) => s.booking === "wix");
        const out: (LiveSlot & { s: Service })[] = [];
        for (let i = 0; i < candidates.length; i += 6) {
          const batch = candidates.slice(i, i + 6);
          const res = await Promise.all(batch.map(async (s) => {
            const id = await resolveServiceId(s.wixSlug ?? s.slug);
            return id ? (await listSlots(id, dateKey, dateKey)).map((x) => ({ ...x, s })) : [];
          }));
          out.push(...res.flat());
        }
        if (!cancelled) setState({ status: "ok", slots: out.sort((a, b) => a.start.localeCompare(b.start)) });
      } catch { if (!cancelled) setState({ status: "error", slots: [] }); }
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  if (state.status === "loading") return <li className="space-y-3 px-5 py-4" aria-busy="true">{[0, 1, 2].map((k) => <div key={k} className="skeleton h-16" />)}</li>;
  if (state.status === "error") return <li className="px-5 py-4 text-sm">{t("booking.liveError")}</li>;
  const shown = state.slots.filter(({ s, start, bookable }) => {
    const hhmm = start.slice(11, 16);
    if (filters.part === "morning" && !isMorning(hhmm)) return false;
    if (filters.part === "afternoon" && isMorning(hhmm)) return false;
    if (filters.availableOnly && !bookable) return false;
    return passes(s, filters);
  });
  if (!shown.length) return <li className="px-5 py-4 text-sm text-muted">{t("booking.noSlots")}</li>;
  return (
    <>
      {shown.slice(0, compact ? 4 : undefined).map((x) => {
        const hhmm = x.start.slice(11, 16);
        const startUtc = panamaToUtc(dateKey, hhmm);
        const closed = startUtc.getTime() - now < 3 * 3600_000;
        const state = closed ? t("calendar.closed") : !x.bookable || x.remainingCapacity === 0 ? t("calendar.full") : x.remainingCapacity != null && x.remainingCapacity <= 3 ? t("calendar.spotsLeft", { n: x.remainingCapacity }) : null;
        return (
          <li key={`${x.serviceId}-${x.start}`} className="flex gap-4 border-b border-line px-5 py-4">
            <div className="w-16 shrink-0 pt-1 text-[0.85rem]">{formatInstant(startUtc.toISOString(), intl)}</div>
            <Link href={`/book/${x.s.slug}/?d=${dateKey}&t=${encodeURIComponent(x.start)}`} className="flex flex-1 items-center gap-3">
              <Photo id={x.s.images[0]} alt="" ratio={1} sizes="56px" className="w-14 shrink-0" />
              <div><p className="font-display text-[1.1rem]">{x.s.name}</p>
                <p className="flex items-center gap-1 text-[0.82rem] text-muted"><Users size={13} aria-hidden />{state ?? `$${x.s.price.amount}`}</p></div>
            </Link>
          </li>
        );
      })}
    </>
  );
}
