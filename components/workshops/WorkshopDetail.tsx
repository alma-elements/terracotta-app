"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useQuery } from "@/hooks/useQuery";
import { ChevronLeft, Clock, Languages, Users, MapPin, MessageCircle, Navigation, Hourglass, ExternalLink, CalendarDays, Check } from "lucide-react";
import { getService } from "@/content/services";
import { studio, mapsUrl } from "@/content/site";
import { useI18n } from "@/lib/i18n";
import { durationText } from "@/lib/service-meta";
import { formatClock, formatDay, panamaDateKey, addDays, weekdayOf } from "@/lib/time";
import { whatsappUrl } from "@/lib/booking/whatsapp";
import { servicePageUrl, shareUrl } from "@/lib/booking/links";
import { isLive } from "@/lib/wix/config";
import { track } from "@/lib/analytics";
import { Gallery } from "./Gallery";
import { FavoriteButton } from "./FavoriteButton";
import { ShareButton } from "./ShareButton";
import { PolicyList } from "./Policies";
import { PriceText } from "@/components/ui/Price";
import { Disclosure } from "@/components/ui/Disclosure";
import type { Service } from "@/types/content";

function nextPublished(s: Service): string | null {
  const p = s.publishedSchedule?.[0];
  if (!p) return null;
  let k = panamaDateKey();
  for (let i = 0; i < 8; i++, k = addDays(k, 1)) if (weekdayOf(k) === p.weekday) return k;
  return null;
}

