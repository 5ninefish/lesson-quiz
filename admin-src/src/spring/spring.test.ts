/**
 * @vitest-environment jsdom
 */
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { loadContract } from "../../../lessons/spring-2027/staff-preview.mjs";
import {
  PREVIEW_STORAGE_KEY,
  SPRING_OUTLINE,
  activityCanOpen,
  withSpringSchedule,
  applyRecordedAttempts,
  buildStaffPreview,
  lessonHrefForOrigin,
  mergeCourse,
  shouldPostWalkthroughLogin,
  otherAssignedTests,
  pairedChange,
  readPreviewPayload,
  springAssessmentRows,
  walkthroughDemoFromProbe,
  walkthroughLoginDisposition,
  walkthroughRelease,
} from "../../../lessons/spring-2027/course.mjs";
import { applySpringWalkthrough, applyWalkthroughRecords, SPRING_INSTRUCTOR_LESSONS, WALKTHROUGH_PROGRAM_ID } from "./walkthrough";
import { renderLessons } from "../ui/lessons";
import { renderOverview } from "../ui/overview";
import { summarizeProgram } from "../programs/summaries";
import { renderReleases } from "../ui/releases";

import { observedWorkbook } from "../fixtures/observed";
import { buildSnapshot } from "../workbook/snapshot";
import {
  ACTION_LINE_ID,
  ANSWER_B,
  RESULT_LINE_ID,
  ROLES,
  STAGES,
  SUPPLIED_CASE,
  TOPIC_IDS,
  TRANSCRIPT,
  blankLab,
  handoff,
  labComplete,
  revisionHighlight,
  roleArt,
  startClock,
  tick,
  transcriptVtt,
  validate,
} from "../../../lessons/ment-interviews/skills-model.mjs";
import { mount } from "../../../lessons/ment-interviews/skills-app.mjs";
import { PACKS, packPresentation } from "../../../lessons/spring-2027/packs.mjs";

const NO_ASSESSMENT = ["01", "02", "06", "09", "10", "11", "13"];

