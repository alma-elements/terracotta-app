"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRight, ExternalLink, LogIn, LogOut } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { InstallCard } from "@/components/profile/InstallCard";
import { WorkshopRow } from "@/components/workshops/WorkshopCard";
import { useI18n, LOCALES } from "@/lib/i18n";
import { useFavorites } from "@/hooks/useLocalStore";
import { services } from "@/content/services";
import { isLive } from "@/lib/wix/config";
import { accountUrl } from "@/lib/booking/links";
import { MORE_LINKS } from "@/lib/nav-links";



export default function ProfilePage() {
  const { t, locale, setLocale } = useI18n();
  const { favs } = useFavorites();
  const live = isLive();
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => { if (live) import("@/lib/wix/bookings").then((m) => m.isLoggedIn()).then(setSignedIn).catch(() => {}); }, [live]);
  const saved = services.filter((s) => favs.includes(s.slug));

  return (
    <>
      <TopBar title={t("profile.title")} back={false} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        <section className="px-5 py-6">
          <h1 className="text-[1.7rem]">{t("profile.account")}</h1>
          <p className="mt-2 text-[0.95rem] leading-relaxed">{signedIn ? "✓" : t("profile.signedOut")}</p>
          <div className="mt-4 flex flex-col gap-2">
            {live && !signedIn && <button type="button" onClick={async () => { const m = await import("@/lib/wix/bookings"); location.assign(await m.startLogin()); }} className="flex min-h-12 items-center justify-center gap-2 bg-clay text-sand"><LogIn size={18} aria-hidden />{t("bookings.signIn")}</button>}
            {live && signedIn && <button type="button" onClick={async () => { (await import("@/lib/wix/client")).clearTokens(); location.reload(); }} className="flex min-h-12 items-center justify-center gap-2 border border-clay"><LogOut size={18} aria-hidden />Logout</button>}
            <a href={accountUrl()} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 border border-clay">{t("bookings.openAccount")} <ExternalLink size={15} aria-hidden /></a>
          </div>
        </section>

        <section className="border-t border-line px-5 py-5">
          <h2 className="text-[1.3rem]">{t("profile.language")}</h2>
          <div className="mt-3 grid grid-cols-2 gap-2" role="radiogroup" aria-label={t("profile.language")}>
            {LOCALES.map((l) => (
              <button key={l} role="radio" aria-checked={locale === l} onClick={() => setLocale(l)} lang={l} className={`min-h-12 border ${locale === l ? "border-clay bg-clay text-sand" : "border-line"}`}>{l === "en" ? "English" : "Español"}</button>
            ))}
          </div>
        </section>

        <section className="border-t border-line pt-5">
          <h2 className="px-5 text-[1.3rem]">{t("profile.favorites")}</h2>
          {saved.length ? <ul className="mt-2 border-t border-line">{saved.map((s) => <WorkshopRow key={s.slug} s={s} />)}</ul> : <p className="px-5 py-4 text-[0.92rem] text-muted">{t("profile.noFavorites")}</p>}
        </section>

        <div className="mt-6"><InstallCard /></div>

        <section className="mt-6 border-t border-line">
          <h2 className="px-5 pt-5 text-[1.3rem]">{t("profile.more")}</h2>
          <ul className="mt-2">{MORE_LINKS.map(([href, key]) => (
            <li key={href}><Link href={href} className="flex min-h-13 items-center justify-between border-b border-line px-5 py-3.5 hover:bg-sand-deep">{t(key)}<ChevronRight size={18} className="text-muted" aria-hidden /></Link></li>
          ))}</ul>
        </section>
      </main>
    </>
  );
}
