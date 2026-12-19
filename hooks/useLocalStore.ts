"use client";
import { useCallback, useSyncExternalStore } from "react";

/**
 * Device-only persisted state (language, favourites, filters, consent).
 * Built on useSyncExternalStore so server-rendered HTML and the first client
 * render agree, then the saved value is applied without effects.
 */
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

function read<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try { raw = localStorage.getItem(key); } catch { /* storage blocked */ }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = fallback;
  if (raw != null) { try { value = JSON.parse(raw) as T; } catch { value = fallback; } }
  cache.set(key, { raw, value });
  return value;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = () => cb();
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
}

export function writeLocal<T>(key: string, value: T) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export function useLocalStore<T>(key: string, initial: T) {
  const value = useSyncExternalStore(subscribe, () => read(key, initial), () => initial);
  const update = useCallback((next: T | ((p: T) => T)) => {
    const prev = read(key, initial);
    writeLocal(key, typeof next === "function" ? (next as (p: T) => T)(prev) : next);
  }, [key, initial]);
  return [value, update] as const;
}

const EMPTY: string[] = [];
export function useFavorites() {
  const [favs, setFavs] = useLocalStore<string[]>("tc.favorites", EMPTY);
  const toggle = useCallback((slug: string) => setFavs((f) => (f.includes(slug) ? f.filter((x) => x !== slug) : [...f, slug])), [setFavs]);
  return { favs, toggle, has: (slug: string) => favs.includes(slug) };
}

/** Client-only facts (UA, display-mode) without hydration mismatch. */
export function useClientValue<T>(get: () => T, server: T) {
  return useSyncExternalStore(() => () => {}, get, () => server);
}