describe("spring course outline", () => {
  it("keeps one outline, staff forms on both phases, and no assessment where none exists", () => {
    expect(SPRING_OUTLINE).toHaveLength(17);
    expect(NO_ASSESSMENT.map((number) => SPRING_OUTLINE.find((row) => row.number === number)?.assessmentId)).toEqual(NO_ASSESSMENT.map(() => ""));
    const interviews = {
      lessonId: "ment-interviews@2026-10",
      availability: "open",
      requirePre: true,
      url: "https://5ninefish.github.io/lesson-quiz/lessons/ment-interviews/",
      progress: { done: 3, total: 8 },
      topics: [
        { id: "start", title: "Start", status: "met" },
        { id: "impression", title: "First impression", status: "met" },
        { id: "questions", title: "Questions", status: "met" },
        { id: "star", title: "STAR", status: "" },
      ],
      pre: { linked: true, testId: "MENT-INT", phase: "PRE", state: "open", tries: 1, maxTries: 2, submitted: true },
      post: { linked: true, testId: "MENT-INT", phase: "POST", state: "locked", tries: 0, maxTries: 2, submitted: false },
    };
    const cardSort = {
      lessonId: "ment-card-sort@2026-10",
      availability: "locked",
      url: "https://5ninefish.github.io/lesson-quiz/lessons/ment-card-sort/",
      topics: [{ id: "start", status: "met" }],
      progress: { done: 1, total: 8 },
    };
    const science = { lessonId: "sci-cs@2026-10", title: "Computer Science", availability: "open", url: "https://5ninefish.github.io/lesson-quiz/lessons/sci-cs/", topics: [], progress: { done: 2, total: 8 } };
    const merged = mergeCourse(SPRING_OUTLINE, [interviews, cardSort, science], [
      { testId: "SCI-CS", phase: "SINGLE", state: "open" },
    ]);
    const row = merged.find((item: any) => item.number === "05");
    expect(row?.topics.map((topic: any) => topic.status)).toEqual(["met", "met", "met", ""]);
    expect(row?.pre.testId).toBe("MENT-INT");
    expect(row?.post.testId).toBe(row?.pre.testId);
    expect(row?.pre.submitted).toBe(true);
    expect(activityCanOpen(row)).toBe(true);
    const sort = merged.find((item: any) => item.number === "08");
    expect(sort?.availability).toBe("locked");
    expect(sort?.topics[0].status).toBe("met");
    expect(activityCanOpen(sort)).toBe(false);
    expect(merged.find((item: any) => item.number === "12")?.availability).toBe("not_assigned");
    const scheduled = withSpringSchedule([], [], "2027-01-16T20:00:00.000Z");
    const visible = mergeCourse(SPRING_OUTLINE, scheduled.lessons, scheduled.tests);
    for (const number of ["05", "08", "12"]) {
      const item = visible.find((row: any) => row.number === number);
      expect(item?.availability).toBe("open");
      expect(item?.lesson?.url).toContain("/lessons/ment-");
      expect(item?.pre.state).toBe("open");
      expect(item?.post.state).toBe("upcoming");
    }
    expect(visible.find((row: any) => row.number === "02")?.availability).toBe("instructor-led");
    expect(visible.find((row: any) => row.number === "01")?.assessmentId).toBe("");
    expect(visible.find((row: any) => row.number === "06")?.pre.state).toBe("no_assessment");
    expect(merged.find((item: any) => item.number === "02")?.availability).toBe("instructor-led");
    expect(merged.find((item: any) => item.number === "04")?.draft).toBe(true);
    expect(merged.find((item: any) => item.number === "05")?.draft).toBe(false);
    expect(merged.find((item: any) => item.number === "02")?.draft).toBe(false);
    const assessed = springAssessmentRows(merged);
    expect(assessed).toHaveLength(20);
    expect(assessed.some((item) => NO_ASSESSMENT.includes(item.number))).toBe(false);
    expect(assessed.filter((item) => item.assessmentId === "MENT-INT").map((item) => item.phase)).toEqual(["PRE", "POST"]);
    expect(otherAssignedTests([{ testId: "SCI-CS", phase: "SINGLE" }, { testId: "MENT-INT", phase: "PRE" }], SPRING_OUTLINE).map((test: any) => test.testId)).toEqual(["SCI-CS"]);
    expect(merged.find((item: any) => item.lessonId === "sci-cs@2026-10")).toBeUndefined();
    const outside = merged;
    void outside;
    expect(science.progress.done).toBe(2);
  });

  it("builds a synthetic preview from the selected cohort release and drops staff-only fields", () => {
    const payload = buildStaffPreview({
      programId: "synth-spring",
      programName: "Synthetic Spring",
      now: "2027-01-20T20:00:00.000Z",
      programLessons: [
        { programId: "synth-spring", lessonId: "ment-interviews@2026-10", enabled: true, openAt: "", closeAt: "", requirePre: false },
        { programId: "synth-spring", lessonId: "ment-card-sort@2026-10", enabled: true, openAt: "", closeAt: "2027-01-01T00:00:00.000Z", requirePre: true },
        { programId: "other-cohort", lessonId: "ment-scientist@2026-10", enabled: true, openAt: "", closeAt: "" },
      ],
      programTests: [
        { programId: "synth-spring", testId: "MENT-INT", phase: "PRE", enabled: true, state: "open", title: "Interviews", maxTries: 2, questions: ["hidden"], correct: "A" },
        { programId: "synth-spring", testId: "MENT-INT", phase: "POST", enabled: true, state: "closed", title: "Interviews", maxTries: 2 },
        { programId: "synth-spring", testId: "SCI-CS", phase: "SINGLE", enabled: true, state: "open", title: "Computer Science", maxTries: 2 },
        { programId: "synth-spring", testId: "COL-APP", phase: "PRE", enabled: false, state: "open", title: "College" },
        { programId: "synth-spring", testId: "MENT-SCI", phase: "PRE", enabled: true, state: "hidden", title: "Scientist" },
      ],
      password: "secret",
      artifact: "private student work",
    });
    expect(PREVIEW_STORAGE_KEY).toBe("hokulani-staff-preview");
    const interviews = payload.lessons.find((lesson: any) => lesson.lessonId === "ment-interviews@2026-10");
    const sort = payload.lessons.find((lesson: any) => lesson.lessonId === "ment-card-sort@2026-10");
    expect(interviews?.availability).toBe("open");
    expect(interviews?.progress).toEqual({ done: 0, total: 8 });
    expect(sort?.availability).toBe("locked");
    expect(payload.lessons.some((lesson: any) => lesson.lessonId === "ment-scientist@2026-10")).toBe(false);
    expect(payload.tests.map((test: any) => test.testId + ":" + test.phase + ":" + test.state)).toEqual([
      "MENT-INT:PRE:open",
      "MENT-INT:POST:locked",
      "SCI-CS:SINGLE:open",
    ]);
    const stored = JSON.stringify({ ...payload, password: "secret", questions: [{ correct: "A" }] });
    const read = readPreviewPayload(stored);
    const text = JSON.stringify(read);
    expect(text).not.toContain("secret");
    expect(text).not.toContain("correct");
    expect(text).not.toContain("artifact");
    expect(text).not.toContain("password");
    expect(pairedChange({ score: 4, total: 10, formId: "MENT-INT" }, { score: 7, total: 10, formId: "MENT-INT" })).toEqual({ delta: 3, total: 10, sameForm: true });
    expect(pairedChange({ score: 4, total: 10, formId: "MENT-INT" }, { score: 7, total: 10, formId: "OTHER" })).toBeNull();
  });
});

