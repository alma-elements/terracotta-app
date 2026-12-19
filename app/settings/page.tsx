"use client";
import { TopBar } from "@/components/navigation/TopBar";
import { useI18n, LOCALES } from "@/lib/i18n";
import { setConsent } from "@/lib/analytics";
import { useLocalStore } from "@/hooks/useLocalStore";
import { dataMode } from "@/lib/wix/config";

export default function SettingsPage() {
  const { t, locale, setLocale } = useI18n();
  const [consentRaw] = useLocalStore<string>("tc.analytics.consent", "no");
  const consent = consentRaw === "yes";
  return (
    <>
      <TopBar title={t("profile.settings")} fallback="/profile/" />
      <main id="main" className="mx-auto max-w-3xl pb-nav">
        <section className="border-b border-line px-5 py-5">
          <h2 className="text-[1.25rem]">{t("profile.language")}</h2>
          <div className="mt-3 grid grid-cols-2 gap-2">{LOCALES.map((l) => <button key={l} aria-pressed={locale === l} onClick={() => setLocale(l)} className={`min-h-12 border ${locale === l ? "border-clay bg-clay text-sand" : "border-line"}`}>{l === "en" ? "English" : "Español"}</button>)}</div>
        </section>
        <section className="border-b border-line px-5 py-5">
          <h2 className="text-[1.25rem]">{t("profile.notifications")}</h2>
          <p className="mt-2 text-[0.95rem] leading-relaxed">{t("profile.notificationsText")}</p>
        </section>
        <section className="border-b border-line px-5 py-5">
          <h2 className="text-[1.25rem]">{t("profile.privacy")}</h2>
          <p className="mt-2 text-[0.95rem] leading-relaxed">{t("profile.privacyText")}</p>
          <label className="mt-4 flex min-h-12 items-center justify-between gap-4">
            <span>{t("profile.analytics")}</span>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="size-6 accent-[var(--color-clay)]" />
          </label>
        </section>
        <p className="px-5 py-5 text-[0.8rem] text-muted">{t("profile.version")} 0.1.0 · data: {dataMode()}</p>
      </main>
    </>
  );
}
