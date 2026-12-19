"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin, Clock3, MessageCircle, Navigation } from "lucide-react";
import { Instagram } from "@/components/ui/icons";
import { HomeHeader } from "@/components/navigation/TopBar";
import { Photo } from "@/components/ui/Photo";
import { LinkButton } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/Section";
import { WeekStrip, startOfWeek } from "@/components/calendar/WeekStrip";
import { DayAgenda } from "@/components/calendar/DayAgenda";
import { WorkshopTile } from "@/components/workshops/WorkshopCard";
import { NextBooking } from "@/components/booking/NextBooking";
import { useI18n } from "@/lib/i18n";
import { panamaDateKey, formatDay } from "@/lib/time";
import { services } from "@/content/services";
import { homeCopy, photos, studio, mapsUrl } from "@/content/site";
import { whatsappUrl } from "@/lib/booking/whatsapp";
import { track } from "@/lib/analytics";

const FEATURED = ["pottery-workshop", "ceramic-handbuilding-6", "candle-crafting", "natural-soaps", "macrame-wallhanger", "diy-ceramic-cup", "the-art-of-glazing", "macrame-planthanger"];

export default function HomePage() {
  const { t, pick, intl, locale } = useI18n();
  const today = panamaDateKey();
  const [day, setDay] = useState(today);
  const [week, setWeek] = useState(startOfWeek(today));
  const featured = FEATURED.map((s) => services.find((x) => x.slug === s)!).filter(Boolean);

  const tiles = [
    { href: "/open-studio/", label: t("pages.openStudio"), img: photos.openStudio },
    { href: "/workshops/", label: t("nav.workshops"), img: photos.workshops },
    { href: "/kids/", label: t("cat.kids"), img: "38fce3_2374c1cd60984984b0bf469bc34ac4f9~mv2.jpg" },
    { href: "/private-workshops/", label: t("pages.private"), img: "38fce3_e1994a7ad17e475bab80b0af1dbfc9f5~mv2.jpg" },
    { href: "/courses/", label: t("pages.courses"), img: "38fce3_d438758093da4615997a56a9065ca1b6~mv2.jpg" },
    { href: "/shop/", label: t("pages.catalogue"), img: photos.catalogue },
    { href: "/art-surf/", label: t("pages.artSurf"), img: photos.artSurfHero },
    { href: "/memberships/", label: t("pages.memberships"), img: photos.membership },
  ];

  return (
    <>
      <HomeHeader />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        {/* B — featured original photograph + motto */}
        <section aria-labelledby="motto" className="relative">
          <Photo id={photos.heroHome} alt="Workshop table with natural ingredients at Terracotta Art Studio" ratio={16 / 10} priority sizes="(min-width: 768px) 768px, 100vw" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" aria-hidden />
          <h1 id="motto" className="absolute inset-x-0 bottom-5 text-center font-display text-[1.9rem] text-white drop-shadow-sm">{studio.motto}</h1>
        </section>
        <div className="grid grid-cols-2 gap-2 px-5 pt-4">
          <LinkButton href="/workshops/" className="whitespace-nowrap px-1.5 text-[0.85rem] tracking-[0.02em]">{t("common.bookWorkshop")}</LinkButton>
          <LinkButton href="/open-studio/" variant="outline" className="whitespace-nowrap px-1.5 text-[0.85rem] tracking-[0.02em]">{t("common.exploreOpenStudio")}</LinkButton>
        </div>

        {/* C + D — what can I do today? */}
        <section className="mt-9" aria-labelledby="today">
          <h2 id="today" className="mb-3 px-5 text-[1.6rem]">{day === today ? t("home.todayTitle") : t("home.dayTitle", { day: formatDay(day, intl, { weekday: "long", day: "numeric", month: "short" }) })}</h2>
          <WeekStrip value={day} onChange={(k) => { setDay(k); track("date_selected", { source: "home" }); }} weekStart={week} onWeekChange={setWeek} />
          <p className="px-5 pb-1 pt-2 text-[0.75rem] tracking-[0.06em] text-muted">{t("common.panamaTime")}</p>
          <DayAgenda dateKey={day} onPickDate={(k) => { setDay(k); setWeek(startOfWeek(k)); }} compact />
          <div className="px-5 pt-3">
            <Link href={`/calendar/?d=${day}`} className="inline-flex min-h-11 items-center gap-1 text-sm tracking-[0.08em] text-muted hover:text-clay">{t("calendar.title")} <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </section>

        {/* H — next booking (live + signed in only) */}
        <NextBooking />

        {/* E — daily workshops */}
        <section className="mt-10" aria-label={t("cat.daily")}>
          <SectionTitle title={t("cat.daily")} href="/workshops/" linkLabel={t("common.seeAll")} />
          <div className="no-scrollbar snap-x-mandatory flex gap-4 relative overflow-x-auto px-5 pb-2">
            {featured.map((s) => <WorkshopTile key={s.slug} s={s} />)}
          </div>
        </section>

        {/* Welcome — original website copy */}
        <section className="mt-12 grid gap-6 px-5 sm:grid-cols-[1fr_1.3fr] sm:items-center" aria-labelledby="welcome">
          <Photo id={photos.wheel} alt="Hands shaping clay on a pottery wheel at Terracotta Art Studio, in Playa Venao Panama." ratio={2 / 3} sizes="(min-width: 640px) 300px, 100vw" className="max-h-[420px]" />
          <div>
            <h2 id="welcome" className="text-[1.75rem]">{pick(homeCopy.welcomeTitle)}</h2>
            <p className="mt-3 leading-[1.75]">{pick(homeCopy.welcome)}</p>
            <Link href="/about/" className="mt-3 inline-flex min-h-11 items-center gap-1 tracking-[0.08em]">{locale === "es" ? "Saber más" : "Learn more"} <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </section>

        {/* F — explore activities */}
        <section className="mt-12" aria-labelledby="explore">
          <h2 id="explore" className="mb-4 px-5 text-[1.6rem]">{t("home.explore")}</h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 px-5 sm:grid-cols-4">
            {tiles.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="group block">
                  <Photo id={x.img} alt="" ratio={4 / 5} sizes="(min-width: 640px) 180px, 45vw" />
                  <p className="mt-2 font-display text-[1.08rem] leading-tight group-hover:underline">{x.label}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* G — Open Studio vs workshops */}
        <section className="mx-5 mt-12 border-y border-line py-7" aria-labelledby="os">
          <h2 id="os" className="text-[1.5rem]">{t("home.openStudioTitle")}</h2>
          <p className="mt-3 leading-[1.7]">{t("home.openStudioText")}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <Link href="/workshops/" className="border border-line px-3 py-4 hover:border-clay"><span className="eyebrow block">01</span><span className="font-display text-[1.1rem]">{t("home.guided")}</span></Link>
            <Link href="/open-studio/" className="border border-line px-3 py-4 hover:border-clay"><span className="eyebrow block">02</span><span className="font-display text-[1.1rem]">{t("home.independent")}</span></Link>
          </div>
        </section>

        {/* I — studio information */}
        <section className="mt-10 px-5" aria-labelledby="visit">
          <h2 id="visit" className="text-[1.6rem]">{t("home.studioInfo")}</h2>
          <ul className="mt-4 space-y-3 text-[0.98rem]">
            <li className="flex gap-3"><Clock3 size={19} className="mt-1 shrink-0 text-clay-soft" aria-hidden /><span>{t("common.hoursText")}</span></li>
            <li className="flex gap-3"><MapPin size={19} className="mt-1 shrink-0 text-clay-soft" aria-hidden /><span>{pick(studio.address)}</span></li>
          </ul>
          <div className="mt-5 grid grid-cols-3 gap-2">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("directions_opened")} className="flex min-h-16 flex-col items-center justify-center gap-1 border border-line text-sm hover:border-clay"><Navigation size={19} aria-hidden />{t("common.directions")}</a>
            <a href={whatsappUrl("general", locale)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_clicked", { topic: "general" })} className="flex min-h-16 flex-col items-center justify-center gap-1 border border-line text-sm hover:border-clay"><MessageCircle size={19} aria-hidden />{t("common.whatsapp")}</a>
            <a href={studio.instagram} target="_blank" rel="noopener noreferrer" className="flex min-h-16 flex-col items-center justify-center gap-1 border border-line text-sm hover:border-clay"><Instagram size={19} aria-hidden />{t("common.instagram")}</a>
          </div>
          <p className="mt-4 text-center text-sm text-muted">
            <a className="underline-offset-4 hover:underline" href={`tel:+${studio.whatsapp}`}>{studio.phoneDisplay}</a> · <a className="underline-offset-4 hover:underline" href={`mailto:${studio.email}`}>{studio.email}</a>
          </p>
        </section>
      </main>
    </>
  );
}
