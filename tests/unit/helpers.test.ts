import { describe, expect, it } from "vitest";
import { whatsappUrl } from "@/lib/booking/whatsapp";
import { buildIcs, googleCalendarUrl } from "@/lib/booking/calendar-export";
import { bookingIntentSchema, privateInquirySchema, clean } from "@/lib/validation/booking";
import { wixImage } from "@/lib/media";

describe("WhatsApp", () => {
  it("prefills a message in the selected language for the verified number", () => {
    const u = whatsappUrl("lastMinute", "es", { name: "Pottery Workshop", date: "sáb 20 dic" });
    expect(u.startsWith("https://wa.me/50763871069?text=")).toBe(true);
    expect(decodeURIComponent(u.split("text=")[1]!)).toContain("Pottery Workshop");
    expect(decodeURIComponent(u.split("text=")[1]!)).toMatch(/^¡Hola Terracotta!/);
  });
});

describe("calendar export", () => {
  const e = { title: "Pottery Workshop, Terracotta", start: new Date("2026-12-20T16:00:00Z"), end: new Date("2026-12-20T17:30:00Z"), location: "Playa Venao; Panama", description: "Bring old clothes" };
  it("builds a valid escaped ICS", () => {
    const ics = buildIcs(e);
    expect(ics).toContain("DTSTART:20261220T160000Z");
    expect(ics).toContain("SUMMARY:Pottery Workshop\\, Terracotta");
    expect(ics).toContain("LOCATION:Playa Venao\\; Panama");
  });
  it("builds a Google Calendar link in Panama time zone", () => { expect(googleCalendarUrl(e)).toContain("ctz=America%2FPanama"); });
});

describe("validation", () => {
  it("rejects bad booking intents from shared URLs", () => {
    expect(bookingIntentSchema.safeParse({ slug: "../x", participants: 1 }).success).toBe(false);
    expect(bookingIntentSchema.safeParse({ slug: "pottery-workshop", participants: 99 }).success).toBe(false);
    expect(bookingIntentSchema.parse({ slug: "pottery-workshop", participants: "2" }).participants).toBe(2);
  });
  it("validates private inquiries", () => {
    expect(privateInquirySchema.safeParse({ name: "", people: 2 }).success).toBe(false);
    expect(privateInquirySchema.safeParse({ name: "Ana", people: 6, date: "2026-12-30", time: "10:00" }).success).toBe(true);
  });
  it("cleans control characters", () => { expect(clean("hi<script>\u0007")).toBe("hiscript"); });
});

describe("media", () => {
  it("builds Wix transform URLs", () => {
    expect(wixImage("38fce3_abc~mv2.jpg", 400, 300)).toBe("https://static.wixstatic.com/media/38fce3_abc~mv2.jpg/v1/fill/w_400,h_300,al_c,q_80,enc_auto/38fce3_abc.jpg");
  });
});
