import { describe, expect, it } from "vitest";
import { questionsFromValues } from "../../../lessons/spring-2027/staff-preview.mjs";
import { formatHstLabel, hstInputToIso, isoToHstInput } from "./hst";

describe("Hawaii schedule times", () => {
  it("round-trips a stored timestamp through the calendar value", () => {
    const stored = "2027-01-16T20:30:00.000Z";
    const input = isoToHstInput(stored);
    expect(input).toBe("2027-01-16T10:30");
    expect(hstInputToIso(input)).toBe(stored);
    expect(formatHstLabel(stored)).toContain("HST");
  });

  it("drops the answer column when reading an exam preview", () => {
    const questions = questionsFromValues([
      ["Lesson", "Q#", "Question", "A", "B", "Correct"],
      ["COL-APP", "1", "Stem", "One", "Two", "SECRET-KEY"],
    ], "COL-APP");
    expect(questions).toEqual([{ number: "1", prompt: "Stem", options: ["One", "Two"] }]);
    expect(JSON.stringify(questions)).not.toContain("SECRET-KEY");
  });
});
