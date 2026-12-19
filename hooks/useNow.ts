"use client";
import { useSyncExternalStore } from "react";
let now = Date.now();
const sub = (cb: () => void) => { const id = setInterval(() => { now = Date.now(); cb(); }, 60_000); return () => clearInterval(id); };
/** Current time, refreshed each minute (keeps "booking closed" states honest). */
export const useNow = () => useSyncExternalStore(sub, () => now, () => 0);
