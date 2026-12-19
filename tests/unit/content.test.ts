import { describe, expect, it } from "vitest";
import { services } from "@/content/services";
import { products } from "@/content/products";
import en from "@/locales/en.json";
import es from "@/locales/es.json";
import { bookingCalendarUrl, servicePageUrl } from "@/lib/booking/links";

const keys = (o: object, p = ""): string[] => Object.entries(o).flatMap(([k, v]) => (typeof v === "object" ? keys(v, `${p}${k}.`) : [`${p}${k}`]));

describe("content integrity", () => {
  it("has unique ASCII app slugs", () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/));
  });
  it("covers every service listed on /workshops (33) + Art & Surf (6)", () => { expect(services.length).toBe(37 /* 33 − 2 view-only + 6 */); });
  it("every service is bilingual", () => {
    for (const s of services) { expect(s.tagline.en && s.tagline.es).toBeTruthy(); expect(s.summary.en && s.summary.es).toBeTruthy(); }
  });
  it("never shows a price that isn't a number or explicitly missing", () => {
    for (const s of services) expect(s.price.amount === null || (typeof s.price.amount === "number" && s.price.amount > 0)).toBe(true);
  });
  it("Pottery Workshop matches the website (90 min, $55, Spanish, 3h cutoff)", () => {
    const p = services.find((s) => s.slug === "pottery-workshop")!;
    expect([p.durationMinutes, p.price.amount, p.teachingLanguage, p.policies?.onlineCutoffHours]).toEqual([90, 55, "es", 3]);
  });
  it("booking links point to the real Wix pages, keeping the original é slug", () => {
    const m = services.find((s) => s.slug === "macrame-wallhanger")!;
    expect(bookingCalendarUrl(m)).toBe("https://www.terracottavenao.com/booking-calendar/macram%C3%A9-wallhanger");
    expect(servicePageUrl(services[0]!)).toBe("https://www.terracottavenao.com/service-page/pottery-workshop");
  });
  it("only Wix-bookable services get the Wix flow; external/unavailable are explicit", () => {
    expect(services.filter((s) => s.category === "artSurf").every((s) => s.booking === "external")).toBe(true);
    expect(services.filter((s) => s.booking === "unavailable").map((s) => s.slug).sort()).toEqual(["botanic-small-kids-2-4-years", "ceramic-small-kids-2-to-4-years"]);
  });
  it("products have photos and unique slugs", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    products.forEach((p) => expect(p.images.length).toBeGreaterThan(0));
  });
  it("English and Spanish UI have the same keys", () => { expect(keys(es).sort()).toEqual(keys(en).sort()); });
});
