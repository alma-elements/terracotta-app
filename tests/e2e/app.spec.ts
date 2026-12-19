import { test, expect } from "./fixtures";

test("home shows brand, motto, primary actions and today's agenda", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByAltText("Terracotta — arts from nature").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Learn . Create . Connect" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Book a Workshop" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore Open Studio" })).toBeVisible();
  await expect(page.getByText("Panama local time")).toBeVisible();
});

test("bottom navigation reaches all five tabs and back works", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [label, url] of [["Calendar", /\/calendar\/$/], ["Workshops", /\/workshops\/$/], ["My Bookings", /\/bookings\/$/], ["Profile", /\/profile\/$/], ["Home", /4173\/$/]] as const) {
    await nav.getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(url);
  }
  await page.goBack();
  await expect(page).toHaveURL(/\/profile\/$/);
});

test("tourist journey: pottery tomorrow → workshop → booking hands off to the real Wix page", async ({ page }) => {
  await page.goto("/workshops/");
  await page.getByRole("link", { name: "Pottery Workshop", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Pottery Workshop", level: 1 })).toBeVisible();
  await expect(page.getByText("$55").first()).toBeVisible();
  await expect(page.getByText("1 hr 30 min").first()).toBeVisible();
  await expect(page.getByText("Spanish").first()).toBeVisible(); // teaching language visible in English UI
  await expect(page.getByText(/7 and 14 days|7–14 days/).first()).toBeVisible(); // pickup visible before booking
  await page.getByRole("link", { name: "Book Now" }).click();
  await expect(page).toHaveURL(/\/book\/pottery-workshop\//);
  await page.getByRole("button", { name: "+" }).click();
  await expect(page.getByText("$110")).toBeVisible();
  const [req] = await Promise.all([page.waitForRequest(/terracottavenao\.com\/booking-calendar\/pottery-workshop/), page.getByRole("button", { name: "Continue to secure booking" }).click()]);
  expect(req.url()).toBe("https://www.terracottavenao.com/booking-calendar/pottery-workshop");
});

test("double tapping the booking button opens only one checkout", async ({ page }) => {
  let count = 0;
  await page.route(/booking-calendar/, (r) => { count++; return r.fulfill({ body: "wix" }); });
  await page.goto("/book/natural-soaps/");
  const btn = page.getByRole("button", { name: "Continue to secure booking" });
  await btn.dblclick();
  await page.waitForTimeout(800);
  expect(count).toBe(1);
});

test("courses route to WhatsApp, Art & Surf to Shokogi, unavailable workshops are not bookable", async ({ page }) => {
  await page.goto("/workshops/macrame-course-1/");
  await expect(page.getByRole("link", { name: /Arrange dates on WhatsApp/ })).toHaveAttribute("href", /wa\.me\/50763871069/);
  await page.goto("/workshops/art-surf-5-days/");
  await expect(page.getByRole("link", { name: /Shokogi/ })).toHaveAttribute("href", /shokogi\.com/);
  await page.goto("/workshops/ceramic-small-kids-2-to-4-years/");
  await expect(page.getByText(/Not bookable right now/)).toBeVisible();
});

test("Spanish interface translates UI but keeps original names and prices", async ({ page }) => {
  await page.goto("/workshops/pottery-workshop/?lang=es"); // shared link in Spanish
  await expect(page.getByRole("link", { name: "Reservar ahora" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pottery Workshop", level: 1 })).toBeVisible();
  await expect(page.getByText("¡Explora el mundo de la cerámica en el torno!")).toBeVisible();
  await page.reload(); // preference persists
  await expect(page.getByRole("link", { name: "Reservar ahora" })).toBeVisible();
});

test("catalogue search and category filters (state kept in URL)", async ({ page }) => {
  await page.goto("/workshops/");
  await page.getByRole("button", { name: "Kids Activities" }).click();
  await expect(page).toHaveURL(/c=kids/);
  await expect(page.getByRole("link", { name: "Ceramic Kids", exact: true })).toBeVisible();
  await page.getByPlaceholder("Search workshops").fill("macramé");
  await expect(page.getByText("No workshops match")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/\/workshops\/$/);
  await page.getByPlaceholder("Search workshops").fill("candle");
  await expect(page.getByRole("link", { name: "Candle Crafting", exact: true })).toBeVisible();
});

test("calendar: Tuesday closed with next open day, Sunday shows published kids times", async ({ page }) => {
  await page.goto("/calendar/?d=2026-12-29"); // Tuesday
  await expect(page.getByText("The studio is closed on Tuesdays.")).toBeVisible();
  await page.getByRole("button", { name: /Next open day/ }).click();
  await expect(page).toHaveURL(/d=2026-12-30/);
  await page.goto("/calendar/?d=2027-01-03"); // Sunday
  await expect(page.getByText("Ceramic Kids").first()).toBeVisible();
  await expect(page.getByText("Botanic Kids", { exact: true })).toBeVisible();
  await expect(page.getByText("Open Studio · drop in")).toBeVisible();
});

test("favorites persist and show on the profile", async ({ page }) => {
  await page.goto("/workshops/candle-crafting/");
  await page.getByRole("button", { name: "Save" }).first().click();
  await page.goto("/profile/");
  await expect(page.getByRole("link", { name: "Candle Crafting", exact: true })).toBeVisible();
});

test("My Bookings is honest when no live account connection exists", async ({ page }) => {
  await page.goto("/bookings/");
  await expect(page.getByText("Your bookings live in your Terracotta account")).toBeVisible();
  await expect(page.getByText(/isn't switched on yet/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Open my Terracotta account/ })).toHaveAttribute("href", "https://www.terracottavenao.com/account/my-account");
});

test("private workshop inquiry validates and hands off to WhatsApp (nothing sent automatically)", async ({ page }) => {
  await page.goto("/private-workshops/");
  await page.getByRole("button", { name: "Send on WhatsApp" }).click();
  await expect(page.getByText("⚠")).toBeVisible();
  await page.getByLabel("Name *").fill("Ana");
  await page.evaluate(() => { (window as unknown as { __opened: string[] }).__opened = []; window.open = (u?: string | URL) => { (window as unknown as { __opened: string[] }).__opened.push(String(u)); return null; }; });
  await page.getByRole("button", { name: "Send on WhatsApp" }).click();
  const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
  expect(opened).toHaveLength(1);
  expect(opened[0]).toMatch(/^https:\/\/wa\.me\/50763871069\?text=/);
  expect(decodeURIComponent(opened[0]!)).toContain("Name: Ana");
});

test("Open Studio shows the exact published prices", async ({ page }) => {
  await page.goto("/open-studio/");
  for (const p of ["$25", "$30", "$100", "$115", "$10-30", "$17-37", "$12", "$35"]) await expect(page.getByText(p, { exact: true }).first()).toBeVisible();
});

test("direct deep links and refresh work; unknown routes 404", async ({ page }) => {
  await page.goto("/workshops/the-art-of-glazing/");
  await page.reload();
  await expect(page.getByRole("heading", { name: "The Art of Glazing" })).toBeVisible();
  const r = await page.goto("/workshops/not-a-real-workshop/");
  expect(r?.status()).toBe(404);
});

test("no horizontal overflow on narrow phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const url of ["/", "/calendar/", "/workshops/", "/workshops/pottery-workshop/", "/open-studio/", "/shop/", "/book/pottery-workshop/"]) {
    await page.goto(url);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, url).toBeLessThanOrEqual(0);
  }
});
