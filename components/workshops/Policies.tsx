"use client";
import type { Service } from "@/types/content";
import { useI18n } from "@/lib/i18n";
export function PolicyList({ s }: { s: Service }) {
  const { t, pick } = useI18n();
  const p = s.policies;
  const rows: string[] = [];
  if (p?.onlineCutoffHours) rows.push(t("workshop.bookingCutoff", { h: p.onlineCutoffHours }));
  if (p?.rescheduleHours) rows.push(t("workshop.reschedule", { h: p.rescheduleHours }));
  if (p?.lateCancelFeePercent) rows.push(t("workshop.lateFee", { p: p.lateCancelFeePercent }));
  if (s.bookingNote) rows.push(pick(s.bookingNote));
  if (!rows.length) return null;
  return <ul className="list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed marker:text-rose">{rows.map((r) => <li key={r}>{r}</li>)}</ul>;
}
