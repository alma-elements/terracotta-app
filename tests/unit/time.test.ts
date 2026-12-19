import { describe, expect, it } from "vitest";
import { panamaDateKey, addDays, weekdayOf, panamaToUtc, formatClock, formatDuration } from "@/lib/time";

describe("Panama time", () => {
  it("uses Panama date even when UTC is already tomorrow", () => {
    // 2026-12-19 03:30 UTC = 2026-12-18 22:30 in Panama
    expect(panamaDateKey(new Date("2026-12-19T03:30:00Z"))).toBe("2026-12-18");
  });
  it("adds days across month/year", () => { expect(addDays("2026-12-31", 1)).toBe("2027-01-01"); });
  it("knows weekdays", () => { expect(weekdayOf("2026-12-20")).toBe(0); expect(weekdayOf("2026-12-22")).toBe(2); });
  it("converts wall clock to UTC (UTC−5, no DST)", () => {
    expect(panamaToUtc("2026-12-20", "11:00").toISOString()).toBe("2026-12-20T16:00:00.000Z");
    expect(panamaToUtc("2026-07-05", "11:00").toISOString()).toBe("2026-07-05T16:00:00.000Z");
  });
  it("formats clock in both locales", () => {
    expect(formatClock("11:00", "en-US")).toMatch(/11:00\s?AM/);
    expect(formatClock("09:30", "es-PA")).toMatch(/9:30/);
  });
  it("formats durations", () => { expect(formatDuration(90, "en")).toBe("1 hr 30 min"); expect(formatDuration(60, "es")).toBe("1 h"); });
});
