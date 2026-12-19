"use client";
import { useEffect, useState } from "react";
import { useQuery } from "@/hooks/useQuery";
import Link from "next/link";
import { CircleCheck, Clock4 } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { useI18n } from "@/lib/i18n";
import { isLive } from "@/lib/wix/config";
import { getService } from "@/content/services";
import { accountUrl } from "@/lib/booking/links";
import { track } from "@/lib/analytics";

/**
 * Landing page after the Wix-hosted checkout. A redirect is NOT proof of a
 * booking: we only show "confirmed" when Wix returns a matching booking for
 * the signed-in member. Otherwise we say so honestly.
 */
export default function ReturnPage() {
  const { t } = useI18n();
  const sp = useQuery();
  const s = getService(sp.get("s") ?? "");
  const [verified, setVerified] = useState<"checking" | "yes" | "unknown">(() => {
    if (typeof window === "undefined" || !isLive()) return "unknown";
    const p = JSON.parse(sessionStorage.getItem("tc.pending") || "null") as { start?: string } | null;
    return p?.start ? "checking" : "unknown";
  });
  useEffect(() => {
    const pending = JSON.parse(sessionStorage.getItem("tc.pending") || "null") as { slug: string; start?: string } | null;
    if (!isLive() || !pending?.start) return;
    import("@/lib/wix/bookings").then(async (m) => {
      if (!(await m.isLoggedIn())) return setVerified("unknown");
      const list = await m.myBookings();
      const match = list.find((b) => b.start?.slice(0, 16) === new Date(`${pending.start}-05:00`).toISOString().slice(0, 16) && ["CONFIRMED", "PENDING"].includes(b.status));
      if (match) { setVerified("yes"); track("booking_confirmed", { slug: pending.slug }); sessionStorage.removeItem("tc.pending"); }
      else setVerified("unknown");
    }).catch(() => setVerified("unknown"));
  }, []);
  return (
    <>
      <TopBar title={t("booking.returnTitle")} fallback="/" />
      <main id="main" className="mx-auto max-w-3xl px-5 py-10 pb-nav text-center">
        {verified === "checking" ? <div className="skeleton mx-auto h-24 w-full" aria-busy="true" /> : verified === "yes" ? (
          <><CircleCheck size={44} className="mx-auto text-clay" aria-hidden /><h1 className="mt-3 text-[1.7rem]">{t("booking.returnVerified")}</h1>{s && <p className="mt-2">{s.name}</p>}</>
        ) : (
          <><Clock4 size={44} className="mx-auto text-clay-soft" aria-hidden /><h1 className="mt-3 text-[1.6rem]">{t("booking.returnPending")}</h1><p className="mt-3 leading-relaxed">{t("booking.returnPendingText")}</p></>
        )}
        <div className="mt-8 flex flex-col gap-3">
          <Link href="/bookings/" className="flex min-h-12 items-center justify-center bg-clay text-sand">{t("bookings.title")}</Link>
          <a href={accountUrl()} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center border border-clay">{t("bookings.openAccount")}</a>
        </div>
      </main>
    </>
  );
}
