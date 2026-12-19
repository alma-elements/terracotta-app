"use client";
import { useEffect, useState } from "react";
import { useClientValue } from "@/hooks/useLocalStore";
import { Smartphone } from "lucide-react";
import { useI18n } from "@/lib/i18n";

type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/** Optional install guidance — never forced, never a popup. */
export function InstallCard() {
  const { t } = useI18n();
  const [evt, setEvt] = useState<BIP | null>(null);
  const standalone = useClientValue(() => window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true, false);
  const ios = useClientValue(() => /iphone|ipad|ipod/i.test(navigator.userAgent), false);
  useEffect(() => {
    const h = (e: Event) => { e.preventDefault(); setEvt(e as BIP); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);
  if (standalone) return null;
  return (
    <section className="mx-5 border border-line px-5 py-5">
      <p className="flex items-center gap-2 font-display text-[1.2rem]"><Smartphone size={20} aria-hidden />{t("profile.install")}</p>
      {evt ? (
        <button type="button" className="mt-3 min-h-12 w-full bg-clay text-sand" onClick={async () => { await evt.prompt(); setEvt(null); }}>{t("profile.installNow")}</button>
      ) : (
        <p className="mt-2 text-[0.92rem] leading-relaxed">{ios ? t("profile.installIos") : t("profile.installAndroid")}</p>
      )}
    </section>
  );
}
