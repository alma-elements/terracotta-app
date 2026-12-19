# Roadmap — native iOS & Android

**Recommendation:** keep one codebase. Wrap the existing app with **Capacitor** when store presence is worth $99/yr (Apple) + $25 once (Google).

1. Capacitor shell (`@capacitor/core`, `ios`, `android`) loading the static `out/` bundle — no rewrite.
2. Native extras that justify the stores: push reminders (via Wix Automations webhook → push service), native share sheet, add-to-calendar, haptics.
3. Wix login inside the app via in-app browser (`@capacitor/browser`) + custom URL scheme redirect registered in Wix Headless Settings (second headless client for the mobile app, as Wix recommends).
4. Store assets: icons from `public/icons`, screenshots from `docs/screenshots`, privacy labels (no tracking; data handled by Wix).
5. Apple guideline 4.2 risk: a thin website wrapper can be rejected — ship with the native features in step 2.
6. CI: build `out/` → `npx cap sync` → Xcode/Gradle release; same content, same Wix backend.

Timeline estimate: 2–3 weeks for a developer after live Wix mode is verified.
