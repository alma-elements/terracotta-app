"use client";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@/hooks/useQuery";
import { Minus, Plus, ShieldCheck, Hourglass, Clock, Languages, CalendarDays, Loader2, MessageCircle } from "lucide-react";
import { getService } from "@/content/services";
import { useI18n } from "@/lib/i18n";
import { TopBar } from "@/components/navigation/TopBar";
import { Photo } from "@/components/ui/Photo";
import { PriceText } from "@/components/ui/Price";
import { PolicyList } from "@/components/workshops/Policies";
import { bookingCalendarUrl } from "@/lib/booking/links";
import { whatsappUrl } from "@/lib/booking/whatsapp";
import { durationText } from "@/lib/service-meta";
import { formatDay, panamaDateKey, addDays, formatInstant, panamaToUtc } from "@/lib/time";
import { isLive } from "@/lib/wix/config";
import { bookingIntentSchema } from "@/lib/validation/booking";
import { useOnline } from "@/hooks/useOnline";
import { track } from "@/lib/analytics";
import { useNow } from "@/hooks/useNow";
import type { LiveSlot } from "@/lib/wix/bookings";

export function BookingFlow({ slug }: { slug: string }) {
  const s = getService(slug)!;
  const { t, pick, locale, intl } = useI18n();
  const q = useQuery();
  const parsed = bookingIntentSchema.safeParse({ slug, participants: q.get("p") ?? 1, date: q.get("d") ?? undefined });
  const intent = parsed.success ? parsed.data : { slug, participants: 1, date: undefined };
  const today = panamaDateKey();
  const date = intent.date && intent.date >= today ? intent.date : undefined;

  const [picked, setParticipants] = useState<number | null>(null);
  const participants = picked ?? intent.participants;
  const [busy, setBusy] = useState(false);
  const lock = useRef(false); // hard guard against double taps / duplicate submissions
  const online = useOnline();
  const live = isLive();
  const [slot, setSlot] = useState<LiveSlot | null>(null);

  useEffect(() => { const reset = () => { lock.current = false; setBusy(false); }; window.addEventListener("pageshow", reset); return () => window.removeEventListener("pageshow", reset); }, []);

  const unit = s.price.amount;
  const total = unit != null && !s.price.from ? unit * participants : null;
  const dur = durationText(s, locale);

  async function proceed() {
    if (lock.current || !online) return;
    lock.current = true; setBusy(true);
    track("checkout_opened", { slug, mode: live ? "live" : "public" });
    try {
      if (live && slot) {
        const { startCheckout } = await import("@/lib/wix/bookings");
        sessionStorage.setItem("tc.pending", JSON.stringify({ slug, start: slot.start, at: Date.now() }));
        location.assign(await startCheckout(slot, `/booking/return/?s=${slug}`));
      } else {
        sessionStorage.setItem("tc.pending", JSON.stringify({ slug, at: Date.now() }));
        location.assign(bookingCalendarUrl(s));
      }
    } catch {
      lock.current = false; setBusy(false);
      alert(t("booking.liveError"));
    }
  }

  return (
    <>
      <TopBar title={t("booking.title")} fallback={`/workshops/${slug}/`} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav-cta">
        {/* Session */}
        <section className="flex gap-4 border-b border-line px-5 py-5" aria-label={t("booking.step1")}>
          <Photo id={s.images[0]} alt="" ratio={1} sizes="96px" className="w-24 shrink-0" />
          <div>
            <h1 className="text-[1.45rem] leading-tight">{s.name}</h1>
            <p className="mt-1 flex flex-wrap gap-x-3 text-[0.88rem] text-muted">
              {dur && <span className="flex items-center gap-1"><Clock size={14} aria-hidden />{dur}</span>}
              {s.teachingLanguage && <span className="flex items-center gap-1"><Languages size={14} aria-hidden />{t(s.teachingLanguage === "es" ? "common.langEs" : "common.langEn")}</span>}
            </p>
            <p className="mt-1"><PriceText s={s} /> <span className="text-sm text-muted">{t("common.perPerson")}</span></p>
          </div>
        </section>

        {live ? (
          <LiveSlotPicker serviceSlug={s.wixSlug ?? s.slug} from={date ?? today} selected={slot} onSelect={setSlot} />
        ) : (
          <section className="border-b border-line px-5 py-5">
            <p className="eyebrow">{t("booking.date")}</p>
            <p className="mt-1 flex items-center gap-2 text-[1.05rem]"><CalendarDays size={18} className="text-clay-soft" aria-hidden />
              {date ? formatDay(date, intl, { weekday: "long", day: "numeric", month: "long" }) : t("booking.anyDate")}
            </p>
            <p className="mt-1 text-[0.82rem] text-muted">{t("home.liveTimes")}</p>
          </section>
        )}

        <section className="flex items-center justify-between border-b border-line px-5 py-5">
          <label id="pp" className="text-[1.05rem]">{t("booking.participants")}</label>
          <div className="flex items-center gap-1" role="group" aria-labelledby="pp">
            <button type="button" aria-label="−" disabled={participants <= 1} onClick={() => setParticipants(Math.max(1, participants - 1))} className="flex size-11 items-center justify-center border border-line disabled:opacity-30"><Minus size={18} aria-hidden /></button>
            <output aria-live="polite" className="w-10 text-center font-display text-xl">{participants}</output>
            <button type="button" aria-label="+" disabled={participants >= 10} onClick={() => setParticipants(Math.min(10, participants + 1))} className="flex size-11 items-center justify-center border border-line disabled:opacity-30"><Plus size={18} aria-hidden /></button>
          </div>
        </section>

        {/* Review */}
        <section className="space-y-5 px-5 py-6" aria-label={t("booking.step2")}>
          {total != null && (
            <div className="flex items-baseline justify-between"><span>{t("booking.total")}</span><span className="font-display text-[1.6rem]">${total} <span className="text-sm">USD</span></span></div>
          )}
          {s.policies?.pickup && (
            <p className="flex gap-3 bg-sand-deep px-4 py-3 text-[0.92rem]"><Hourglass size={18} className="mt-0.5 shrink-0 text-clay-soft" aria-hidden />{t("booking.pickupNotice", { text: pick(s.policies.pickup) })}</p>
          )}
          <div><p className="mb-2 font-display text-[1.15rem]">{t("common.policies")}</p><PolicyList s={s} /></div>
          {s.category === "membership" && <p className="text-[0.92rem]">{t("booking.membership")}</p>}
          <p className="flex gap-3 text-[0.9rem] text-muted"><ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden />{t("booking.wixExplain")}</p>
          <a href={whatsappUrl("lastMinute", locale, { name: s.name, date: date ? formatDay(date, intl) : undefined })} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-[0.92rem] underline underline-offset-4">
            <MessageCircle size={16} aria-hidden />{t("workshop.bookingCutoff", { h: 3 }).split(". ")[1] ?? t("common.whatsapp")}
          </a>
        </section>
      </main>

      <div className="fixed inset-x-0 z-30 border-t border-line bg-sand/97 backdrop-blur-md" style={{ bottom: "calc(var(--nav-h) + var(--safe-bottom))" }}>
        <div className="mx-auto max-w-3xl px-5 py-3">
          <button type="button" onClick={proceed} disabled={busy || !online || (live && !slot)} aria-busy={busy}
            className="flex min-h-12 w-full items-center justify-center gap-2 bg-clay px-5 tracking-[0.06em] text-sand hover:bg-ink disabled:opacity-50">
            {busy ? <><Loader2 size={18} className="animate-spin" aria-hidden />{t("booking.redirecting")}</> : !online ? t("common.offline").split(".")[0] : t("booking.continueWix")}
          </button>
          <p className="mt-1.5 text-center text-[0.72rem] text-muted">{t("common.openInWix")} · terracottavenao.com</p>
        </div>
      </div>
    </>
  );
}

