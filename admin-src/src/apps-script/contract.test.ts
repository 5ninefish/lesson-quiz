import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadCode } from "./codegs-harness";
import { makeBook } from "./mock-workbook";

function questions(lesson: string, count: number): string[][] {
  const rows = [["Lesson", "Q#", "Question", "A", "B", "C", "D", "E", "F", "Correct"]];
  for (let i = 1; i <= count; i++) rows.push([lesson, String(i), `Prompt ${i}`, "Alpha", "Beta", "Gamma", "Delta", "", "", "A"]);
  return rows;
}

function legacyResult(): string[] {
  const row = new Array(24).fill("");
  row[0] = "2026-09-15T18:04:00-10:00";
  row[1] = "old.student";
  row[2] = "L1";
  row[3] = "1";
  row[4] = "4/5";
  row[5] = "A";
  row[6] = "B";
  row[7] = "C";
  row[8] = "A";
  row[9] = "B";
  row[19] = "Cycle";
  row[20] = "LifetimeSeq";
  row[21] = "SubmissionId";
  row[22] = "Status";
  row[23] = "Complete";
  return row;
}

function book() {
  const q = questions("L3", 6).concat(questions("L1", 15).slice(1));
  return makeBook([
    ["Students", [
      ["Username", "Email", "Password", "L1", "L2", "L3", "L4", "L5", "L6", "CycleL1", "CycleL2", "CycleL3", "CycleL4", "CycleL5", "CycleL6"],
      ["ada", "ada@example.edu", "secret", 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
      ["bee", "bee@example.edu", "other", 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
    ]],
    ["Questions", q],
    ["Releases", [["TestId", "Strand", "Title", "OpenAt", "CloseAt", "Manual", "MaxTries", "TimeLimitSec"]]],
    ["Attempts", [["Username", "TestId", "Cycle", "SubmissionId", "StartedAt", "TimeLimitSec", "MaxTriesSnapshot", "QuestionFingerprint", "CorrectSnapshot", "Status", "QuestionsSnapshot"]]],
    ["Results", [legacyResult()]],
    ["Audit", [["TimestampHST", "Actor", "Action", "Detail"]]],
    ["Programs", [["ProgramId", "ProgramName", "Status", "StartAt", "EndAt", "CreatedAtHST", "CreatedBy", "UpdatedAtHST", "UpdatedBy"]]],
    ["ProgramStudents", [["ProgramId", "Username", "Active", "AssignedAtHST", "AssignedBy"]]],
    ["ProgramTests", [["ProgramId", "TestId", "Enabled", "SortOrder", "Manual", "OpenAt", "CloseAt", "MaxTries", "TimeLimitSec", "UpdatedAtHST", "UpdatedBy"]]],
    ["ProgramStudentState", [["ProgramId", "Username", "TestId", "Cycle", "SitCache", "UpdatedAtHST", "UpdatedBy"]]],
  ]);
}

function payload(code: ReturnType<typeof loadCode>, value: unknown): Record<string, unknown> {
  return (code as unknown as { json: (v: { getContent?: () => string }) => Record<string, unknown> }).json(value as { getContent?: () => string });
}

describe("Apps Script dashboard contract", () => {
  it("runs the two-program synthetic operating flow on the legacy results shape", () => {
    const live = book();
    const code = loadCode(live) as unknown as Record<string, (...args: unknown[]) => { getContent?: () => string }>;
    const batches = () => (code.batchCounter as unknown as { n: number }).n;

    const denied = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({ accessToken: "viewer-token", command: "ping" }));
    expect(denied.ok).toBe(false);
    const expired = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({ accessToken: "expired-token", command: "ping" }));
    expect(expired.ok).toBe(false);
    const ping = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({ accessToken: "editor-token", command: "ping" }));
    expect(ping).toMatchObject({ ok: true, actor: "editor@example.edu", canEdit: true });

    const failBook = book();
    const failCode = loadCode(failBook) as unknown as { commandPost_: (b: unknown) => { getContent?: () => string } };
    const failedLaunch = payload(failCode as unknown as ReturnType<typeof loadCode>, failCode.commandPost_({
      accessToken: "editor-failbatch",
      mutationId: "fail-1",
      command: "launch_program",
      program: { programId: "program-a", programName: "Program A", status: "ACTIVE" },
      students: [{ username: "ada" }, { username: "bee" }],
      tests: [{ testId: "SCI-CS", phase: "SINGLE", sortOrder: 1, manual: "UNSET", maxTries: 2, timeLimitSec: 30 }],
    }));
    expect(failedLaunch.ok).toBe(false);
    expect(failBook.getSheetByName("Programs")?.grid.length).toBe(1);
    const noScope = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-noscope",
      mutationId: "noscope-1",
      command: "launch_program",
      program: { programId: "program-a", programName: "Program A", status: "ACTIVE" },
      students: [{ username: "ada" }, { username: "bee" }],
      tests: [{ testId: "SCI-CS", phase: "SINGLE", maxTries: 2, timeLimitSec: 0 }],
    }));
    expect(noScope.ok).toBe(false);
    expect(live.getSheetByName("Programs")?.grid.length).toBe(1);
    void batches;

    const launch = (id: string, name: string, tests: unknown[], students: { username: string }[]) => payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: `launch-${id}`,
      command: "launch_program",
      program: { programId: id, programName: name, status: "ACTIVE" },
      students,
      tests,
    }));
    expect(launch("program-a", "Program A", [
      { testId: "SCI-CS", phase: "PRE", sortOrder: 1, manual: "UNSET", maxTries: 2, timeLimitSec: 30 },
      { testId: "SCI-CS", phase: "POST", sortOrder: 2, manual: "UNSET", maxTries: 2, timeLimitSec: 0 },
    ], [{ username: "ada" }]).ok).toBe(true);
    expect(launch("program-b", "Program B", [
      { testId: "SCI-SOIL", phase: "SINGLE", sortOrder: 1, manual: "AUTO", openAt: "2099-01-01T00:00:00-10:00", closeAt: "", maxTries: 1, timeLimitSec: 0 },
    ], [{ username: "bee" }]).ok).toBe(true);
    const duplicate = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "launch-program-a-again",
      command: "launch_program",
      program: { programId: "program-a", programName: "Program A", status: "ACTIVE" },
      students: [{ username: "ada" }],
      tests: [{ testId: "SCI-CS", phase: "PRE", sortOrder: 1, manual: "UNSET", maxTries: 2, timeLimitSec: 30 }],
    }));
    expect(duplicate.ok).toBe(false);
    expect(duplicate.error).toBe("stale");

    const replay = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "launch-program-a",
      command: "launch_program",
      program: { programId: "program-a", programName: "Duplicate", status: "ACTIVE" },
      students: [{ username: "ada" }, { username: "bee" }],
      tests: [{ testId: "SCI-CS", phase: "PRE", maxTries: 2, timeLimitSec: 30 }],
    }));
    expect(replay.replayed).toBe(true);
    expect(live.getSheetByName("Programs")?.grid.filter((row) => row[0] === "program-a").length).toBe(1);

    const started = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-a", "PRE"));
    expect(started.ok).toBe(true);
    expect(started.submissionId).toBeTruthy();
    expect(started).not.toHaveProperty("score");
    const submissionId = String(started.submissionId);
    const beforeClose = (code.batchCounter as unknown as { n: number }).n;

    const closed = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "close-pre",
      command: "save_release",
      programId: "program-a",
      testId: "SCI-CS",
      phase: "PRE",
      manual: "CLOSED",
      openAt: "",
      closeAt: "",
      maxTries: 2,
      timeLimitSec: 30,
      expected: { manual: "UNSET", openAt: "", closeAt: "", maxTries: "2", timeLimitSec: "30" },
    }));
    expect(closed.ok).toBe(true);

    const resumed = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-a", "PRE"));
    expect(resumed.submissionId).toBe(submissionId);
    expect((resumed.questions as unknown[]).length).toBe(6);

    for (const row of live.getSheetByName("Questions")?.grid || []) {
      if (row[0] === "L3") row[9] = "B";
    }
    const answers: Record<string, string> = {};
    for (let i = 1; i <= 6; i++) answers[String(i)] = "A";
    const submitted = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("ada", "secret", "SCI-CS", answers, submissionId, "program-a", "PRE"));
    expect(submitted.ok).toBe(true);
    expect(submitted.complete).toBe(true);
    expect(submitted).not.toHaveProperty("score");
    const afterSubmit = (code.batchCounter as unknown as { n: number }).n;
    expect(afterSubmit).toBe(beforeClose + 2);

    const again = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("ada", "secret", "SCI-CS", answers, submissionId, "program-a", "PRE"));
    expect(again.ok).toBe(true);
    expect((code.batchCounter as unknown as { n: number }).n).toBe(afterSubmit);
    const results = live.getSheetByName("Results")?.grid || [];
    const matches = results.filter((row) => row.join(" ").includes(submissionId));
    expect(matches.length).toBe(1);
    expect(results[0][1]).toBe("old.student");
    expect(results[0][4]).toBe("4/5");
    const saved = matches[0];
    expect(saved[1]).toBe("ada");
    expect(saved[2]).toBe("SCI-CS");
    expect(saved[4]).toBe("6/6");
    const jsonCol = results[0].findIndex((cell) => cell === "AnswersJson");
    expect(JSON.parse(saved[jsonCol])).toEqual(["A", "A", "A", "A", "A", "A"]);
    expect(saved[results[0].findIndex((cell) => cell === "ProgramId")]).toBe("program-a");
    expect(saved[results[0].findIndex((cell) => cell === "Phase")]).toBe("PRE");

    const foreign = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("bee", "other", "SCI-CS", answers, submissionId, "program-a", "PRE"));
    expect(foreign.error).toBe("not_in_program");
    expect(results.filter((row) => row.join(" ").includes(submissionId)).length).toBe(1);
    const otherProgram = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("ada", "secret", "SCI-CS", answers, submissionId, "program-b", "SINGLE"));
    expect(otherProgram.error).toBe("not_in_program");

    const postStart = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-a", "POST"));
    expect(postStart.ok).toBe(true);
    expect(postStart.submissionId).not.toBe(submissionId);
    const badChoice = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("ada", "secret", "SCI-CS", { 1: "Z" }, postStart.submissionId, "program-a", "POST"));
    expect(badChoice.error).toBe("invalid_choice");
    expect((live.getSheetByName("Results")?.grid || []).filter((row) => row.join(" ").includes(String(postStart.submissionId))).length).toBe(0);

    const soil = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-SOIL", "program-b", "SINGLE"));
    expect(soil.error).toBe("not_released");
    const adaOnBeeProgram = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-SOIL", "program-b", "SINGLE"));
    expect(adaOnBeeProgram.error).toBe("not_in_program");

    const resetA = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "reset-a",
      command: "reset_cycle",
      programId: "program-a",
      username: "ada",
      testId: "SCI-CS",
      phase: "PRE",
      expectedCycle: 1,
    }));
    expect(resetA.ok).toBe(true);
    const state = live.getSheetByName("ProgramStudentState")?.grid || [];
    const pre = state.find((row) => row[0] === "program-a" && row[2] === "SCI-CS" && row[7] === "PRE");
    const post = state.find((row) => row[0] === "program-a" && row[2] === "SCI-CS" && row[7] === "POST");
    const soilState = state.find((row) => row[0] === "program-b");
    expect(pre?.[3]).toBe("2");
    expect(post?.[3]).toBe("1");
    expect(soilState?.[3]).toBe("1");
    expect(results.filter((row) => row[1] === "ada" && row.join(" ").includes("PRE")).length).toBe(1);

    const longAnswers: Record<string, string> = {};
    for (let i = 1; i <= 15; i++) longAnswers[String(i)] = i === 2 ? "B" : "A";
    const soilOpen = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "open-soil",
      command: "save_release",
      programId: "program-b",
      testId: "SCI-SOIL",
      phase: "SINGLE",
      manual: "OPEN",
      openAt: "2099-01-01T00:00:00-10:00",
      closeAt: "",
      maxTries: 1,
      timeLimitSec: 0,
      expected: { manual: "AUTO", openAt: "2099-01-01T00:00:00-10:00", closeAt: "", maxTries: "1", timeLimitSec: "0" },
    }));
    expect(soilOpen.ok).toBe(true);
    const soilStart = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-SOIL", "program-b", "SINGLE"));
    expect(soilStart.ok).toBe(true);
    const soilSubmit = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("bee", "other", "SCI-SOIL", longAnswers, soilStart.submissionId, "program-b", "SINGLE"));
    expect(soilSubmit.complete).toBe(true);
    const soilRow = (live.getSheetByName("Results")?.grid || []).find((row) => row.join(" ").includes(String(soilStart.submissionId)));
    expect(soilRow?.[4]).toBe("14/15");
    expect(JSON.parse(String(soilRow?.[jsonCol])).length).toBe(15);
    live.getSheetByName("ProgramStudents")!.appendRow(["program-b", "ada", "TRUE", "", ""]);
    const conflict = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", "program-a"));
    expect(conflict.needProgram).toBe(true);
    expect(conflict.tests).toEqual([]);
    const direct = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-a", "PRE"));
    expect(direct.error).toBe("need_program");

    const fractional = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "fractional",
      command: "launch_program",
      program: { programId: "program-bad", programName: "Bad", status: "ACTIVE" },
      students: [{ username: "ada" }],
      tests: [{ testId: "SCI-CS", phase: "SINGLE", maxTries: 1.5, timeLimitSec: 0 }],
    }));
    expect(fractional.ok).toBe(false);
    const alias = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "alias",
      command: "launch_program",
      program: { programId: "program-alias", programName: "Alias", status: "ACTIVE" },
      students: [{ username: "ada" }],
      tests: [
        { testId: "SCI-CS", phase: "SINGLE", maxTries: 1, timeLimitSec: 0 },
        { testId: "L3", phase: "SINGLE", maxTries: 1, timeLimitSec: 0 },
      ],
    }));
    expect(alias.ok).toBe(false);
    expect(live.getSheetByName("Programs")?.grid.some((row) => row[0] === "program-bad" || row[0] === "program-alias")).toBe(false);
    const draft = payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_({
      accessToken: "editor-token",
      mutationId: "draft-1",
      command: "launch_program",
      program: { programId: "program-draft", programName: "Draft", status: "DRAFT" },
      students: [{ username: "bee" }],
      tests: [{ testId: "SCI-HEALTH", phase: "SINGLE", maxTries: 1, timeLimitSec: 0 }],
    }));
    expect(draft.ok).toBe(true);
    const hidden = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-HEALTH", "program-draft", "SINGLE"));
    expect(hidden.error).toBe("not_in_program");
    const pinned = (live.getSheetByName("Attempts")?.grid || []).find((row) => row.join(" ").includes(submissionId));
    expect(pinned?.[5]).toBe("30");
  });

  it("records lesson support without using an attempt", () => {
    const live = book();
    live.getSheetByName("Programs")!.appendRow(["teach-cs", "Teach CS", "ACTIVE", "", "", "", "", "", ""]);
    live.getSheetByName("ProgramStudents")!.appendRow(["teach-cs", "ada", "TRUE", "", ""]);
    const links = live.insertSheet("ProgramLessons");
    links.appendRow(["ProgramId", "LessonId", "Enabled", "SortOrder", "LessonVersion", "OpenAt", "CloseAt", "UpdatedAtHST", "UpdatedBy", "RequirePre"]);
    links.appendRow(["teach-cs", "sci-cs@2026-10", "TRUE", "1", "2026-10", "", "", "", "editor", "YES"]);
    const code = loadCode(live) as unknown as {
      lessonProgressPost_: (body: unknown) => { getContent: () => string };
      judgeTeaching_: (lessonId: string, topicId: string, evidence: unknown) => { status: string };
      getTries: (username: string, password: string, programId: string) => { getContent: () => string };
      preSubmitted_: (ss: unknown, programId: string, username: string, testId: string) => boolean;
    };
    expect(code.judgeTeaching_("sci-cs@2026-10", "start", { ready: true }).status).toBe("met");
    expect(code.judgeTeaching_("sci-sust@2026-10", "start", { ready: true }).status).toBe("met");
    expect(code.judgeTeaching_("ment-interviews@2026-10", "start", { ready: true }).status).toBe("met");
    expect(code.judgeTeaching_("ment-interviews@2026-10", "impression", {
      sort: { contact: "do", complete: "do", clarify: "do", health: "skip", example: "do" },
      clothes: "For a lab internship I would wear a collared shirt and closed shoes.",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-interviews@2026-10", "star", {
      situation: "In English class we worked in small groups.",
      task: "Each person had an assigned role.",
      action: "I suggested we each do what we were best at.",
      result: "The group worked together better than before.",
    }).status).toBe("invalid");
    expect(code.judgeTeaching_("ment-interviews@2026-10", "star", {
      situation: "Our science poster was due and nobody had started the chart.",
      task: "I was supposed to finish the chart before lunch.",
      action: "I split the chart into three parts and asked each person to finish one.",
      result: "We turned the poster in on time.",
    }).status).toBe("met");
    const interviewPage = readFileSync("lessons/ment-interviews/content.json", "utf8");
    const interviewReading = readFileSync("lessons/ment-interviews/reading.html", "utf8");
    expect(interviewPage + interviewReading).not.toContain("college classes");
    expect(interviewPage + interviewReading).not.toContain("All of the above");
    expect(interviewPage + interviewReading).not.toContain("unprofessional");
    expect(interviewReading).toContain("empty chair");
    expect(interviewReading).toContain("https://www.eeoc.gov/pre-employment-inquiries-and-medical-questions-examinations");
    expect(interviewReading).toContain("https://www.careeronestop.org/JobSearch/Interview/interview-tips.aspx");
    expect(interviewReading).toContain("https://elevate.iit.edu/star-method/");
    expect(interviewReading).toContain("not fully qualified");
    expect(interviewReading).toContain("body language");
    expect(interviewReading).toContain("behave uprightly");
    expect(interviewReading).toContain("impression.jpg");
    expect(interviewReading).toContain("questions.jpg");
    expect(interviewReading).toContain("draft.jpg");
    expect(interviewReading).toContain("feedback.jpg");
    expect(interviewReading).toContain("wrap.jpg");
    expect(interviewPage).toContain('"type": "piles"');
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", {
      why: "Interview practice can lead to a job or an internship.",
      share: "I would ask my cousin one question and let them try it.",
      culture: "I would read the organization goals and connect a family garden log.",
    }).status).toBe("invalid");
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", {
      why: "Interview practice can lead to a job or an internship.",
      share: "I would ask my cousin one question and let them try it.",
      culture: "I would read the organization goals and connect a family garden log.",
      apply: "I would apply even if I am not fully qualified, and I would say which skill I can learn.",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-interviews@2026-10", "practice", {
      mode: "I am practicing alone",
      spoken: "Accept me because I learned to keep a garden log when the watering got skipped.",
      score: "4",
      note: "My pace was steady and the example was specific.",
      redo: "I slowed the first sentence and kept the garden example.",
      mark: "4",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-interviews@2026-10", "practice", {
      mode: "I have a partner",
      partner_question: "Why should we accept you for this internship?",
      partner_notice: "Your pace was steady and the example fit the lab role.",
      mark: "4",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-card-sort@2026-10", "start", { ready: true }).status).toBe("met");
    expect(code.judgeTeaching_("ment-card-sort@2026-10", "titles", {
      sort: {
        assistant: "high school diploma",
        technician: "associate or bachelor's degree",
        manager: "bachelor's or master's degree",
        professor: "doctorate",
      },
      role: "The konohiki manages land and water in an ahupuaa.",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-card-sort@2026-10", "compare", {
      field: "Astronomy",
      modern: "A modern job is astronomer.",
      traditional: "A traditional role is kilo hoku.",
      change: "Both still watch the sky in the same way.",
    }).status).toBe("invalid");
    expect(code.judgeTeaching_("ment-card-sort@2026-10", "compare", {
      field: "Marine Science",
      modern: "A modern job is a marine biologist who studies reef fish.",
      traditional: "A traditional role is a kiaʻi who watches the same shoreline.",
      change: "The tools changed, but both still observe ocean life.",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-card-sort@2026-10", "research", {
      title: "Marine biologist",
      education: "This job usually needs a bachelor's degree in marine science.",
      pay: "$55,000 to $80,000",
      skills: "You need careful observation and clear notes from the field.",
    }).status).toBe("met");
    const sortPage = readFileSync("lessons/ment-card-sort/content.json", "utf8");
    expect(code.judgeTeaching_("ment-scientist@2026-10", "start", { ready: true }).status).toBe("met");
    expect(code.judgeTeaching_("ment-scientist@2026-10", "work", {
      kind: "Chemistry",
      does: "They watch the lab.",
    }).status).toBe("invalid");
    expect(code.judgeTeaching_("ment-scientist@2026-10", "work", {
      kind: "Chemistry",
      does: "Scientists observe a pattern and collect data before they share it.",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-scientist@2026-10", "admire", {
      who: "Dr. Jane Goodall",
      where: "Beyond Hawaiʻi",
      area: "Ethology",
      fact: "Dr. Jane Goodall observed chimpanzees at Gombe.",
    }).status).toBe("invalid");
    expect(code.judgeTeaching_("ment-scientist@2026-10", "admire", {
      who: "Dr. Cliff Kapono",
      where: "Hawaiʻi",
      area: "Chemistry",
      fact: "He is a chemist from Hilo who also tells stories through film.",
    }).status).toBe("met");
    expect(code.judgeTeaching_("ment-scientist@2026-10", "goals", {
      short: "By the end of the school year I will keep a weekly observation notebook.",
      long: "In college I want a degree that uses careful field observation.",
    }).status).toBe("met");
    const scientistPage = readFileSync("lessons/ment-scientist/content.json", "utf8");
    expect(scientistPage).not.toContain("All of the above");
    expect(scientistPage).not.toContain("Which of the following");
    expect(scientistPage).not.toContain("answer key");
    expect(sortPage).not.toContain("All of the above");
    expect(sortPage).not.toContain("typically requires a PhD");
    expect(sortPage).not.toContain("Which type of job typically requires");
    expect(sortPage).not.toContain("Lapa");
    expect(sortPage).not.toContain("wide variety of knowledge");
    expect(sortPage).not.toContain("PhD");
    const before = live.getSheetByName("Attempts")!.getLastRow();
    const blocked = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "teach-cs",
      lessonId: "sci-cs@2026-10",
      topicId: "start",
      mode: "support",
    }).getContent());
    expect(blocked.error).toBe("pre_required");
    expect(live.getSheetByName("Attempts")!.getLastRow()).toBe(before);
    const results = live.getSheetByName("Results")!;
    results.grid[0][24] = "Phase";
    results.grid[0][25] = "ProgramId";
    const incomplete = new Array(26).fill("");
    incomplete[1] = "ada";
    incomplete[2] = "SCI-CS";
    incomplete[4] = "1/6";
    incomplete[23] = "NO";
    incomplete[24] = "PRE";
    incomplete[25] = "teach-cs";
    results.appendRow(incomplete);
    const exhausted = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "teach-cs",
      lessonId: "sci-cs@2026-10",
      topicId: "start",
      mode: "support",
    }).getContent());
    expect(exhausted.error).toBe("pre_required");
    const unattributed = new Array(26).fill("");
    unattributed[1] = "ada";
    unattributed[2] = "SCI-CS";
    unattributed[4] = "6/6";
    unattributed[23] = "YES";
    unattributed[24] = "PRE";
    unattributed[25] = "";
    results.appendRow(unattributed);
    expect(code.preSubmitted_(live, "teach-cs", "ada", "SCI-CS")).toBe(false);
    expect(code.preSubmitted_(live, "hokulani", "ada", "SCI-CS")).toBe(true);
    const foreignProgram = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "teach-cs",
      lessonId: "sci-cs@2026-10",
      topicId: "start",
      mode: "support",
    }).getContent());
    expect(foreignProgram.error).toBe("pre_required");
    const teachRow = results.grid.find((row) => row[25] === "teach-cs" && row[24] === "PRE");
    expect(teachRow).toBeTruthy();
    teachRow![23] = "YES";
    const opened = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "teach-cs",
      lessonId: "sci-cs@2026-10",
      topicId: "start",
      mode: "support",
    }).getContent());
    expect(opened.ok).toBe(true);
    links.getRange(2, 10).setValue("NO");
    const saved = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "teach-cs",
      lessonId: "sci-cs@2026-10",
      topicId: "start",
      mode: "support",
    }).getContent());
    expect(saved.ok).toBe(true);
    expect(saved.support).toBe(true);
    expect(live.getSheetByName("Attempts")!.getLastRow()).toBe(before);
    const progress = live.getSheetByName("LessonProgress")!.grid;
    expect(progress.some((row) => row[5] === "support" && row[7] === "YES")).toBe(true);
    const listed = JSON.parse(code.getTries("ada", "secret", "teach-cs").getContent());
    expect(listed.lessons[0].lessonId).toBe("sci-cs@2026-10");
    expect(listed.lessons[0].progress.done).toBe(0);
    expect(listed.lessons[0].pre.linked).toBe(true);
    expect(listed.tests).toEqual([]);
  });

  it("does not treat preview or a teaching row as a second cohort", () => {
    const live = book();
    live.getSheetByName("Programs")!.appendRow(["preview", "Preview", "ACTIVE", "", "", "", "", "", ""]);
    live.getSheetByName("Programs")!.appendRow(["teach-cs", "Teaching Computer Science", "ACTIVE", "", "", "", "", "", ""]);
    live.getSheetByName("Programs")!.appendRow(["spring", "Spring Interns", "ACTIVE", "", "", "", "", "", ""]);
    live.getSheetByName("ProgramStudents")!.appendRow(["preview", "ada", "TRUE", "", ""]);
    live.getSheetByName("ProgramStudents")!.appendRow(["teach-cs", "ada", "TRUE", "", ""]);
    const code = loadCode(live) as unknown as {
      getTries: (username: string, password: string, programId: string) => { getContent: () => string };
    };
    const slices = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", ""));
    expect(slices.needProgram).toBe(true);
    expect(slices.programs).toEqual(["preview", "teach-cs"]);
    const science = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", "teach-cs"));
    expect(science.programId).toBe("teach-cs");
    expect(science.needProgram).toBeUndefined();
    live.getSheetByName("ProgramStudents")!.appendRow(["spring", "ada", "TRUE", "", ""]);
    live.getSheetByName("ProgramStudents")!.appendRow(["summer", "ada", "TRUE", "", ""]);
    live.getSheetByName("Programs")!.appendRow(["summer", "Summer 1", "ACTIVE", "", "", "", "", "", ""]);
    const twoCohorts = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", "spring"));
    expect(twoCohorts.needProgram).toBe(true);
    expect(twoCohorts.programId).toBeUndefined();
  });

  it("mocks UrlFetchApp for wrap apply pass, retry, timeout, and malformed JSON", () => {
    const live = book();
    live.getSheetByName("Programs")!.appendRow(["preview", "Preview", "ACTIVE", "", "", "", "", "", ""]);
    live.getSheetByName("ProgramStudents")!.appendRow(["preview", "ada", "TRUE", "", ""]);
    const links = live.insertSheet("ProgramLessons");
    links.appendRow(["ProgramId", "LessonId", "Enabled", "SortOrder", "LessonVersion", "OpenAt", "CloseAt", "UpdatedAtHST", "UpdatedBy", "RequirePre"]);
    links.appendRow(["preview", "ment-interviews@2026-10", "TRUE", "1", "2026-10", "", "", "", "editor", "NO"]);
    const code = loadCode(live) as unknown as {
      judgeTeaching_: (lessonId: string, topicId: string, evidence: unknown) => { status: string; reason: string; feedback?: string };
      lessonProgressPost_: (body: unknown) => { getContent: () => string };
      regradeAiUnavailable_: () => void;
      getTries: (username: string, password: string, programId: string) => { getContent: () => string };
      UrlFetchApp: { fetch: (url: string, opts?: unknown) => { getResponseCode: () => number; getContentText: () => string } };
    };
    const evidence = {
      why: "Interview practice can lead to a job or an internship.",
      share: "I would ask my cousin one question and let them try it.",
      culture: "I would read the organization goals and connect a family garden log.",
      apply: "I would apply even if I am not fully qualified, and I would say which skill I can learn.",
    };
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", evidence)).toMatchObject({ status: "met", reason: "" });
    code.UrlFetchApp.fetch = (url: string) => {
      if (String(url).indexOf("/grade") >= 0) {
        return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ verdict: "retry", feedback: "Add how you would learn the missing skill." }) };
      }
      return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ status: "ok" }) };
    };
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", evidence)).toMatchObject({
      status: "needs_rubric",
      reason: "retry",
      feedback: "Add how you would learn the missing skill.",
    });
    const retrySaved = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "preview",
      lessonId: "ment-interviews@2026-10",
      topicId: "wrap",
      mode: "attempt",
      evidence,
    }).getContent());
    expect(retrySaved.ok).toBe(true);
    expect(retrySaved.status).toBe("needs_rubric");
    expect(retrySaved.reason).toBe("retry");
    code.UrlFetchApp.fetch = () => {
      throw new Error("timeout");
    };
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", evidence)).toMatchObject({
      status: "needs_rubric",
      reason: "ai_unavailable",
    });
    code.UrlFetchApp.fetch = (url: string) => {
      if (String(url).indexOf("/grade") >= 0) return { getResponseCode: () => 200, getContentText: () => "not-json" };
      return { getResponseCode: () => 200, getContentText: () => "{}" };
    };
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", evidence).reason).toBe("ai_unavailable");
    code.UrlFetchApp.fetch = (url: string) => {
      if (String(url).indexOf("/grade") >= 0) {
        return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ verdict: "maybe", feedback: "nope" }) };
      }
      return { getResponseCode: () => 200, getContentText: () => "{}" };
    };
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", evidence).reason).toBe("ai_unavailable");
    let called = false;
    code.UrlFetchApp.fetch = () => {
      called = true;
      return { getResponseCode: () => 500, getContentText: () => "" };
    };
    expect(code.judgeTeaching_("ment-interviews@2026-10", "wrap", { ...evidence, apply: "too short" }).status).toBe("invalid");
    expect(called).toBe(false);
    code.UrlFetchApp.fetch = () => {
      throw new Error("down");
    };
    const waiting = JSON.parse(code.lessonProgressPost_({
      action: "lesson_progress",
      username: "ada",
      password: "secret",
      programId: "preview",
      lessonId: "ment-interviews@2026-10",
      topicId: "wrap",
      mode: "attempt",
      evidence,
    }).getContent());
    expect(waiting.ok).toBe(true);
    expect(waiting.reason).toBe("ai_unavailable");
    code.UrlFetchApp.fetch = (url: string) => {
      if (String(url).indexOf("/grade") >= 0) {
        return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ verdict: "pass", feedback: "Complete." }) };
      }
      return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ status: "ok" }) };
    };
    code.regradeAiUnavailable_();
    const listed = JSON.parse(code.getTries("ada", "secret", "preview").getContent()) as {
      lessons: { lessonId: string; topics: { id: string; status: string; regraded?: boolean }[] }[];
    };
    const wrap = listed.lessons.find((lesson) => lesson.lessonId === "ment-interviews@2026-10")?.topics.find((topic) => topic.id === "wrap");
    expect(wrap?.status).toBe("met");
    expect(wrap?.regraded).toBe(true);
  });
});

