import { defineConfig, devices } from "@playwright/test";

/**
 * E2E against the static production build (`out/`).
 * Projects: Chromium (installed). WebKit/Firefox projects are defined and
 * run wherever those browsers are installed (`npx playwright install`).
 */
const engines = (process.env.PW_ENGINES ?? "chromium").split(",");
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 30_000,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],
  use: { baseURL: "http://localhost:4173", trace: "off", serviceWorkers: "block", timezoneId: "Europe/Berlin" /* tourist phone in another TZ */ },
  webServer: { command: "npx serve out -l 4173 --no-clipboard", port: 4173, reuseExistingServer: true, timeout: 60_000 },
  projects: [
    ...(engines.includes("chromium") ? [{ name: "chromium", use: { ...devices["Pixel 7"], channel: "chrome" } }] : []),
    ...(engines.includes("webkit") ? [{ name: "webkit", use: { ...devices["iPhone 14"] } }] : []),
    ...(engines.includes("firefox") ? [{ name: "firefox", use: { ...devices["Desktop Firefox"], viewport: { width: 390, height: 844 } } }] : []),
  ],
});
