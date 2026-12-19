"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocalStore, writeLocal } from "@/hooks/useLocalStore";
import en from "@/locales/en.json";
import es from "@/locales/es.json";
import type { Locale, Localized } from "@/types/content";

const dictionaries = { en, es } as const;
export const LOCALES: Locale[] = ["en", "es"];
const KEY = "tc.locale";

type Ctx = { locale: Locale; setLocale: (l: Locale) => void; t: (key: string, vars?: Record<string, string | number>) => string; pick: (v: Localized) => string; intl: string };
const I18nContext = createContext<Ctx | null>(null);

export function lookup(locale: Locale, key: string, vars?: Record<string, string | number>): string {
  const parts = key.split(".");
  let node: unknown = dictionaries[locale];
  for (const p of parts) node = (node as Record<string, unknown> | undefined)?.[p];
  let s = typeof node === "string" ? node : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

function detect(): Locale {
  if (typeof window === "undefined") return "en";
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl === "es" || fromUrl === "en") return fromUrl;
  return navigator.language?.startsWith("es") ? "es" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useLocalStore<Locale | null>(KEY, null);
  const locale: Locale = saved ?? "en";
  // First visit: adopt ?lang= or the phone language once (persisted, no hydration mismatch).
  useEffect(() => { if (saved == null) { const d = detect(); if (d !== "en") writeLocal(KEY, d); } }, [saved]);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const setLocale = useCallback((l: Locale) => setSaved(l), [setSaved]);
  const value = useMemo<Ctx>(() => ({
    locale, setLocale,
    t: (k, v) => lookup(locale, k, v),
    pick: (v) => v[locale],
    intl: locale === "es" ? "es-PA" : "en-US",
  }), [locale, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}
