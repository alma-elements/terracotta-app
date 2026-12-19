"use client";
/**
 * Official Wix Headless client (OAuthStrategy — client ID only, no secret).
 * Docs: https://dev.wix.com/docs/sdk/core-modules/sdk/oauth-strategy
 * Loaded lazily so public-mode visitors never download the SDK.
 */
import { wixClientId } from "./config";

const TOKEN_KEY = "tc.wix.tokens";

 
let clientPromise: Promise<any> | null = null;

export async function getWixClient() {
  if (!clientPromise) {
    clientPromise = (async () => {
      const [{ createClient, OAuthStrategy }, bookingsMod, { redirects }] = await Promise.all([
        import("@wix/sdk"),
        import("@wix/bookings"),
        import("@wix/redirects"),
      ]);
      let tokens: unknown;
      try { tokens = JSON.parse(localStorage.getItem(TOKEN_KEY) || "null") ?? undefined; } catch { tokens = undefined; }
      const client = createClient({
        modules: {
          services: bookingsMod.services,
          availabilityTimeSlots: bookingsMod.availabilityTimeSlots,
          extendedBookings: bookingsMod.extendedBookings,
          redirects,
        },
         
        auth: OAuthStrategy({ clientId: wixClientId(), tokens: tokens as any }),
      });
      return client;
    })();
  }
  return clientPromise;
}

export async function persistTokens() {
  const c = await getWixClient();
  try { localStorage.setItem(TOKEN_KEY, JSON.stringify(c.auth.getTokens())); } catch { /* storage unavailable */ }
}

export function clearTokens() {
  try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
  clientPromise = null;
}
