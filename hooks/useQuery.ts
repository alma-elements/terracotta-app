"use client";
import { useMemo, useSyncExternalStore } from "react";

/**
 * URL query state without a Suspense/CSR bail-out: pages stay fully
 * pre-rendered (fast first paint) and read the query after hydration.
 */
const sub = (cb: () => void) => {
  window.addEventListener("popstate", cb); window.addEventListener("tc:url", cb);
  return () => { window.removeEventListener("popstate", cb); window.removeEventListener("tc:url", cb); };
};

export function useQuery(): URLSearchParams {
  const search = useSyncExternalStore(sub, () => location.search, () => "");
  return useMemo(() => new URLSearchParams(search), [search]);
}

/** Replace the current URL's query (keeps history clean, back button still works). */
export function replaceQuery(params: URLSearchParams) {
  const qs = params.toString();
  history.replaceState(history.state, "", `${location.pathname}${qs ? `?${qs}` : ""}`);
  window.dispatchEvent(new Event("tc:url"));
}
