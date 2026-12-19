"use client";
import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import { BottomNav } from "./BottomNav";
import { useOnline } from "@/hooks/useOnline";
import { useI18n } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { withBase } from "@/lib/base";

export function AppChrome() {
  const online = useOnline();
  const { t } = useI18n();
  const [update, setUpdate] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    track("app_opened");
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    navigator.serviceWorker.register(withBase("/sw.js"), { scope: withBase("/") }).then((reg) => {
      reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        sw?.addEventListener("statechange", () => { if (sw.state === "installed" && navigator.serviceWorker.controller) setUpdate(sw); });
      });
    }).catch(() => { /* SW optional */ });
    // Reload only when an UPDATE takes over (not on the very first install).
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    window.addEventListener("appinstalled", () => track("app_installed"));
  }, []);

  return (
    <>
      {!online && (
        <div role="status" className="fixed inset-x-0 top-0 z-50 flex items-center gap-2 bg-clay px-4 py-2 text-sm text-sand" style={{ paddingTop: "calc(var(--safe-top) + 8px)" }}>
          <WifiOff size={16} aria-hidden /> {t("common.offline")}
        </div>
      )}
      {update && (
        <div role="status" className="fixed inset-x-3 z-50 flex items-center justify-between gap-3 bg-ink px-4 py-3 text-sm text-sand" style={{ bottom: "calc(var(--nav-h) + var(--safe-bottom) + 10px)" }}>
          <span>New version available · Nueva versión</span>
          <button className="min-h-10 border border-sand/60 px-3" onClick={() => update.postMessage("SKIP_WAITING")}>Update</button>
        </div>
      )}
      <BottomNav />
    </>
  );
}
