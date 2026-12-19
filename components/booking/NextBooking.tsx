"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { isLive } from "@/lib/wix/config";
import { useI18n } from "@/lib/i18n";
import { formatInstant } from "@/lib/time";
import type { MemberBooking } from "@/lib/wix/bookings";

/** Shown only when the live Wix connection is on AND the member is signed in. */
export function NextBooking() {
  const { t, intl } = useI18n();
  const [next, setNext] = useState<MemberBooking | null>(null);
  useEffect(() => {
    if (!isLive()) return;
    import("@/lib/wix/bookings").then(async (m) => {
      if (!(await m.isLoggedIn())) return;
      const list = await m.myBookings();
      const up = list.filter((b) => b.status === "CONFIRMED" && new Date(b.start) > new Date()).sort((a, b) => a.start.localeCompare(b.start));
      setNext(up[0] ?? null);
    }).catch(() => setNext(null));
  }, []);
  if (!next) return null;
  return (
    <section className="mx-5 mt-8 bg-clay px-5 py-5 text-sand" aria-labelledby="nb">
      <p id="nb" className="eyebrow !text-blush">{t("home.nextBooking")}</p>
      <p className="mt-1 font-display text-[1.35rem]">{next.serviceName}</p>
      <p className="text-sm">{formatInstant(next.start, intl, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}</p>
      <Link href="/bookings/" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">{t("bookings.title")}</Link>
    </section>
  );
}