/** LIVE mode: real Wix time slots for the next 14 days. */
function LiveSlotPicker({ serviceSlug, from, selected, onSelect }: { serviceSlug: string; from: string; selected: LiveSlot | null; onSelect: (s: LiveSlot) => void }) {
  const { t, intl } = useI18n();
  const [st, setSt] = useState<{ status: "loading" | "ok" | "error"; slots: LiveSlot[] }>({ status: "loading", slots: [] });
  const now = useNow();
  useEffect(() => {
    let off = false;
    import("@/lib/wix/bookings").then(async (m) => {
      const id = await m.resolveServiceId(serviceSlug);
      if (!id) throw new Error("service not found");
      const slots = await m.listSlots(id, from, addDays(from, 13));
      if (!off) setSt({ status: "ok", slots });
    }).catch(() => !off && setSt({ status: "error", slots: [] }));
    return () => { off = true; };
  }, [serviceSlug, from]);
  if (st.status === "loading") return <div className="space-y-2 px-5 py-5" aria-busy="true">{[0, 1, 2].map((k) => <div key={k} className="skeleton h-12" />)}</div>;
  if (st.status === "error") return <p className="px-5 py-5 text-sm">{t("booking.liveError")}</p>;
  const usable = st.slots.filter((x) => x.bookable && panamaToUtc(x.start.slice(0, 10), x.start.slice(11, 16)).getTime() - now > 3 * 3600_000);
  if (!usable.length) return <p className="px-5 py-5">{t("booking.noSlots")}</p>;
  return (
    <fieldset className="border-b border-line px-5 py-5">
      <legend className="eyebrow mb-3">{t("booking.chooseSlot")}</legend>
      <div className="flex flex-wrap gap-2">
        {usable.slice(0, 24).map((x) => {
          const iso = panamaToUtc(x.start.slice(0, 10), x.start.slice(11, 16)).toISOString();
          const on = selected?.start === x.start;
          return (
            <button key={x.start} type="button" aria-pressed={on} onClick={() => onSelect(x)} className={`min-h-12 border px-3 text-left text-sm ${on ? "border-clay bg-clay text-sand" : "border-line"}`}>
              {formatInstant(iso, intl, { weekday: "short", day: "numeric", month: "short" })} · {formatInstant(iso, intl)}
              {x.remainingCapacity != null && x.remainingCapacity <= 3 && <span className="block text-[0.72rem]">{t("calendar.spotsLeft", { n: x.remainingCapacity })}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
