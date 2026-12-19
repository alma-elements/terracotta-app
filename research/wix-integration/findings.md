# Wix integration research
- Existing Wix site can be the backend for an extra frontend: Settings → Headless Settings → create headless client (dev.wix.com "Add a Frontend to an Existing Wix Site").
- OAuthStrategy needs only a client ID (no secret) for visitors/members.
- Bookings quick start uses @wix/bookings (services, availabilityTimeSlots) + @wix/redirects (createRedirectSession with bookingsCheckout / bookingsBook, callbacks.postFlowUrl/thankYouPageUrl).
- Redirect domains must be approved in Headless Settings; login redirect URIs must match exactly.
- OAuth does not grant admin operations (managing business data) — matches our "read + Wix-hosted checkout" design.
- SDK versions installed: @wix/sdk 1.21.20, @wix/bookings 1.0.1894, @wix/redirects 1.0.137 (types inspected for listAvailabilityTimeSlots, createRedirectSession, queryExtendedBookings).
