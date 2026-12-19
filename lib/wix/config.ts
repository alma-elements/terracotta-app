/**
 * Data modes (see docs/INTEGRATION_STATUS.md):
 *  - public : verified website catalogue + links to real Wix booking pages
 *  - live   : official Wix Headless APIs (requires NEXT_PUBLIC_WIX_CLIENT_ID)
 *  - fixture: isolated development data — refused in production builds
 */
export type DataMode = "public" | "live" | "fixture";

export function dataMode(): DataMode {
  const raw = process.env.NEXT_PUBLIC_DATA_MODE;
  const clientId = process.env.NEXT_PUBLIC_WIX_CLIENT_ID;
  if (raw === "live") return clientId ? "live" : "public"; // never pretend to be live
  if (raw === "fixture") return process.env.NODE_ENV === "production" ? "public" : "fixture";
  return "public";
}

export const isLive = () => dataMode() === "live";
export const wixClientId = () => process.env.NEXT_PUBLIC_WIX_CLIENT_ID ?? "";
