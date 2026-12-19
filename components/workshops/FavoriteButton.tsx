"use client";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useLocalStore";
import { useI18n } from "@/lib/i18n";
export function FavoriteButton({ slug, small }: { slug: string; small?: boolean }) {
  const { has, toggle } = useFavorites();
  const { t } = useI18n();
  const on = has(slug);
  return (
    <button type="button" onClick={(e) => { e.preventDefault(); toggle(slug); }} aria-pressed={on} aria-label={on ? t("common.favorited") : t("common.favorite")}
      className={`flex size-11 items-center justify-center ${small ? "" : "rounded-full bg-sand/90"} text-clay`}>
      <Heart size={small ? 19 : 21} strokeWidth={1.4} fill={on ? "currentColor" : "none"} aria-hidden />
    </button>
  );
}
