"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, MessageCircle, CalendarPlus, Navigation } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { LinkButton } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";
import { isLive } from "@/lib/wix/config";
import { accountUrl } from "@/lib/booking/links";
import { whatsappUrl } from "@/lib/booking/whatsapp";
import { formatInstant } from "@/lib/time";
import { downloadIcs, googleCalendarUrl } from "@/lib/booking/calendar-export";
import { studio, mapsUrl } from "@/content/site";
import { useNow } from "@/hooks/useNow";
import type { MemberBooking } from "@/lib/wix/bookings";

type Tab = "upcoming" | "pending" | "past" | "cancelled";

export default function BookingsPage() {
  const { t, locale, intl, pick } = useI18n();
  const live = isLive();
  const [state, setState] = useState<{ status: "idle" | "loading" | "signedOut" | "ok" | "error"; list: MemberBooking[] }>({ status: live ? "loading" : "idle", list: [] });
  const [tab, setTab] = useState<Tab>("upcoming");

  useEffect(() => {
    if (!live) return;
    import("@/lib/wix/bookings").then(async (m) => {
      if (!(await m.isLoggedIn())) return setState({ status: "signedOut", list: [] });
      setState({ status: "ok", list: await m.myBookings() });
    }).catch(() => setState({ status: "error", list: [] }));
  }, [live]);

  const now = useNow();
  const groups: Record<Tab, MemberBooking[]> = {
    upcoming: state.list.filter((b) => b.status === "CONFIRMED" && new Date(b.start).getTime() > now),
    pending: state.list.filter((b) => ["PENDING", "WAITING_LIST"].includes(b.status)),
    past: state.list.filter((b) => b.status === "CONFIRMED" && new Date(b.start).getTime() <= now),
    cancelled: state.list.filter((b) => ["CANCELED", "DECLINED"].includes(b.status)),
  };

  async function signIn() { const m = await import("@/lib/wix/bookings"); location.assign(await m.startLogin("/bookings/")); }

  return (
    <>
      <TopBar title={t("bookings.title")} back={false} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        {state.status === "ok" ? (
          <>
            <div className="no-scrollbar flex gap-1 relative overflow-x-auto border-b border-line px-3" role="tablist">
              {(["upcoming", "pending", "past", "cancelled"] as Tab[]).map((k) => (
                <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`min-h-12 px-3 text-sm tracking-[0.06em] ${tab === k ? "border-b-2 border-clay" : "text-muted"}`}>{t(`bookings.${k}`)} ({groups[k].length})</button>
              ))}
            </div>
            {groups[tab].length ? (
              <ul>{groups[tab].map((b) => (
                <li key={b.id} className="border-b border-line px-5 py-5">
                  <p className="font-display text-[1.25rem]">{b.serviceName}</p>
                  <p className="text-[0.95rem]">{formatInstant(b.start, intl, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}</p>
                  <p className="mt-1 text-[0.82rem] text-muted">{t("booking.participants")}: {b.participants} · {t("bookings.status")}: {b.status} · {t("bookings.payment")}: {b.paymentStatus} · {t("bookings.reference")}: {b.id.slice(0, 8).toUpperCase()}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm">
                    {tab === "upcoming" && <button type="button" className="flex min-h-10 items-center gap-1 border border-line px-3" onClick={() => downloadIcs({ title: `${b.serviceName} · Terracotta`, start: new Date(b.start), end: new Date(b.end), location: pick(studio.address), description: studio.name })}><CalendarPlus size={15} aria-hidden />{t("bookings.addCal")} (Apple)</button>}
                    {tab === "upcoming" && <a className="flex min-h-10 items-center gap-1 border border-line px-3" target="_blank" rel="noopener noreferrer" href={googleCalendarUrl({ title: `${b.serviceName} · Terracotta`, start: new Date(b.start), end: new Date(b.end), location: pick(studio.address), description: studio.name })}><CalendarPlus size={15} aria-hidden />Google</a>}
                    <a className="flex min-h-10 items-center gap-1 border border-line px-3" target="_blank" rel="noopener noreferrer" href={mapsUrl}><Navigation size={15} aria-hidden />{t("common.directions")}</a>
                    <a className="flex min-h-10 items-center gap-1 border border-line px-3" target="_blank" rel="noopener noreferrer" href={whatsappUrl("existingBooking", locale, { name: b.serviceName, date: formatInstant(b.start, intl, { day: "numeric", month: "short" }) })}><MessageCircle size={15} aria-hidden />{t("common.whatsapp")}</a>
                    {(b.canCancel || b.canReschedule) && <a className="flex min-h-10 items-center gap-1 border border-line px-3" target="_blank" rel="noopener noreferrer" href={accountUrl()}>{t("bookings.openAccount")}<ExternalLink size={13} aria-hidden /></a>}
                  </div>
                </li>
              ))}</ul>
            ) : <p className="px-5 py-10 text-center text-muted">{t("bookings.empty")}</p>}
          </>
        ) : state.status === "loading" ? (
          <div className="space-y-3 p-5" aria-busy="true">{[0, 1].map((k) => <div key={k} className="skeleton h-24" />)}</div>
        ) : (
          <section className="px-5 py-8">
            <h1 className="text-[1.7rem] leading-tight">{t("bookings.signedOutTitle")}</h1>
            <p className="mt-3 leading-relaxed">{t("bookings.signedOutText")}</p>
            <div className="mt-6 flex flex-col gap-3">
              {state.status === "signedOut" ? <button type="button" onClick={signIn} className="min-h-12 bg-clay text-sand">{t("bookings.signIn")}</button> : null}
              <LinkButton href={accountUrl()} external variant={state.status === "signedOut" ? "outline" : "primary"}>{t("bookings.openAccount")} <ExternalLink size={16} aria-hidden /></LinkButton>
              <LinkButton href={whatsappUrl("existingBooking", locale)} external variant="outline"><MessageCircle size={17} aria-hidden />{t("bookings.help")}</LinkButton>
            </div>
            {!live && <p className="mt-6 border-l-2 border-blush pl-3 text-[0.85rem] text-muted">{t("bookings.notConnected")}</p>}
            <p className="mt-8 text-center"><Link href="/workshops/" className="min-h-11 underline underline-offset-4">{t("common.bookWorkshop")}</Link></p>
          </section>
        )}
      </main>
    </>
  );
}
