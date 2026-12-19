# Integration status (honest)

Legend: ✅ working and tested here · 🧪 implemented, tested in isolation only · 🔒 needs owner access · ➖ not built (by decision)

| Area | Status | Notes |
|---|---|---|
| Public catalogue (37 services, prices, durations, policies, photos) | ✅ | From the website, 2026-12-18 |
| Links to the real Wix booking page per service (`/booking-calendar/<slug>`) | ✅ | Verified URL pattern; é-slugs encoded; e2e test checks the exact URL |
| Preserve selected **date** on Wix booking page | ➖ | No documented URL parameter on the public booking page; date is preserved in live mode instead |
| Courses → WhatsApp; Art & Surf → shokogi.com; "not available" kids classes | ✅ | Mirrors what each service page says |
| WhatsApp prefilled messages (EN/ES, workshop + date) | ✅ | Opens WhatsApp only; never sends |
| Live availability (time slots, capacity, spots left) | 🧪🔒 | `lib/wix/bookings.ts` uses official SDK; needs Client ID to verify against the real site |
| Wix-hosted checkout for an exact slot (`bookingsCheckout` redirect) | 🧪🔒 | Double-tap guard + idempotent redirect; success only shown after Wix returns a matching booking |
| Sign-in with existing Wix Members accounts | 🧪🔒 | Wix-hosted login (OAuth, PKCE handled by SDK) |
| My Bookings (member's own) | 🧪🔒 | Public mode shows link to Wix account instead — never fake bookings |
| Reschedule / cancel | ➖ | Done in the Wix account pages (rules enforced by Wix). Linked from the app |
| Memberships / Pricing Plans balances | 🔒 | Credits applied during Wix checkout; balance display needs Pricing Plans API + member login (not built until access is available) |
| Ceramic shop | ✅ (catalogue) | 70 products with original photos; ordering/cart on Wix product page (unchanged). Live prices via Wix Stores API = future |
| Private workshop inquiry | ✅ | Validated form → WhatsApp hand-off (no separate lead system) |
| Push notifications | ➖ | Not built; add-to-calendar (Apple ICS / Google) offered instead, avoiding duplicate messages |
| Analytics | 🧪 | Events prepared; nothing sent without provider config + visitor consent |
| PWA (install, offline, updates) | ✅ | Tested offline behaviour in Chromium |

## Modes
`NEXT_PUBLIC_DATA_MODE=public` (default, current) · `live` (requires Client ID; falls back to public if missing) · `fixture` (dev only; refused in production builds).
