"use client";
import Link from "next/link";
import { Clock, Languages } from "lucide-react";
import type { Service } from "@/types/content";
import { Photo } from "@/components/ui/Photo";
import { PriceText } from "@/components/ui/Price";
import { FavoriteButton } from "./FavoriteButton";
import { useI18n } from "@/lib/i18n";
import { durationText } from "@/lib/service-meta";

/** List row — photo-led, compact, easy to compare (no heavy card chrome). */
export function WorkshopRow({ s, extra }: { s: Service; extra?: React.ReactNode }) {
  const { locale, t, pick } = useI18n();
  const dur = durationText(s, locale);
  return (
    <li className="relative flex gap-4 border-b border-line px-5 py-4">
      <Link href={`/workshops/${s.slug}/`} className="absolute inset-0 z-0" aria-label={s.name} />
      <Photo id={s.images[0]} alt="" ratio={1} sizes="112px" className="w-28 shrink-0" />
      <div className="relative z-10 flex min-w-0 flex-1 flex-col pointer-events-none">
        <h3 className="font-display text-[1.18rem] leading-snug">{s.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-[0.88rem] leading-snug text-muted">{pick(s.tagline)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 text-[0.82rem] text-clay">
          <PriceText s={s} className="font-normal" />
          {dur && <span className="flex items-center gap-1"><Clock size={13} aria-hidden />{dur}</span>}
          {s.teachingLanguage && <span className="flex items-center gap-1"><Languages size={13} aria-hidden />{t(s.teachingLanguage === "es" ? "common.langEs" : "common.langEn")}</span>}
        </div>
        {extra}
      </div>
      <div className="relative z-10 -mr-2 -mt-2"><FavoriteButton slug={s.slug} small /></div>
    </li>
  );
}

/** Tall photo tile for horizontal carousels on Home. */
export function WorkshopTile({ s }: { s: Service }) {
  const { locale } = useI18n();
  const dur = durationText(s, locale);
  return (
    <Link href={`/workshops/${s.slug}/`} className="snap-start w-[62vw] max-w-[260px] shrink-0">
      <Photo id={s.images[0]} alt="" ratio={4 / 5} sizes="260px" />
      <h3 className="mt-2 font-display text-[1.1rem] leading-snug">{s.name}</h3>
      <p className="text-[0.85rem] text-muted"><PriceText s={s} />{dur ? ` · ${dur}` : ""}</p>
    </Link>
  );
}
