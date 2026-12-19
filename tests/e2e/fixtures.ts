import { test as base } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

/**
 * The sandbox that runs these tests cannot reach static.wixstatic.com.
 * Original photos are therefore served from locally mirrored copies when
 * available (tests/fixtures/photos), otherwise a neutral sand placeholder.
 * In production the app loads them live from the Wix CDN.
 */
const dir = path.join(__dirname, "../fixtures/photos");
const sand = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4+/IpAAWSAtqvt9b5AAAAAElFTkSuQmCC", "base64");

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route("https://static.wixstatic.com/**", async (route) => {
      const m = route.request().url().match(/media\/(38fce3_[a-f0-9]+)~mv2/);
      const f = m ? path.join(dir, `${m[1]}.jpg`) : "";
      if (f && fs.existsSync(f)) return route.fulfill({ body: fs.readFileSync(f), contentType: "image/jpeg" });
      return route.fulfill({ body: sand, contentType: "image/png" });
    });
    await page.route(/wa\.me|google\.com\/maps|instagram\.com|terracottavenao\.com|shokogi\.com/, (r) => r.fulfill({ body: "external", contentType: "text/plain" }));
    await use(page);
  },
});
export { expect } from "@playwright/test";
