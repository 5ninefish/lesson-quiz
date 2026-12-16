import { describe, expect, it } from "vitest";
import { lettersFromKeyRows } from "../../../lessons/spring-2027/staff-preview.mjs";
import { studentSuggestions } from "./student-match";

describe("cohort student suggestions", () => {
  const rows = [
    { username: "a.kealoha", email: "a@manoa.hawaii.edu", sectionId: "2027-02-10" },
    { username: "b.lee", email: "b@example.edu", sectionId: "2027-02-11" },
  ];

  it("matches a prefix and a substring inside the cohort", () => {
    expect(studentSuggestions("a.ke", rows).matches.map((row) => row.username)).toEqual(["a.kealoha"]);
    expect(studentSuggestions("MANOA", rows).matches.map((row) => row.username)).toEqual(["a.kealoha"]);
    expect(studentSuggestions("feb 11", rows).matches.map((row) => row.username)).toEqual(["b.lee"]);
  });

  it("says when nothing in the cohort matches", () => {
    expect(studentSuggestions("no-such-student", rows)).toEqual({ matches: [], empty: true });
    expect(studentSuggestions("", rows)).toEqual({ matches: [], empty: false });
  });
});

describe("staff key letters", () => {
  it("keeps the letter and drops any other column", () => {
    const parsed = lettersFromKeyRows([
      ["TestId", "Q", "Letter", "Lookup"],
      ["COL-APP", "1", "b", "do not copy this sentence"],
      ["COL-PAY", "1", "a", "not this form"],
    ], "COL-APP");
    expect(parsed).toEqual({ verified: true, letters: { "1": "B" } });
    expect(JSON.stringify(parsed)).not.toContain("do not copy");
  });

  it("does not invent a letter", () => {
    expect(lettersFromKeyRows([["TestId", "Q", "Letter"], ["COL-CAREER", "1", ""]], "COL-CAREER").verified).toBe(false);
  });
});
