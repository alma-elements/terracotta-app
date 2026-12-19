"use client";
import { useMemo } from "react";
import { useQuery, replaceQuery } from "@/hooks/useQuery";
import { Search, X, Heart } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { Chip } from "@/components/ui/Chip";
import { WorkshopRow } from "@/components/workshops/WorkshopCard";
import { useI18n } from "@/lib/i18n";
import { services } from "@/content/services";
import { matchesQuery } from "@/lib/service-meta";
import { useFavorites } from "@/hooks/useLocalStore";
import type { Service } from "@/types/content";

const CATS = ["all", "daily", "kids", "private", "courses", "membership", "artSurf"] as const;
type Cat = (typeof CATS)[number];
const inCat = (s: Service, c: Cat) => c === "all" || (c === "kids" ? !!s.kids : s.category === c);

export default function WorkshopsPage() {
  const { t, locale } = useI18n();
  const sp = useQuery();
  const cat = (CATS as readonly string[]).includes(sp.get("c") ?? "") ? (sp.get("c") as Cat) : "all";
  const q = sp.get("q") ?? "";
  const es = sp.get("lang") === "es";
  const favOnly = sp.get("fav") === "1";
  const { favs } = useFavorites();

  const set = (k: string, v: string | null) => {
    const n = new URLSearchParams(sp.toString());
    if (v == null || v === "" || v === "all") n.delete(k); else n.set(k, v);
    replaceQuery(n);
  };

  const list = useMemo(() => services.filter((s) => inCat(s, cat) && matchesQuery(s, q, locale) && (!es || s.teachingLanguage === "es") && (!favOnly || favs.includes(s.slug))), [cat, q, locale, es, favOnly, favs]);

  return (
    <>
      <TopBar title={t("nav.workshops")} back={false} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        <div className="px-5 pt-4">
          <label className="flex min-h-12 items-center gap-2 border border-line bg-paper px-3 focus-within:border-clay">
            <Search size={18} className="text-muted" aria-hidden />
            <span className="sr-only">{t("common.search")}</span>
            <input type="search" value={q} onChange={(e) => set("q", e.target.value)} placeholder={t("common.search")} className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-muted" enterKeyHint="search" />
            {q && <button type="button" onClick={() => set("q", null)} aria-label={t("common.clearSearch")} className="flex size-9 items-center justify-center"><X size={16} aria-hidden /></button>}
          </label>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 relative overflow-x-auto px-5 pb-1" role="group" aria-label="Categories">
          {CATS.map((c) => <Chip key={c} active={cat === c} onClick={() => set("c", c)}>{t(`cat.${c}`)}</Chip>)}
        </div>
        <div className="no-scrollbar mt-2 flex gap-2 relative overflow-x-auto px-5 pb-2">
          <Chip active={es} onClick={() => set("lang", es ? null : "es")}>{t("common.language")}: {t("common.langEs")}</Chip>
          <Chip active={favOnly} onClick={() => set("fav", favOnly ? null : "1")} label={t("profile.favorites")}><span className="flex items-center gap-1"><Heart size={14} aria-hidden />{t("profile.favorites")}</span></Chip>
        </div>
        <p className="px-5 pt-2 text-[0.78rem] text-muted" aria-live="polite">{list.length} · {t(`cat.${cat}`)}</p>
        {list.length ? (
          <ul className="mt-1 border-t border-line">{list.map((s) => <WorkshopRow key={s.slug} s={s} />)}</ul>
        ) : (
          <div className="px-5 py-12 text-center">
            <p>{t("common.noResults")}</p>
            <button type="button" className="mt-3 min-h-11 underline underline-offset-4" onClick={() => replaceQuery(new URLSearchParams())}>{t("common.clear")}</button>
          </div>
        )}
      </main>
    </>
  );
}
