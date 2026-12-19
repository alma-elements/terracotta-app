"use client";
import type { Service } from "@/types/content";
import { useI18n } from "@/lib/i18n";
export function PriceText({ s, className = "" }: { s: Service; className?: string }) {
  const { t, pick } = useI18n();
  if (s.price.amount == null) return <span className={className}>{s.price.note ? pick(s.price.note) : t("common.priceOnRequest")}</span>;
  return <span className={className}>{s.price.from ? `${t("common.from")} ` : ""}${s.price.amount}<span className="sr-only"> USD</span></span>;
}
