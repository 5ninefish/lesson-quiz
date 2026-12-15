import { describe, expect, it } from "vitest";
import { formatHstLabel, hstInputToIso, isoToHstInput } from "./hst";

describe("Hawaii schedule times", () => {
  it("round-trips a stored timestamp through the calendar value", () => {
    const stored = "2027-01-16T20:30:00.000Z";
    const input = isoToHstInput(stored);
    expect(input).toBe("2027-01-16T10:30");
    expect(hstInputToIso(input)).toBe(stored);
    expect(formatHstLabel(stored)).toContain("HST");
  });
});
