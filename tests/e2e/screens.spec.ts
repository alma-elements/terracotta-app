import { test } from "./fixtures";

/** Captures the mobile screenshots used in docs/ (390 px, iPhone 14 size). */
const SCREENS: [string, string][] = [
  ["01-home", "/"], ["02-calendar", "/calendar/"], ["03-workshops", "/workshops/"], ["04-workshop-pottery", "/workshops/pottery-workshop/"],
  ["05-booking", "/book/pottery-workshop/"], ["06-my-bookings", "/bookings/"], ["07-profile", "/profile/"], ["08-open-studio", "/open-studio/"],
  ["09-shop", "/shop/"], ["10-private", "/private-workshops/"], ["11-calendar-sunday", "/calendar/?d=2027-01-03"],
];
test.describe("screenshots", () => {
  test.skip(!process.env.SCREENSHOTS, "set SCREENSHOTS=1");
  for (const w of [390]) for (const [name, url] of SCREENS) {
    test(`${name}@${w}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 844 });
      await page.goto(url);
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(500);
      await page.screenshot({ path: `docs/screenshots/${name}-${w}.png` });
      if (name === "01-home" || name === "04-workshop-pottery" || name === "08-open-studio") await page.screenshot({ path: `docs/screenshots/${name}-${w}-full.png`, fullPage: true });
    });
  }
  test("es-home", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/?lang=es"); await page.waitForTimeout(600);
    await page.screenshot({ path: "docs/screenshots/12-home-es-390.png" });
  });
});
