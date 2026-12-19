import { describe, expect, it } from "vitest";
import { publicAgenda, isStudioOpen, nextOpenDay } from "@/lib/schedule";

describe("public agenda (never invents sessions)", () => {
  it("is empty on Tuesdays (studio closed)", () => {
    expect(isStudioOpen("2026-12-22")).toBe(false);
    expect(publicAgenda("2026-12-22")).toEqual([]);
    expect(nextOpenDay("2026-12-22")).toBe("2026-12-23");
  });
  it("shows Open Studio hours + live link on a normal day, no invented workshops", () => {
    const a = publicAgenda("2026-12-23"); // Wednesday
    expect(a.map((i) => i.kind)).toEqual(["openStudio", "liveLink"]);
  });
  it("shows only the Sunday times published on the website", () => {
    const a = publicAgenda("2026-12-20"); // Sunday
    const pub = a.filter((i) => i.kind === "published");
    expect(pub.map((p) => p.kind === "published" && p.start)).toEqual(["09:30", "11:00"]);
    const p930 = pub[0]!; const p11 = pub[1]!;
    if (p930.kind === "published") expect(p930.available).toBe(false); // small kids: "not available" on website
    if (p11.kind === "published") expect(p11.services.map((s) => s.slug).sort()).toEqual(["botanic-kids-5", "ceramic-kids-1"]);
  });
});
