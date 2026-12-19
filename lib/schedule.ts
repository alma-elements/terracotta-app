import type { Service } from "@/types/content";
import { services } from "@/content/services";
import { studio } from "@/content/site";
import { addDays, weekdayOf } from "@/lib/time";

/**
 * Public-mode agenda: ONLY what the website itself publishes
 * (opening hours + recurring times stated on service pages).
 * Never invents sessions or availability.
 */
export type AgendaItem =
  | { kind: "openStudio"; start: string; end: string }
  | { kind: "published"; start: string; services: Service[]; available: boolean }
  | { kind: "liveLink" };

export const isStudioOpen = (key: string) => !studio.hours.closedWeekdays.includes(weekdayOf(key));

export function publicAgenda(key: string): AgendaItem[] {
  if (!isStudioOpen(key)) return [];
  const wd = weekdayOf(key);
  const items: AgendaItem[] = [];
  const byTime = new Map<string, Service[]>();
  for (const s of services) for (const p of s.publishedSchedule ?? []) if (p.weekday === wd) byTime.set(p.time, [...(byTime.get(p.time) ?? []), s]);
  for (const [time, list] of [...byTime.entries()].sort()) {
    items.push({ kind: "published", start: time, services: list, available: list.some((s) => s.booking === "wix") });
  }
  items.push({ kind: "openStudio", start: studio.hours.open, end: studio.hours.close });
  items.push({ kind: "liveLink" });
  return items.sort((a, b) => order(a) - order(b));
}

function order(i: AgendaItem) {
  if (i.kind === "published") return Number(i.start.replace(":", ""));
  if (i.kind === "openStudio") return 850;
  return 9999;
}

export function nextOpenDay(key: string): string {
  let k = addDays(key, 1);
  for (let i = 0; i < 7 && !isStudioOpen(k); i++) k = addDays(k, 1);
  return k;
}

export const isMorning = (hhmm: string) => Number(hhmm.slice(0, 2)) < 12;