describe("spring staff walkthrough", () => {
  it("keeps exam items out of the public pages and sends staff practice through the student app", async () => {
    const payload = walkthroughRelease("2027-01-16T10:00:00.000Z");
    expect(payload.programId).toBe(WALKTHROUGH_PROGRAM_ID);
    expect(payload.lessons).toHaveLength(16);
    expect(payload.lessons.filter((lesson: any) => lesson.availability === "open")).toHaveLength(11);
    expect(payload.lessons.filter((lesson: any) => lesson.availability === "upcoming").map((lesson: any) => lesson.lessonId).sort()).toEqual([
      "spring-internship-intro@2027",
      "spring-needs-team@2027",
      "spring-presentation@2027",
      "spring-required-forms@2027",
      "spring-stem-culture@2027",
    ]);
    const pres = payload.tests.filter((test: any) => test.phase === "PRE");
    const posts = payload.tests.filter((test: any) => test.phase === "POST");
    expect(pres.map((test: any) => test.testId)).toEqual(posts.map((test: any) => test.testId));
    expect(pres).toHaveLength(10);
    expect(pres.every((test: any) => test.state === "open")).toBe(true);
    expect(posts.every((test: any) => test.state === "upcoming")).toBe(true);
    expect(JSON.stringify(payload)).not.toMatch(/correct|password|answer key/i);
    const snap = applySpringWalkthrough(buildSnapshot(observedWorkbook()));
    expect(snap.programs.map((program) => program.programId)).toEqual([WALKTHROUGH_PROGRAM_ID]);
    expect(snap.students.map((student) => student.email)).toEqual([
      "synthetic.student@example.edu",
      "synthetic.two@example.edu",
      "synthetic.three@example.edu",
    ]);
    expect(snap.programTests.filter((test) => test.phase === "PRE" && test.state === "open" && test.stateLabel === "Open")).toHaveLength(10);
    expect(snap.programTests.filter((test) => test.phase === "POST" && test.state === "scheduled" && test.stateLabel === "Upcoming")).toHaveLength(10);
    const summary = summarizeProgram(snap, snap.programs[0]);
    expect(summary.enabledTests).toBe(20);
    expect(summary.openTests).toBe(10);
    expect(summary.scheduledTests).toBe(10);
    expect(snap.results).toEqual([]);
    expect(snap.questions).toEqual([]);
    expect(snap.programLessons.map((row) => row.lessonId)).toEqual(SPRING_INSTRUCTOR_LESSONS.map((pack) => pack.lessonId));
    expect(shouldPostWalkthroughLogin("127.0.0.1")).toBe(true);
    expect(shouldPostWalkthroughLogin("localhost")).toBe(true);
    expect(shouldPostWalkthroughLogin("5ninefish.github.io")).toBe(false);
    expect(walkthroughDemoFromProbe(200, { walkthrough: true }, "random.trycloudflare.com", false)).toBe(true);
    expect(walkthroughDemoFromProbe(404, null, "5ninefish.github.io", false)).toBe(false);
    expect(walkthroughDemoFromProbe(404, null, "127.0.0.1", true)).toBe(false);
    expect(walkthroughDemoFromProbe(200, { walkthrough: false }, "127.0.0.1", false)).toBe(false);
    expect(walkthroughDemoFromProbe(null, null, "127.0.0.1", false)).toBe(true);
    expect(walkthroughDemoFromProbe(null, null, "localhost", false)).toBe(true);
    expect(walkthroughDemoFromProbe(null, null, "random.trycloudflare.com", false)).toBe(false);
    expect(walkthroughDemoFromProbe(null, null, "random.trycloudflare.com", true)).toBe(true);
    expect(walkthroughLoginDisposition(true, "denied")).toBe("stop");
    expect(walkthroughLoginDisposition(true, "unavailable")).toBe("stop");
    expect(walkthroughLoginDisposition(true, "skip")).toBe("stop");
    expect(walkthroughLoginDisposition(true, "ok")).toBe("done");
    expect(walkthroughLoginDisposition(false, "skip")).toBe("production");
    expect(lessonHrefForOrigin("https://5ninefish.github.io/lesson-quiz/lessons/ment-interviews/", false, true)).toBe("lessons/ment-interviews/");
    expect(lessonHrefForOrigin("https://5ninefish.github.io/lesson-quiz/lessons/ment-interviews/", false, false)).toBe("https://5ninefish.github.io/lesson-quiz/lessons/ment-interviews/");
    const page = readFileSync("index.html", "utf8");
    expect(page).toContain("walkthroughDemoFromProbe");
    expect(page).toContain("walkthroughLoginDisposition");
    expect(page).toContain("/staff-private/mode");
    expect(page).not.toContain("if (!loopbackPage()) return 'skip';");
    const loginFn = page.slice(page.indexOf("async function login("), page.indexOf("function logout("));
    const stopAt = loginFn.indexOf("route === 'stop'");
    const apiAt = loginFn.indexOf("await api(");
    expect(stopAt).toBeGreaterThan(-1);
    expect(apiAt).toBeGreaterThan(stopAt);
    expect(loginFn).toContain("if (demo && route === 'production') route = 'stop';");
    const dash = readFileSync("lessons/spring-2027/dashboard.js", "utf8");
    expect(dash).toContain("lessonHrefForOrigin");
    expect(dash).toContain("hokulani-walkthrough-origin");
    expect(dash).toContain("staff-test.html");
    expect(dash).toContain("state.staffPractice");
    expect(dash).not.toContain("state.staffPreview || state.localWalkthrough");
    expect(dash).toContain("Instructor-led");
    expect(dash).toContain("Upcoming");
    expect(dash).toContain("Not in this release");
    const packPage = readFileSync("lessons/spring-2027/pack.js", "utf8");
    expect(packPage).toContain("packPresentation");
    expect(packPage).toContain("This is practice. It is not the official test.");
    expect(packPage).not.toContain("draft-label");
    expect(packPage).not.toContain('"Spring 2027 · " + pack.minutes');
    const staffTest = readFileSync("lessons/spring-2027/staff-test.js", "utf8");
    expect(staffTest).toContain('back.href = (signedIn || onDemo) ? "../../index.html"');
    const childSpecifier = "node:child_process";
    const child = (await import(childSpecifier)) as {
      spawnSync: (
        command: string,
        args: readonly string[],
        options: { encoding: "utf8" },
      ) => { status: number | null; stdout: string };
    };
    const assetProbe = child.spawnSync("python3", ["-c", [
      "import sys",
      "sys.path.insert(0, 'scripts')",
      "import staff_walkthrough as server",
      "checks = [",
      " ('index.html', True),",
      " ('admin-v2/index.html', True),",
      " ('lessons/spring-2027/course.mjs', True),",
      " ('images/cs_q4_code.png', True),",
      " ('.git/HEAD', False),",
      " ('scripts/staff_walkthrough.py', False),",
      " ('admin-src/src/main.ts', False),",
      " ('node_modules/x/package.json', False),",
      " ('admin-v2/assets/app.js.map', False),",
      " ('WALKTHROUGH.md', False),",
      " ('package.json', False),",
      " ('package-lock.json', False),",
      " ('tsconfig.json', False),",
      " ('Start Hokulani Walkthrough.command', False),",
      " ('lessons/../../.git/HEAD', False),",
      " ('lessons/spring-2027/media/note.md', False),",
      "]",
      "bad = [rel for rel, want in checks if server.repo_asset_allowed(rel) != want]",
      "print('ok' if not bad else ','.join(bad))",
    ].join("\n")], { encoding: "utf8" });
    expect(assetProbe.status).toBe(0);
    expect(assetProbe.stdout.trim()).toBe("ok");
    const recorded = applyRecordedAttempts(payload, [
      { lesson: "04", phase: "PRE", correct: 3, total: 8 },
      { lesson: "03", phase: "PRE", correct: 2, total: 5 },
    ]);
    const personal = recorded.lessons.find((lesson: any) => lesson.lessonId === "spring-personal-statement@2027");
    expect(personal.pre.submitted).toBe(true);
    expect(personal.pre.scoreNum).toBe(3);
    expect(personal.post.submitted).toBe(false);
    expect(JSON.stringify(recorded)).not.toMatch(/prompt|choice|key/i);
    const withRecords = applyWalkthroughRecords(snap, [
      { username: "synthetic.student", lesson: "03", phase: "PRE", correct: 2, total: 5, at: "2026-12-01T18:00:00.000Z" },
      { username: "synthetic.student", lesson: "05", phase: "PRE", correct: 4, total: 6, at: "2026-12-02T18:00:00.000Z" },
      { username: "synthetic.two", lesson: "03", phase: "PRE", correct: 1, total: 5, at: "2026-12-03T18:00:00.000Z" },
      { username: "synthetic.student", lesson: "04", phase: "PRE", correct: 3, total: 8, at: "2026-12-13T20:00:00.000Z" },
      { username: "other.person", lesson: "04", phase: "PRE", correct: 1, total: 8, at: "2026-12-13T20:00:00.000Z" },
    ]);
    expect(withRecords.results.map((row) => row.username + ":" + row.testId + ":" + row.phase)).toEqual([
      "synthetic.student:COL-APP:PRE",
      "synthetic.student:MENT-INT:PRE",
      "synthetic.two:COL-APP:PRE",
      "synthetic.student:COL-PS:PRE",
    ]);
    expect(withRecords.results.every((row) => row.answers.length === 0)).toBe(true);
    const studentMissing = withRecords.missing.find((row) => row.username === "synthetic.student");
    const pairs = (studentMissing?.missing || []).map((id, index) => id + ":" + studentMissing?.phases?.[index]);
    expect(pairs).not.toContain("COL-PS:PRE");
    expect(pairs).not.toContain("COL-PS:POST");
    expect(pairs).toContain("COL-PAY:PRE");
    expect(pairs.every((pair) => !pair.endsWith(":POST"))).toBe(true);
    const noneYet = withRecords.missing.find((row) => row.username === "synthetic.three");
    expect(noneYet?.missing).toHaveLength(10);
    expect(noneYet?.phases?.every((phase) => phase === "PRE")).toBe(true);
    const preview = buildStaffPreview({
      programId: WALKTHROUGH_PROGRAM_ID,
      programName: "Spring 2027 staff walkthrough",
      programLessons: snap.programLessons,
      programTests: snap.programTests,
      now: "2027-01-16T10:00:00.000Z",
    });
    expect(preview.lessons.map((lesson: any) => lesson.lessonId)).not.toContain("spring-technology@2027");
    const lessonsMain = document.createElement("div");
    renderLessons(lessonsMain, snap, WALKTHROUGH_PROGRAM_ID, false, () => {}, () => {});
    const lessonTitles = [...lessonsMain.querySelectorAll("#lesson-editor summary")].map((node) => node.textContent);
    expect(lessonTitles).toEqual(SPRING_INSTRUCTOR_LESSONS.map((pack) => pack.title));
    expect(lessonTitles).not.toContain("Computer Science");
    expect(lessonsMain.textContent).toContain("Instructor-led. No self-paced activity and no test.");
    expect(lessonsMain.textContent).toContain("Upcoming");
    expect(lessonsMain.textContent).toContain("Open");
    const releaseMain = document.createElement("div");
    renderReleases(releaseMain, snap, WALKTHROUGH_PROGRAM_ID, false, "walkthrough", () => {});
    expect(releaseMain.textContent).toContain("Technology stays instructor-led");
    expect(releaseMain.textContent).toContain("Upcoming");
    expect((releaseMain.textContent || "").split("Upcoming").length - 1).toBeGreaterThan(9);
    const overviewMain = document.createElement("div");
    renderOverview(overviewMain, withRecords, WALKTHROUGH_PROGRAM_ID, () => {}, () => {}, () => {});
    const options = [...overviewMain.querySelectorAll("#overview-lesson option")].map((node) => node.textContent);
    expect(options).toContain("Technology for Learning and Internship Work");
    expect(options).toContain("Personal Statement");
    expect(options).not.toContain("Computer Science");
    expect(packPresentation(PACKS["04"]).draftLabel).toBe("Draft");
    expect(packPresentation(PACKS["04"]).kicker).toBe("Spring 2027");
    expect(packPresentation(PACKS["01"]).kicker).not.toMatch(/about/i);
    expect(PACKS["01"].topics).toHaveLength(5);
    expect(PACKS["03"].topics).toHaveLength(3);
    expect(PACKS["06"].topics).toHaveLength(5);
    expect(PACKS["13"].topics).toHaveLength(6);
    expect(Object.keys(PACKS).sort()).toEqual(["01","03","04","06","07","09","10","11","13","14","15","16","17"]);
    const packed = JSON.stringify(PACKS);
    expect(packed).not.toMatch(/instructor key/i);
    expect(packed).not.toMatch(/answer key/i);
    const server = readFileSync("scripts/staff_walkthrough.py", "utf8");
        expect(server).toContain('"/staff-private/mode"');
    expect(server).toContain("repo_asset_allowed");
expect(server).not.toMatch(/\["[abcd]"/);
    const staffPage = readFileSync("lessons/spring-2027/staff-test.html", "utf8");
    expect(staffPage).not.toMatch(/<input/i);
  });
});

describe("production sign-in reads the live workbook", () => {
  it("does not start a synthetic session", () => {
    const main = readFileSync("admin-src/src/main.ts", "utf8");
    expect(main).not.toContain("loadSpringWalkthrough");
    expect(main).not.toContain("applySpringWalkthrough");
    expect(main).not.toContain("observedWorkbook");
    expect(main).not.toContain("synthetic.student");
    expect(main).toContain("waitForGoogleSignIn");
    expect(main).toContain("loadRawWorkbook");
  });
});

describe("interview skills practice", () => {
  const t0 = Date.parse("2027-01-21T18:00:00.000Z");

  function saved() {
    let state = startClock(blankLab(50), t0);
    const steps = [
      ["attempt", { roleId: "garden", response: "Rain moved our garden shift indoors and I helped set up.", confidence: 3 }],
      ["compare", { actionLineId: ACTION_LINE_ID, resultLineId: RESULT_LINE_ID, reason: "Answer B names one action and a result I can picture." }],
      ["storyboard", { ...SUPPLIED_CASE, action: "I moved the seed trays inside and labeled them with a teammate.", evidence: "The kits were ready before the group arrived.", usedSupplied: true }],
      ["revise", {
        original: "We helped and it went fine after the rain.",
        selfChecks: { situation: true, task: false, action: false, result: false },
        sampleChecks: { situation: true, task: true, action: true, result: true },
        weakest: "action",
        revised: "I checked the supply cart and set up the tables with a teammate.",
        second: "I checked the supply cart, set up the tables, and the kits were ready.",
      }],
      ["followup", { followupId: "next-time", approachId: "step", response: "Next time I would check a backup room before the shift starts.", reason: "That names a concrete step instead of saying I would try harder." }],
      ["close", {
        finalResponse: "I checked the supply cart and set up the tables with a teammate.",
        reusable: "I checked the supply cart",
        nextSkill: "Practice naming one result after the action.",
        firstResponse: "Rain moved our garden shift indoors and I helped set up.",
      }],
    ];
    for (const [id, patch] of steps) {
      const result = handoff(state, id, patch, t0 + 1000);
      expect(result.ok, result.error).toBe(true);
      state = result.state;
    }
    return state;
  }

  it("saves the six-part fictional practice and keeps the existing topic ids", () => {
    const state = saved();
    expect(labComplete(state)).toBe(true);
    expect(STAGES.map((stage) => stage.topicId)).toEqual(["impression", "questions", "star", "practice", "feedback", "wrap"]);
    expect(TOPIC_IDS.attempt).toBe("impression");
    expect(revisionHighlight(state.stages.revise.revised, state.stages.close.finalResponse).changed).toBe(true);
    expect(validate("compare", { actionLineId: "a1", resultLineId: RESULT_LINE_ID, reason: "This reason is long enough." }).ok).toBe(false);
    expect(validate("storyboard", { ...SUPPLIED_CASE, evidence: "Twelve kits were ready on the tables.", usedSupplied: true }).ok).toBe(false);
    const expired = tick(state, t0 + 50 * 60 * 1000);
    expect(expired.locked).toBe(true);
    const blocked = handoff(expired, "attempt", { roleId: "library", response: "A new answer that should not replace the saved one.", confidence: 2 }, t0 + 50 * 60 * 1000);
    expect(blocked.ok).toBe(false);
    expect(blocked.state.stages.attempt.roleId).toBe("garden");
    expect(roleArt("library")).toContain(ROLES[1].caption);
    expect(transcriptVtt(TRANSCRIPT)).toContain("WEBVTT");
    expect(transcriptVtt(TRANSCRIPT)).toContain("check for a backup location");
    expect(ANSWER_B.lines.map((line) => line.id)).toContain(ACTION_LINE_ID);
    const page = readFileSync("lessons/ment-interviews/skills.html", "utf8");
    expect(page).not.toMatch(/<video/i);
    const content = readFileSync("lessons/ment-interviews/content.json", "utf8");
    ["start", "impression", "questions", "star", "draft", "practice", "feedback", "wrap"].forEach((id) => {
      expect(content).toContain(`"id": "${id}"`);
    });
  });

  it("walks the written path and transcript in the page", () => {
    const bag = new Map<string, string>();
    const storage = { getItem: (key: string) => bag.get(key) ?? null, setItem: (key: string, value: string) => { bag.set(key, value); } };
    const root = document.createElement("div");
    let now = t0;
    mount(root, { now: () => now, state: blankLab(45), storage });
    const start = root.querySelector("[data-start]");
    (start as HTMLButtonElement).click();
    expect(root.querySelector("[data-remaining]")?.textContent).toContain("45");
    const garden = root.querySelector('input[name="roleId"][value="garden"]') as HTMLInputElement;
    garden.checked = true;
    (root.querySelector('textarea[name="response"]') as HTMLTextAreaElement).value = "I helped move the garden activity indoors when the rain started.";
    (root.querySelector('select[name="confidence"]') as HTMLSelectElement).value = "4";
    (root.querySelector('[data-save="attempt"]') as HTMLButtonElement).click();
    expect(root.textContent).toContain("Two versions");
    const compare = [...root.querySelectorAll("nav button")].find((button) => button.textContent?.startsWith("Two versions"));
    (compare as HTMLButtonElement).click();
    expect(root.textContent).toContain("Answer A");
    expect(root.textContent).not.toContain("Video transcript");
    expect(root.querySelector("video")).toBeNull();
    expect(root.querySelector(".vtt")).toBeNull();
    now = t0 + 45 * 60 * 1000;
    (root.querySelector('[data-save="compare"]') as HTMLButtonElement).click();
    expect(root.textContent).toContain("Time is up");
  });
});

describe("staff practice student site", () => {
  type CourseRow = {
    number: string;
    delivery: string;
    availability: string;
    lesson: { url: string } | null;
  };
  it("opens all published Spring lessons without changing the student release schedule", async () => {
    const fetchPractice = vi.fn(async () => ({
      ok: true,
      json: async () => ({ values: [["Actor", "ProgramId", "Kind"]] }),
    }));
    vi.stubGlobal("fetch", fetchPractice);
    try {
      expect(await loadContract("")).toEqual({ ok: false, error: "sign_in" });
      expect(fetchPractice).not.toHaveBeenCalled();

      const practice = await loadContract("staff-test-token");
      const lessons: CourseRow[] = mergeCourse(SPRING_OUTLINE, practice.lessons, practice.tests);
      const digital = lessons.filter((row) => row.delivery === "digital");
      expect(digital).toHaveLength(16);
      expect(digital.every((row) => row.lesson?.url && activityCanOpen(row))).toBe(true);
      expect(lessons.find((row) => row.number === "02")?.availability).toBe("instructor-led");
      expect(practice.tests).toHaveLength(20);

      const scheduled = withSpringSchedule([], [], "2027-01-15T09:00:00-10:00");
      const student: CourseRow[] = mergeCourse(SPRING_OUTLINE, scheduled.lessons, scheduled.tests);
      expect(student.find((row) => row.number === "01")?.availability).toBe("upcoming");
    } finally {
      vi.unstubAllGlobals();
      sessionStorage.clear();
    }
  });
});
