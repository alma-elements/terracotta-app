import { writeLocal } from "@/hooks/useLocalStore";
/**
 * Privacy-conscious analytics hook. Events are prepared but NOTHING is sent
 * unless (1) a provider is configured by the business and (2) the visitor has
 * opted in. No personal data is ever attached to events.
 */
export type AnalyticsEvent =
  | "app_opened" | "workshop_viewed" | "calendar_viewed" | "date_selected" | "workshop_selected"
  | "booking_started" | "checkout_opened" | "booking_confirmed" | "booking_abandoned"
  | "membership_viewed" | "whatsapp_clicked" | "directions_opened" | "app_installed";

const CONSENT_KEY = "tc.analytics.consent";

export function hasConsent() {
  try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || "null") === "yes"; } catch { return false; }
}
export function setConsent(v: boolean) {
  writeLocal(CONSENT_KEY, v ? "yes" : "no");
}

export function track(event: AnalyticsEvent, props: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER;
  if (!provider || !hasConsent()) return;
  // Provider adapters are added once the owner chooses one (see docs/COST_ANALYSIS.md).
  window.dispatchEvent(new CustomEvent("tc:analytics", { detail: { event, props } }));
}
