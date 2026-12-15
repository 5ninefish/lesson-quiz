import { describe, expect, it } from "vitest";
import { loadCode } from "./codegs-harness";
import { makeBook } from "./mock-workbook";

function book() {
  return makeBook([
    ["Students", [
      ["Username", "Email", "Password", "L1", "L2", "L3", "L4", "L5", "L6", "CycleL1", "CycleL2", "CycleL3", "CycleL4", "CycleL5", "CycleL6"],
      ["ada", "ada@example.edu", "secret", 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
    ]],
    ["Questions", [
      ["Lesson", "Q#", "Question", "A", "B", "C", "D", "E", "F", "Correct"],
      ["COL-PAY", "1", "item", "a", "b", "c", "d", "", "", ""],
      ["COL-APP", "1", "item", "a", "b", "c", "d", "", "", "B"],
    ]],
    ["Programs", [
      ["ProgramId", "ProgramName", "Status", "StartAt", "EndAt", "CreatedAtHST", "CreatedBy", "UpdatedAtHST", "UpdatedBy"],
      ["tier-2-spring-2027", "Tier 2 Spring 2027", "ACTIVE", "", "", "", "", "", ""],
    ]],
    ["ProgramStudents", [
      ["ProgramId", "Username", "Active", "AssignedAtHST", "AssignedBy", "SectionId"],
      ["tier-2-spring-2027", "ada", "TRUE", "", "", ""],
      ["tier-2-spring-2027", "feb", "TRUE", "", "", "2027-02-11"],
    ]],
    ["ProgramTests", [
      ["ProgramId", "TestId", "Enabled", "SortOrder", "Manual", "OpenAt", "CloseAt", "MaxTries", "TimeLimitSec", "UpdatedAtHST", "UpdatedBy", "Phase"],
      ["tier-2-spring-2027", "COL-SERV", "TRUE", "1", "AUTO", "2027-02-10T10:00:00-10:00", "", "1", "0", "", "", "POST"],
      ["tier-2-spring-2027", "COL-EARLY", "TRUE", "2", "AUTO", "2027-02-10T10:00:00-10:00", "", "1", "0", "", "", "POST"],
    ]],
    ["ProgramLessons", [
      ["ProgramId", "LessonId", "Enabled", "SortOrder", "LessonVersion", "OpenAt", "CloseAt", "UpdatedAtHST", "UpdatedBy", "RequirePre"],
      ["tier-2-spring-2027", "spring-goal-setting@2027", "TRUE", "1", "2027-staff", "", "", "", "editor", "NO"],
    ]],
    ["ProgramStudentState", [["ProgramId", "Username", "TestId", "Cycle", "SitCache", "UpdatedAtHST", "UpdatedBy"]]],
    ["Attempts", [["Username", "TestId", "Cycle", "SubmissionId", "StartedAt", "TimeLimitSec", "MaxTriesSnapshot", "QuestionFingerprint", "CorrectSnapshot", "Status", "ProgramId", "Phase"]]],
    ["Results", [["TimestampHST"]]],
    ["Audit", [["TimestampHST", "Actor", "Action", "Detail"]]],
  ]);
}

describe("spring student service", () => {
  it("records a blank key as unscored rather than zero", () => {
    const code = loadCode(book()) as unknown as {
      grade_: (answers: Record<string, string>, questions: Array<{ num: number }>, snapshot: string) => { score: number | null; pendingKey: boolean };
    };
    const blank = code.grade_({ "1": "A" }, [{ num: 1 }], "");
    expect(blank.pendingKey).toBe(true);
    expect(blank.score).toBeNull();
    const keyed = code.grade_({ "1": "B" }, [{ num: 1 }], "B");
    expect(keyed.pendingKey).toBe(false);
    expect(keyed.score).toBe(1);
  });

  it("saves a spring pack topic onto lesson progress", () => {
    const live = book();
    const code = loadCode(live) as unknown as {
      lessonProgressPost_: (body: unknown) => { getContent: () => string };
    };
    const body = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "tier-2-spring-2027",
      lessonId: "spring-goal-setting@2027",
      topicId: "goal",
      mode: "attempt",
      evidence: { text: "I will send the site note before the next session." },
    }).getContent()) as { ok: boolean; status: string };
    expect(body.ok).toBe(true);
    expect(body.status).toBe("met");
    const rows = live.getSheetByName("LessonProgress")!.getDataRange().getValues();
    expect(rows.some((row) => row[2] === "spring-goal-setting@2027" && row[4] === "goal" && row[5] === "met")).toBe(true);
    const attempts = live.getSheetByName("Attempts")!.getLastRow();
    expect(attempts).toBe(1);
  });

  it("keeps an unassigned section post closed and opens Feb 11 only for that section", () => {
    const code = loadCode(book()) as unknown as {
      getReleaseForContext_: (ss: unknown, testId: string, programId: string, phase: string, username: string) => { needsSection?: boolean; openAt?: Date | null };
      releaseAllowsStart_: (rel: { needsSection?: boolean; openAt?: Date | null }, now: Date) => boolean;
      ss_: () => unknown;
    };
    const ss = code.ss_();
    const open = code.getReleaseForContext_(ss, "COL-SERV", "tier-2-spring-2027", "POST", "ada");
    expect(open.needsSection).toBe(true);
    expect(code.releaseAllowsStart_(open, new Date("2027-02-10T22:00:00Z"))).toBe(false);
    const later = code.getReleaseForContext_(ss, "COL-EARLY", "tier-2-spring-2027", "POST", "feb");
    expect(later.needsSection).toBe(false);
    expect(later.openAt && later.openAt.toISOString().slice(0, 10)).toBe("2027-02-11");
    expect(code.releaseAllowsStart_(later, new Date("2027-02-10T22:00:00Z"))).toBe(false);
    expect(code.releaseAllowsStart_(later, new Date("2027-02-11T22:00:00Z"))).toBe(true);
  });
});
