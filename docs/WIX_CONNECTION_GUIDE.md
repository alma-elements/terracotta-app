# Connecting the app to your Wix site (owner guide)

**What this does:** lets the app show live workshop times and free spots, open Wix checkout for an exact time, and show customers their own bookings — all from the Wix dashboard you already use. Your website keeps working exactly as today.

**What you never need to share:** your Wix password. Wix Headless uses a *client ID*, which is public by design (it is not a secret and cannot change your business data).

## 1. Create the app's "headless client" (5 minutes, in Wix)
1. Open your Wix dashboard for terracottavenao.com.
2. Go to **Settings → Development & integrations → Headless Settings** (on some accounts: Settings → Advanced → Headless Settings).
3. Click **Create New Client** (or *Create OAuth App*). Name it `Terracotta App`.
4. Copy the **Client ID** and send it to your developer.

Wix's guide: "Add a Frontend to an Existing Wix Site" and "Create an OAuth App" on dev.wix.com.

## 2. Approve the app's addresses (same screen, "URLs")
Wix only sends visitors back to addresses you approve. Add:

| Setting | Value |
|---|---|
| Allowed redirect domains | `app.terracottavenao.com` (and the staging address, e.g. `terracotta-app.pages.dev`) |
| Allowed authorization redirect URI | `https://app.terracottavenao.com/auth/callback/` |
| Login URL (optional) | `https://app.terracottavenao.com/profile/` |

## 3. Developer configuration
```
NEXT_PUBLIC_DATA_MODE=live
NEXT_PUBLIC_WIX_CLIENT_ID=<client id from step 1>
NEXT_PUBLIC_APP_URL=https://app.terracottavenao.com
```
Rebuild and deploy. If the client ID is missing the app automatically stays in safe "public" mode — it never pretends to be live.

## 4. What the live connection uses (official APIs only)
| Feature | Wix API (JavaScript SDK) | Permission |
|---|---|---|
| Service list & full descriptions | `@wix/bookings` services.queryServices | visitor |
| Live times, capacity, spots left | `@wix/bookings` availabilityTimeSlots.listAvailabilityTimeSlots | visitor |
| Checkout (payment, membership credits, policies, confirmation emails) | `@wix/redirects` createRedirectSession → **bookingsCheckout** (Wix-hosted) | visitor |
| Sign-in with existing customer accounts | OAuthStrategy login (Wix-hosted) | member |
| "My Bookings" | `@wix/bookings` extendedBookings (member's own) | member |

Not used: admin API keys, scraping, browser automation, any write to prices/schedules/services.

## 5. Test the connection (owner checklist)
1. Open the staging app → Calendar → pick a day with a workshop. You should see the same times and "spots left" as on your website calendar.
2. Tap a time → **Continue to secure booking** → you land on the Wix checkout with that time selected. Use a **test service** or a 100 % coupon; never test with a real customer slot.
3. After finishing, you return to the app. "Booking confirmed by Wix" appears only if Wix returns the booking; the booking is visible in your Wix dashboard → Booking Calendar as usual.
4. Profile → Sign in with an existing customer account → My Bookings lists that customer's bookings only.
5. Cancel the test booking in the Wix dashboard.

## 6. Limits & costs
- Wix documents adding a headless client to an existing site with no new project; we found no separate headless fee in that documentation, but **confirm in your Wix plan page** before go-live. Bookings/Stores/Pricing Plans features remain governed by your current Wix premium plan (unchanged).
- Rescheduling/cancelling is done through your Wix account pages (linked from the app), so your existing rules apply automatically.
- Wix notifications (confirmation/reminder emails) keep working — the app does not send its own, so customers never receive duplicates.
- Webhooks are **not required** (the app reads live data on demand). If later you want push notifications, see `INTEGRATION_STATUS.md`.