describe("release windows", () => {
  it("keeps one student's makeup open after cohort close, including clear, phase, legacy, and submit", () => {
    const live = book();
    const code = loadCode(live) as unknown as Record<string, (...args: unknown[]) => { getContent?: () => string }>;
    const call = (body: Record<string, unknown>) => payload(code as unknown as ReturnType<typeof loadCode>, code.commandPost_(body));
    const editor = (body: Record<string, unknown>) => call({ accessToken: "editor-token", ...body });
    const older = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
    const past = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const duePast = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const future = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    const blank = { openAt: "", dueAt: "", closeAt: "" };

    expect(editor({
      mutationId: "launch-windows",
      command: "launch_program",
      program: { programId: "program-w", programName: "Window Cohort", status: "ACTIVE" },
      students: [{ username: "ada" }, { username: "bee" }],
      tests: [
        { testId: "SCI-CS", phase: "PRE", sortOrder: 1, manual: "AUTO", openAt: older, closeAt: past, maxTries: 2, timeLimitSec: 0 },
        { testId: "SCI-CS", phase: "POST", sortOrder: 2, manual: "AUTO", openAt: older, closeAt: past, maxTries: 2, timeLimitSec: 0 },
        { testId: "SCI-SOIL", phase: "PRE", sortOrder: 3, manual: "UNSET", openAt: older, closeAt: past, maxTries: 2, timeLimitSec: 0 },
        { testId: "SCI-SOIL", phase: "POST", sortOrder: 4, manual: "AUTO", openAt: older, closeAt: past, maxTries: 2, timeLimitSec: 0 },
      ],
    }).ok).toBe(true);

    const members = live.getSheetByName("ProgramStudents");
    if (!members) throw new Error("missing members");
    members.grid[0][5] = "SectionId";
    for (const row of members.grid.slice(1)) {
      if (row[0] === "program-w") row[5] = "section-a";
    }

    const legacyOpen = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-SOIL", "program-w", "PRE"));
    expect(legacyOpen.ok).toBe(true);
    expect(legacyOpen).not.toHaveProperty("score");
    const legacyClosed = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-SOIL", "program-w", "POST"));
    expect(legacyClosed.error).toBe("not_released");
    expect(live.getSheetByName("ReleaseOverrides")).toBeNull();

    const viewer = call({
      accessToken: "viewer-token",
      mutationId: "deny-window",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
      openAt: older,
      dueAt: duePast,
      closeAt: future,
      expected: blank,
    });
    expect(viewer.error).toBe("not_allowed");
    const studentWrite = payload(code as unknown as ReturnType<typeof loadCode>, code.doPost({
      postData: { contents: JSON.stringify({ action: "save_release", username: "ada", password: "secret", openAt: future, programId: "program-w" }) },
    }));
    expect(studentWrite.error).toBe("unknown_action");
    expect(live.getSheetByName("ReleaseOverrides")).toBeNull();

    const attemptsBefore = (live.getSheetByName("Attempts")?.grid || []).length;
    const saved = editor({
      mutationId: "ada-pre-window",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
      openAt: older,
      dueAt: duePast,
      closeAt: future,
      expected: blank,
    });
    expect(saved.ok).toBe(true);
    expect((live.getSheetByName("Attempts")?.grid || []).length).toBe(attemptsBefore);
    const cohortRow = (live.getSheetByName("ProgramTests")?.grid || []).find((row) => row[0] === "program-w" && row[1] === "SCI-CS" && row.includes("PRE"));
    expect(cohortRow?.[4]).toBe("AUTO");
    expect(cohortRow?.[6]).toBe(past);
    expect(cohortRow?.[7]).toBe("2");

    const stale = editor({
      mutationId: "ada-pre-stale",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
      openAt: older,
      dueAt: "",
      closeAt: future,
      expected: blank,
    });
    expect(stale.error).toBe("stale");

    const readAda = editor({
      mutationId: "read-ada-pre",
      command: "read_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
    });
    expect(readAda.ok).toBe(true);
    const adaView = readAda.result as {
      sectionId: string;
      student: { openAt: string; dueAt: string; closeAt: string } | null;
      effective: { source: string; openAt: string; dueAt: string; closeAt: string; allowsStart: boolean; pastDue: boolean };
    };
    expect(adaView.sectionId).toBe("section-a");
    expect(adaView.student).toMatchObject({ openAt: older, dueAt: duePast, closeAt: future });
    expect(adaView.effective).toMatchObject({ source: "student", openAt: older, dueAt: duePast, closeAt: future, allowsStart: true, pastDue: true });

    const readPost = editor({
      mutationId: "read-ada-post",
      command: "read_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "POST",
      username: "ada",
    });
    expect((readPost.result as { student: unknown; effective: { allowsStart: boolean } }).student).toBeNull();
    expect((readPost.result as { effective: { allowsStart: boolean } }).effective.allowsStart).toBe(false);

    const listedAda = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", "program-w"));
    const listedBee = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("bee", "other", "program-w"));
    const preOf = (body: Record<string, unknown>, phase: string) =>
      (body.tests as Array<Record<string, unknown>>).find((row) => row.testId === "SCI-CS" && row.phase === phase);
    expect(preOf(listedAda, "PRE")).toMatchObject({ state: "open", pastDue: true, windowSource: "student" });
    expect(preOf(listedAda, "POST")).toMatchObject({ state: "locked", windowSource: "cohort" });
    expect(preOf(listedBee, "PRE")).toMatchObject({ state: "locked", windowSource: "cohort" });

    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-CS", "program-w", "PRE")).error).toBe("not_released");
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.submit("bee", "other", "SCI-CS", { 1: "A" }, "", "program-w", "PRE")).error).toBe("not_released");
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "POST")).error).toBe("not_released");

    expect(editor({
      mutationId: "bee-post-window",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "POST",
      username: "bee",
      openAt: older,
      dueAt: "",
      closeAt: future,
      expected: blank,
    }).ok).toBe(true);
    const beePost = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-CS", "program-w", "POST"));
    expect(beePost.ok).toBe(true);
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-CS", "program-w", "PRE")).error).toBe("not_released");
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "POST")).error).toBe("not_released");
    expect(editor({
      mutationId: "clear-bee-post",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "POST",
      username: "bee",
      clear: true,
      expected: { openAt: older, dueAt: "", closeAt: future },
    }).ok).toBe(true);
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "POST")).error).toBe("not_released");

    const closedFlag = editor({
      mutationId: "cohort-manual-closed",
      command: "save_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      manual: "CLOSED",
      openAt: older,
      closeAt: past,
      maxTries: 2,
      timeLimitSec: 0,
      expected: { manual: "AUTO", openAt: older, closeAt: past, maxTries: "2", timeLimitSec: "0" },
    });
    expect(closedFlag.ok).toBe(true);
    const duringClose = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", "program-w"));
    const duringBee = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("bee", "other", "program-w"));
    expect(preOf(duringClose, "PRE")).toMatchObject({ state: "open", windowSource: "student" });
    expect(preOf(duringBee, "PRE")).toMatchObject({ state: "locked" });
    const adaWhileClosed = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "PRE"));
    expect(adaWhileClosed.ok).toBe(true);
    expect(adaWhileClosed).not.toHaveProperty("score");
    expect(JSON.stringify(adaWhileClosed)).not.toMatch(/"correct"/);
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-CS", "program-w", "PRE")).error).toBe("not_released");
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.submit("bee", "other", "SCI-CS", { 1: "A" }, "", "program-w", "PRE")).error).toBe("not_released");
    expect(editor({
      mutationId: "cohort-manual-auto",
      command: "save_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      manual: "AUTO",
      openAt: older,
      closeAt: past,
      maxTries: 2,
      timeLimitSec: 0,
      expected: { manual: "CLOSED", openAt: older, closeAt: past, maxTries: "2", timeLimitSec: "0" },
    }).ok).toBe(true);

    expect(editor({
      mutationId: "clear-ada-pre",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
      clear: true,
      expected: { openAt: older, dueAt: duePast, closeAt: future },
    }).ok).toBe(true);
    expect((editor({
      mutationId: "read-ada-cleared",
      command: "read_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
    }).result as { student: unknown; effective: { source: string; allowsStart: boolean } }).effective).toMatchObject({ source: "cohort", allowsStart: false });

    expect(editor({
      mutationId: "section-open",
      command: "save_release",
      scope: "section",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      sectionId: "section-a",
      openAt: older,
      dueAt: future,
      closeAt: future,
      expected: blank,
    }).ok).toBe(true);
    const sectionAda = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", "program-w"));
    const sectionBee = payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("bee", "other", "program-w"));
    expect(preOf(sectionAda, "PRE")).toMatchObject({ state: "open", windowSource: "section", pastDue: false });
    expect(preOf(sectionBee, "PRE")).toMatchObject({ state: "open", windowSource: "section" });
    expect(preOf(sectionAda, "POST")?.state).toBe("locked");

    expect(editor({
      mutationId: "bee-closed-override",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "bee",
      openAt: older,
      dueAt: "",
      closeAt: past,
      expected: blank,
    }).ok).toBe(true);
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-CS", "program-w", "PRE")).error).toBe("not_released");
    expect(preOf(payload(code as unknown as ReturnType<typeof loadCode>, code.getTries("ada", "secret", "program-w")), "PRE")?.state).toBe("open");
    expect(editor({
      mutationId: "clear-bee-pre",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "bee",
      clear: true,
      expected: { openAt: older, dueAt: "", closeAt: past },
    }).ok).toBe(true);
    expect((editor({
      mutationId: "read-bee-section",
      command: "read_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "bee",
    }).result as { student: unknown; section: { closeAt: string } | null; effective: { source: string } })).toMatchObject({
      student: null,
      effective: { source: "section" },
    });
    expect(editor({
      mutationId: "clear-section",
      command: "save_release",
      scope: "section",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      sectionId: "section-a",
      clear: true,
      expected: { openAt: older, dueAt: future, closeAt: future },
    }).ok).toBe(true);
    expect((editor({
      mutationId: "read-ada-cohort-again",
      command: "read_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
    }).result as { effective: { source: string; allowsStart: boolean } }).effective).toMatchObject({ source: "cohort", allowsStart: false });

    expect(editor({
      mutationId: "ada-pre-again",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
      openAt: older,
      dueAt: "",
      closeAt: future,
      expected: blank,
    }).ok).toBe(true);
    const started = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "PRE"));
    expect(started.ok).toBe(true);
    const questions = started.questions as Array<Record<string, unknown>>;
    expect(questions.length).toBeGreaterThan(0);
    expect(Object.keys(questions[0]).sort()).toEqual(["num", "options", "question"]);
    expect(JSON.stringify(started)).not.toMatch(/"correct"/);
    const firstId = String(started.submissionId);
    const answers: Record<string, string> = {};
    questions.forEach((item) => { answers[String(item.num)] = "A"; });
    const submitted = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("ada", "secret", "SCI-CS", answers, firstId, "program-w", "PRE"));
    expect(submitted.ok).toBe(true);
    expect(submitted).not.toHaveProperty("score");
    const second = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "PRE"));
    expect(second.ok).toBe(true);
    const secondId = String(second.submissionId);
    expect(secondId).not.toBe(firstId);
    expect(editor({
      mutationId: "clear-ada-inflight",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
      clear: true,
      expected: { openAt: older, dueAt: "", closeAt: future },
    }).ok).toBe(true);
    const resumed = payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "PRE"));
    expect(resumed.submissionId).toBe(secondId);
    const finished = payload(code as unknown as ReturnType<typeof loadCode>, code.submit("ada", "secret", "SCI-CS", answers, secondId, "program-w", "PRE"));
    expect(finished.ok).toBe(true);
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "PRE")).error).toBe("not_released");
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.submit("ada", "secret", "SCI-CS", answers, "missing-id", "program-w", "PRE")).error).toBe("not_released");
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("bee", "other", "SCI-CS", "program-w", "PRE")).error).toBe("not_released");

    expect(editor({
      mutationId: "ada-pre-limit",
      command: "save_release",
      scope: "student",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "ada",
      openAt: older,
      dueAt: "",
      closeAt: future,
      expected: blank,
    }).ok).toBe(true);
    expect(payload(code as unknown as ReturnType<typeof loadCode>, code.authAndLoad("ada", "secret", "SCI-CS", "program-w", "PRE")).error).toBe("max_attempts_reached");
    expect(cohortRow?.[7]).toBe("2");
    const adaResults = (live.getSheetByName("Results")?.grid || []).filter((row) => row.join(" ").includes(firstId) || row.join(" ").includes(secondId));
    expect(adaResults).toHaveLength(2);

    expect(editor({
      mutationId: "post-due-independent",
      command: "save_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "POST",
      manual: "AUTO",
      openAt: older,
      dueAt: duePast,
      closeAt: future,
      maxTries: 2,
      timeLimitSec: 0,
      expected: { manual: "AUTO", openAt: older, dueAt: "", closeAt: past, maxTries: "2", timeLimitSec: "0" },
    }).ok).toBe(true);
    const dueRead = editor({
      mutationId: "read-post-due",
      command: "read_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "POST",
      username: "ada",
    });
    expect((dueRead.result as { cohort: { dueAt: string }; effective: { pastDue: boolean; allowsStart: boolean; source: string } }).cohort.dueAt).toBe(duePast);
    expect((dueRead.result as { effective: { pastDue: boolean; allowsStart: boolean; source: string } }).effective).toMatchObject({
      source: "cohort",
      pastDue: true,
      allowsStart: true,
    });
    const preStill = editor({
      mutationId: "read-pre-after-post-due",
      command: "read_release",
      programId: "program-w",
      testId: "SCI-CS",
      phase: "PRE",
      username: "bee",
    });
    expect((preStill.result as { effective: { allowsStart: boolean } }).effective.allowsStart).toBe(false);
  });
});
