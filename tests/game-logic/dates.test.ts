import { describe, expect, it } from "vitest";
import { addDays, formatOrdinalDate } from "@/utils/dates";

describe("addDays", () => {
  it("adds days", () => {
    expect(addDays("2026-03-10", 2)).toBe("2026-03-12");
  });

  it("crosses a month end", () => {
    expect(addDays("2026-03-31", 1)).toBe("2026-04-01");
  });

  it("goes backwards", () => {
    expect(addDays("2026-03-10", -1)).toBe("2026-03-09");
  });
});

describe("formatOrdinalDate", () => {
  it.each([
    ["2026-03-10", "March 10th"],
    ["2026-04-03", "April 3rd"],
    ["2026-07-01", "July 1st"],
    ["2026-06-22", "June 22nd"],
    ["2026-05-12", "May 12th"],
    ["2026-05-21", "May 21st"],
  ])("%s -> %s", (date, expected) => {
    expect(formatOrdinalDate(date)).toBe(expected);
  });
});
