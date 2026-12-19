import { test, expect } from "./fixtures";
test.use({ serviceWorkers: "allow" });

test("offline: cached pages still open, uncached pages show the offline screen, booking is disabled", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.goto("/book/pottery-workshop/");
  await context.setOffline(true);
  await expect(page.getByText(/You're offline/).first()).toBeVisible();
  await expect(page.getByRole("button", { name: /You're offline/ })).toBeDisabled();
  await page.goto("/workshops/");
  await expect(page.getByPlaceholder("Search workshops")).toBeVisible();
  await page.goto("/our-clay-story/");
  await expect(page.getByRole("heading", { name: "You're offline" })).toBeVisible();
  await context.setOffline(false);
});
