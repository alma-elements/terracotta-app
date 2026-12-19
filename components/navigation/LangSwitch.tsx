"use client";
import { useI18n, LOCALES } from "@/lib/i18n";
export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useI18n();
  return (
    <div role="group" aria-label="Language / Idioma" className={`flex items-center ${compact ? "pr-2" : ""}`}>
      {LOCALES.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="px-0.5 text-line" aria-hidden>|</span>}
          <button type="button" onClick={() => setLocale(l)} aria-pressed={locale === l} lang={l}
            className={`min-h-11 min-w-9 text-[0.8rem] uppercase tracking-[0.12em] ${locale === l ? "text-clay underline underline-offset-4" : "text-muted"}`}>
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
