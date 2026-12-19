import type { Locale, Service } from "@/types/content";
import { formatDuration } from "@/lib/time";

export function durationText(s: Service, locale: Locale): string | null {
  if (s.durationLabel) return s.durationLabel[locale];
  if (s.durationMinutes) return formatDuration(s.durationMinutes, locale);
  return null;
}

export function priceNumber(s: Service): number | null { return s.price.amount; }

export function matchesQuery(s: Service, q: string, locale: Locale) {
  if (!q.trim()) return true;
  const hay = `${s.name} ${s.tagline[locale]} ${s.summary[locale]} ${s.tagline.en}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
}