export function WorkshopDetail({ slug }: { slug: string }) {
  const s = getService(slug)!;
  const { t, pick, locale, intl } = useI18n();
  const router = useRouter();
  const q = useQuery();
  const date = q.get("d");
  const [liveDesc, setLiveDesc] = useState<string | null>(null);

  useEffect(() => { track("workshop_viewed", { slug }); }, [slug]);
  useEffect(() => {
    if (!isLive()) return;
    import("@/lib/wix/bookings").then((m) => m.liveDescription(s.wixSlug ?? s.slug)).then(setLiveDesc).catch(() => {});
  }, [s]);

  const dur = durationText(s, locale);
  const next = nextPublished(s);
  const shownDate = date ?? next;
  const clay = !!s.policies?.pickup;

  return (
    <>
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav-cta">
        <div className="relative">
          <Gallery images={s.images} name={s.name} />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-3" style={{ paddingTop: "calc(var(--safe-top) + 8px)" }}>
            <button type="button" onClick={() => (history.length > 1 ? router.back() : router.push("/workshops/"))} aria-label={t("common.back")} className="flex size-11 items-center justify-center rounded-full bg-sand/90 text-clay"><ChevronLeft size={24} aria-hidden /></button>
            <div className="relative flex gap-2"><ShareButton url={shareUrl(s)} title={s.name} /><FavoriteButton slug={s.slug} /></div>
          </div>
        </div>

        <div className="px-5 pt-5">
          <p className="eyebrow">{t(`cat.${s.category}`)}{s.kids ? ` · ${t("common.kids")}` : ""}</p>
          <h1 className="mt-1 text-[2rem]">{s.name}</h1>
          <p className="mt-2 text-[1.05rem] leading-relaxed text-muted">{pick(s.tagline)}</p>

          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-line py-4 text-[0.95rem]">
            <Fact label={t("common.price")}><PriceText s={s} /></Fact>
            {dur && <Fact label={t("common.duration")} icon={<Clock size={15} aria-hidden />}>{dur}</Fact>}
            {s.teachingLanguage && <Fact label={t("common.language")} icon={<Languages size={15} aria-hidden />}>{t(s.teachingLanguage === "es" ? "common.langEs" : "common.langEn")}</Fact>}
            {s.ages && <Fact label={t("common.ages")} icon={<Users size={15} aria-hidden />}>{pick(s.ages)}</Fact>}
            {s.sessions && <Fact label={t("cat.courses")}>{t("common.sessions", { n: s.sessions })}</Fact>}
            <Fact label={t("common.location")} icon={<MapPin size={15} aria-hidden />}>Playa Venao</Fact>
          </dl>

          {clay && (
            <div className="mt-5 flex gap-3 bg-sand-deep px-4 py-4 text-[0.95rem]" role="note">
              <Hourglass size={20} className="mt-0.5 shrink-0 text-clay-soft" aria-hidden />
              <div><p className="font-normal">{t("common.pickup")}</p><p className="leading-relaxed">{pick(s.policies!.pickup!)}</p><p className="mt-1 text-[0.85rem] text-muted">{t("workshop.pickupTourists")}</p></div>
            </div>
          )}

          {s.publishedSchedule && (
            <p className="mt-5 flex items-center gap-2 text-[0.95rem]"><CalendarDays size={17} className="text-clay-soft" aria-hidden />
              {formatDay(next!, intl, { weekday: "long" })} · {formatClock(s.publishedSchedule[0]!.time, intl)} <span className="text-muted">({t("common.panamaTime").split("(")[0]!.trim()})</span>
            </p>
          )}

          <p className="mt-6 text-[1.02rem] leading-[1.75]">{pick(s.summary)}</p>
          {liveDesc && <Disclosure title={t("workshop.fullDescription")}><p className="whitespace-pre-line leading-[1.75]">{liveDesc}</p></Disclosure>}
        </div>

        <div className="mt-6 border-t border-line">
          {s.includes && <Disclosure title={t("common.includes")} defaultOpen><ul className="space-y-2">{s.includes.map((x) => <li key={x.en} className="flex gap-2"><Check size={17} className="mt-1 shrink-0 text-rose" aria-hidden />{pick(x)}</li>)}</ul></Disclosure>}
          {s.skills && <Disclosure title={t("common.learn")}><ul className="space-y-2">{s.skills.map((x) => <li key={x.en} className="flex gap-2"><Check size={17} className="mt-1 shrink-0 text-rose" aria-hidden />{pick(x)}</li>)}</ul></Disclosure>}
          <Disclosure title={t("common.policies")}><PolicyList s={s} />{s.category === "membership" && <p className="mt-3 text-sm text-muted">{t("booking.membership")}</p>}</Disclosure>
          <Disclosure title={t("pages.faq")}>
            <dl className="space-y-4 text-[0.95rem]">{["1", "2", "3"].map((n) => <div key={n}><dt className="font-normal">{t(`faq.q${n}`)}</dt><dd className="mt-1 text-muted">{t(`faq.a${n}`)}</dd></div>)}</dl>
          </Disclosure>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 px-5">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("directions_opened")} className="flex min-h-12 items-center justify-center gap-2 border border-line hover:border-clay"><Navigation size={17} aria-hidden />{t("common.directions")}</a>
          <a href={whatsappUrl("activity", locale, { name: s.name })} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_clicked", { topic: "activity" })} className="flex min-h-12 items-center justify-center gap-2 border border-line hover:border-clay"><MessageCircle size={17} aria-hidden />{t("common.whatsapp")}</a>
        </div>
        <p className="mt-6 px-5 text-center text-[0.8rem] text-muted">
          <a href={servicePageUrl(s)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:underline">{t("common.originalPage")} <ExternalLink size={13} aria-hidden /></a>
        </p>
      </main>

      <BookBar s={s} date={shownDate} />
    </>
  );
}

function Fact({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return <div><dt className="eyebrow">{label}</dt><dd className="mt-0.5 flex items-center gap-1.5">{icon}{children}</dd></div>;
}

function BookBar({ s, date }: { s: Service; date: string | null }) {
  const { t, locale, intl } = useI18n();
  let cta: React.ReactNode;
  const cls = "flex min-h-12 flex-1 items-center justify-center gap-2 bg-clay px-5 text-sand tracking-[0.06em] hover:bg-ink";
  if (s.booking === "wix") cta = <Link href={`/book/${s.slug}/${date ? `?d=${date}` : ""}`} onClick={() => track("booking_started", { slug: s.slug })} className={cls}>{t("common.bookNow")}</Link>;
  else if (s.booking === "whatsapp") cta = <a href={whatsappUrl("course", locale, { name: s.name })} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_clicked", { topic: "course" })} className={cls}><MessageCircle size={18} aria-hidden />{t("workshop.arrange")}</a>;
  else if (s.booking === "external") cta = <a href={s.externalUrl} target="_blank" rel="noopener noreferrer" className={cls}>{t("workshop.external")}<ExternalLink size={16} aria-hidden /></a>;
  else cta = <a href={whatsappUrl("unavailable", locale, { name: s.name })} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-1 items-center justify-center gap-2 border border-clay px-4 text-clay">{t("workshop.unavailable")} · {t("common.whatsapp")}</a>;
  return (
    <div className="fixed inset-x-0 z-30 border-t border-line bg-sand/97 backdrop-blur-md" style={{ bottom: "calc(var(--nav-h) + var(--safe-bottom))" }}>
      <div className="mx-auto flex max-w-3xl items-center gap-4 px-5 py-3">
        <div className="min-w-0">
          <p className="font-display text-[1.25rem] leading-none"><PriceText s={s} /></p>
          <p className="mt-1 truncate text-[0.78rem] text-muted">{date ? formatDay(date, intl) : s.booking === "wix" ? t("booking.anyDate") : s.category === "artSurf" ? "Shokogi" : studio.name}</p>
        </div>
        {cta}
      </div>
    </div>
  );
}
