/**
 * All workshop times are Panama local time (America/Panama, UTC−5, no DST).
 * Visitors are often tourists with phones on another time zone, so every
 * date/time in the UI is formatted explicitly in the studio's zone.
 */
export const STUDIO_TZ = "America/Panama";

/** YYYY-MM-DD for an instant, as seen in Panama. */
export function panamaDateKey(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: STUDIO_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** Midday-anchored Date for a YYYY-MM-DD key (safe for weekday math). */
export function fromKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d, 17)); // 12:00 in Panama
}

export function addDays(key: string, n: number): string {
  const d = fromKey(key);
  d.setUTCDate(d.getUTCDate() + n);
  return panamaDateKey(d);
}

export function weekdayOf(key: string): number {
  return fromKey(key).getUTCDay();
}

export function formatDay(key: string, locale: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }) {
  return new Intl.DateTimeFormat(locale, { ...opts, timeZone: STUDIO_TZ }).format(fromKey(key));
}

/** "11:00" → localized "11:00 a. m." / "11:00 AM" */
export function formatClock(hhmm: string, locale: string): string {
  const [h, m] = hhmm.split(":").map(Number) as [number, number];
  const d = new Date(Date.UTC(2000, 0, 1, h + 5, m)); // +5 → Panama
  return new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: STUDIO_TZ }).format(d);
}

export function formatInstant(iso: string, locale: string, opts: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" }) {
  return new Intl.DateTimeFormat(locale, { ...opts, timeZone: STUDIO_TZ }).format(new Date(iso));
}

/** Panama wall-clock → UTC instant (Panama is always UTC−5). */
export function panamaToUtc(key: string, hhmm: string): Date {
  const [y, m, d] = key.split("-").map(Number) as [number, number, number];
  const [h, mi] = hhmm.split(":").map(Number) as [number, number];
  return new Date(Date.UTC(y, m - 1, d, h + 5, mi));
}

export function formatDuration(minutes: number, locale: string): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const es = locale.startsWith("es");
  if (h && m) return es ? `${h} h ${m} min` : `${h} hr ${m} min`;
  if (h) return es ? `${h} h` : `${h} hr`;
  return `${m} min`;
}
