/**
 * @vitest-environment jsdom
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { WALKTHROUGH_ASSESSMENTS } from "../spring/walkthrough";
import { mountKickoff } from "./render";
import {
  COURSE_NAME,
  COHORT_NAME,
  ESSAY_ID,
  KICKOFF_DATES,
  PROGRESS_RECORDS,
  SECTION_B_ESSAY_CLOSE,
  SECTIONS,
  effectiveRelease,
  findAttempt,
  initialState,
  missingSubmissions,
  moduleItems,
  nextTask,
  peopleCounts,
  peoplePreviewRows,
  preIds,
  reduce,
  testList,
  type Action,
  type KickoffState,
} from "./model";

function mount(): { get state(): KickoffState } {
  document.body.innerHTML = '<div id="app"></div>';
  let state = initialState("instructor");
  const paint = (): void => {
    mountKickoff(document.getElementById("app")!, state, (action: Action) => {
      state = reduce(state, action);
      paint();
    });
  };
  paint();
  return { get state() { return state; } };
}

function click(id: string): void {
  const node = document.getElementById(id) as HTMLButtonElement | null;
  if (!node) throw new Error(`missing ${id}`);
  node.click();
}

function setValue(id: string, value: string): void {
  const node = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null;
  if (!node) throw new Error(`missing ${id}`);
  node.value = value;
  node.dispatchEvent(new Event(node.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
}

describe("kickoff release dates", () => {
  it("changes the essay access close without changing its due date or other sections", () => {
    const view = mount();
    click("open-kickoff");
    click("release-essay");
    expect(document.getElementById("release-course")?.textContent).toBe(`Course: ${COURSE_NAME}`);
    expect(document.getElementById("release-cohort")?.textContent).toBe(`Cohort: ${COHORT_NAME}`);
    expect((document.getElementById("release-section") as HTMLSelectElement).value).toBe("section-a");
    const dueBefore = (document.getElementById("release-due") as HTMLInputElement).value;
    expect(dueBefore).toBe("2027-01-23T23:59");
    const visibleBefore = (document.getElementById("release-visible-from") as HTMLInputElement).value;
    (document.getElementById("release-access-close") as HTMLInputElement).value = "2027-01-28T23:59";
    click("release-review");
    const summary = document.getElementById("release-review-summary")?.textContent || "";
    expect(summary).toContain(`Course: ${COURSE_NAME}`);
    expect(summary).toContain(`Cohort: ${COHORT_NAME}`);
    expect(summary).toContain(`Section: ${SECTIONS[0].label}`);
    expect(summary).toContain("does not write to the workbook");
    click("release-apply");
    const sectionA = document.querySelector('#effective-availability tr[data-section="section-a"]')!;
    const sectionB = document.querySelector('#effective-availability tr[data-section="section-b"]')!;
    const everyone = document.querySelector('#effective-availability tr[data-section="everyone"]')!;
    expect(sectionA.querySelector('[data-field="accessClose"]')?.getAttribute("data-iso")).toBe("2027-01-28T23:59:00-10:00");
    expect(sectionA.querySelector('[data-field="due"]')?.getAttribute("data-iso")).toBe("2027-01-23T23:59:00-10:00");
    expect(sectionA.querySelector('[data-field="visibleFrom"]')?.getAttribute("data-iso")).toBe(`${visibleBefore}:00-10:00`);
    expect(sectionA.querySelector('[data-field="source"]')?.textContent).toBe("Synthetic section override");
    expect(sectionB.querySelector('[data-field="accessClose"]')?.getAttribute("data-iso")).toBe(SECTION_B_ESSAY_CLOSE);
    expect(sectionB.querySelector('[data-field="due"]')?.getAttribute("data-iso")).toBe(KICKOFF_DATES.due);
    expect(everyone.querySelector('[data-field="accessClose"]')?.getAttribute("data-iso")).toBe(KICKOFF_DATES.accessClose);
    expect(everyone.querySelector('[data-field="due"]')?.getAttribute("data-iso")).toBe(KICKOFF_DATES.due);
    const stored = effectiveRelease(view.state, ESSAY_ID, "section-b");
    expect(stored.dates.accessClose).toBe(SECTION_B_ESSAY_CLOSE);
    expect(stored.dates.due).toBe(KICKOFF_DATES.due);
    expect(document.getElementById("backend-gap")?.textContent).toMatch(/cleared student override falls back/i);
  });
});

describe("kickoff preview return", () => {
  it("returns to the originating progress filters in one action", () => {
    const view = mount();
    click("nav-progress");
    setValue("filter-section", "section-a");
    setValue("filter-status", "missing");
    setValue("filter-assignment", "pre:COL-PS");
    setValue("filter-query", "Malia Kealoha");
    click("btn-preview");
    expect(document.getElementById("preview-banner")?.textContent).toMatch(/Read-only preview/);
    expect(document.getElementById("preview-context")?.textContent).toContain(COHORT_NAME);
    expect(document.getElementById("preview-context")?.textContent).toContain(SECTIONS[0].label);
    expect(document.getElementById("next-task-title")?.textContent).toBe(WALKTHROUGH_ASSESSMENTS[0].title);
    expect(document.querySelectorAll("#next-task")).toHaveLength(1);
    setValue("preview-section", "section-b");
    expect(document.getElementById("next-task-title")?.textContent).toBe("No task is open for this section on this date.");
    (document.getElementById("preview-date") as HTMLInputElement).value = "2027-01-18T10:00";
    (document.getElementById("preview-date") as HTMLInputElement).dispatchEvent(new Event("change", { bubbles: true }));
    expect(document.getElementById("next-task-title")?.textContent).toBe(WALKTHROUGH_ASSESSMENTS[0].title);
    click("preview-return");
    expect(view.state.screen).toBe("progress");
    expect(view.state.mode).toBe("instructor");
    expect((document.getElementById("filter-section") as HTMLSelectElement).value).toBe("section-a");
    expect((document.getElementById("filter-status") as HTMLSelectElement).value).toBe("missing");
    expect((document.getElementById("filter-assignment") as HTMLSelectElement).value).toBe("pre:COL-PS");
    expect((document.getElementById("filter-query") as HTMLInputElement).value).toBe("Malia Kealoha");
    expect(document.getElementById("preview-banner")).toBeNull();
  });
});

describe("kickoff progress lookup", () => {
  it("finds a named student's missing PRE and opens the attempt among 180 records", () => {
    expect(PROGRESS_RECORDS).toHaveLength(180);
    const missing = missingSubmissions(PROGRESS_RECORDS, "pre:COL-PS", "section-a");
    const malia = missing.find((row) => row.username === "malia.kealoha");
    expect(malia?.name).toBe("Malia Kealoha");
    expect(missing.every((row) => row.missingAssignmentIds.includes("pre:COL-PS"))).toBe(true);
    expect(missing.every((row) => row.sectionId === "section-a")).toBe(true);
    const opened = findAttempt(PROGRESS_RECORDS, malia!.attempts[0].id);
    expect(opened?.attempt.status).toBe("in_flight");
    expect(opened?.attempt.assignmentId).toBe("pre:COL-PS");
    expect(JSON.stringify(opened)).not.toMatch(/answer key|correct answer/i);

    const view = mount();
    click("nav-progress");
    expect(document.getElementById("progress-count")?.textContent).toContain("180 synthetic students");
    const link = document.querySelector('button[data-missing-link="pre:COL-PS"]') as HTMLButtonElement;
    link.click();
    setValue("filter-query", "Malia");
    const row = document.querySelector('#progress-students tr[data-username="malia.kealoha"]');
    expect(row).toBeTruthy();
    (row!.querySelector("button") as HTMLButtonElement).click();
    const detail = document.getElementById("attempt-detail")?.textContent || "";
    expect(detail).toContain("Malia Kealoha");
    expect(detail).toContain("Personal Statement");
    expect(detail).toContain("in_flight");
    expect(detail).toContain("No item text and no answer key");
    expect(view.state.filters.status).toBe("missing");
    expect(view.state.filters.assignmentId).toBe("pre:COL-PS");
    expect(document.querySelector(".pin-filters")).toBeTruthy();
  });
});

describe("kickoff outline and people", () => {
  it("keeps ten PRE placeholders, a separate essay, and three synthetic fixtures", () => {
    const kickoff = moduleItems("mod-jan-16");
    const pres = kickoff.filter((item) => item.kind === "pre");
    expect(pres.map((item) => item.title)).toEqual(WALKTHROUGH_ASSESSMENTS.map((item) => item.title));
    expect(pres.every((item) => item.interactive === false)).toBe(true);
    expect(kickoff.filter((item) => item.kind === "essay").map((item) => item.id)).toEqual([ESSAY_ID]);
    expect(kickoff.filter((item) => item.interactive)).toHaveLength(2);
    const fixtures = testList().filter((item) => item.interactive);
    expect(fixtures).toHaveLength(3);
    const tests = testList();
    for (const item of pres) expect(tests.some((test) => test.id === item.id)).toBe(true);
    expect(tests.some((test) => test.id === ESSAY_ID)).toBe(true);
    expect(JSON.stringify(testList())).not.toMatch(/staff-instruments|keys\.json/);
  });

  it("lists duplicate and invalid people before matched and eligible accounts", () => {
    const rows = peoplePreviewRows();
    const counts = peopleCounts(rows);
    expect(counts.duplicate).toBeGreaterThan(0);
    expect(counts.invalid).toBeGreaterThan(0);
    expect(counts.matched).toBeGreaterThan(0);
    expect(counts.eligible).toBeGreaterThan(0);
    const kinds = rows.map((row) => row.kind);
    expect(kinds.indexOf("duplicate")).toBeLessThan(kinds.indexOf("invalid"));
    expect(kinds.indexOf("invalid")).toBeLessThan(kinds.indexOf("matched"));
    expect(kinds.indexOf("matched")).toBeLessThan(kinds.indexOf("eligible"));
    const view = mount();
    click("nav-people");
    expect(document.getElementById("people-cohort")?.textContent).toContain(COHORT_NAME);
    expect(document.getElementById("people-cohort")?.tabIndex).toBe(0);
    const rendered = [...document.querySelectorAll("[data-people-kind]")].map((node) => node.getAttribute("data-people-kind"));
    expect(rendered).toEqual(kinds);
    expect(document.getElementById("count-matched")?.textContent).toContain(String(counts.matched));
    expect(document.getElementById("count-eligible")?.textContent).toContain(String(counts.eligible));
    expect(document.body.textContent).toContain("Duplicate email");
    expect(document.body.textContent).toContain("Invalid email");
    expect(document.querySelector('input[type="file"]')).toBeNull();
    expect(document.body.textContent).not.toMatch(/Add accepted students/);
    expect(view.state.screen).toBe("people");
    const review = document.getElementById("people-review");
    review?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    expect(document.getElementById("people-review-duplicate")?.getAttribute("aria-checked")).toBe("true");
    expect(document.getElementById("people-review-status")?.textContent).toMatch(/duplicate emails/i);
    expect(document.getElementById("people-review-status")?.textContent).toMatch(/Invalid emails are hidden/);
    expect([...document.querySelectorAll("[data-people-kind]")].map((node) => node.getAttribute("data-people-kind"))).toEqual(["duplicate", "duplicate"]);
    document.getElementById("people-review")?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    expect(document.getElementById("people-review-invalid")?.getAttribute("aria-checked")).toBe("true");
    expect(document.getElementById("people-review-status")?.textContent).toMatch(/invalid emails/i);
    expect(document.getElementById("people-review-status")?.textContent).toMatch(/Duplicate emails are hidden/);
    const invalid = [...document.querySelectorAll("[data-people-kind]")];
    expect(invalid.length).toBeGreaterThan(0);
    expect(invalid.every((node) => node.getAttribute("data-people-kind") === "invalid")).toBe(true);
    expect(document.getElementById("people-cohort")?.getAttribute("aria-label")).toContain(COHORT_NAME);
  });

  it("shows one next task for a direct student entry and stays off the network", () => {
    document.body.innerHTML = '<div id="app"></div>';
    const state = initialState("student");
    let student = state;
    const paintStudent = (): void => {
      mountKickoff(document.getElementById("app")!, student, (action: Action) => {
        student = reduce(student, action);
        paintStudent();
      });
    };
    paintStudent();
    expect(document.querySelector(".student-app")).toBeTruthy();
    expect(document.getElementById("next-task-title")?.textContent).toBe(WALKTHROUGH_ASSESSMENTS[0].title);
    expect(document.querySelectorAll("#next-task")).toHaveLength(1);
    click("open-next-task");
    expect(student.screen).toBe("item");
    expect(document.querySelector("[data-assignment-id]")?.getAttribute("data-assignment-id")).toBe(`pre:${WALKTHROUGH_ASSESSMENTS[0].testId}`);
    const task = nextTask(state, "section-b", "2027-01-16T10:00:00-10:00");
    expect(task).toBeNull();
    const css = readFileSync("admin-src/src/kickoff/kickoff.css", "utf8");
    expect(css).toContain("@media (max-width: 720px)");
    const source = ["model.ts", "render.ts", "app.ts"].map((name) => readFileSync(`admin-src/src/kickoff/${name}`, "utf8")).join("\n");
    expect(source).not.toMatch(/sheets\.googleapis|script\.google|keys\.json|staff-instruments|\bfetch\(/);
  });
});

describe("kickoff student makeup window", () => {
  it("opens one named student after the cohort closes and clears back to the cohort", () => {
    const view = mount();
    click("open-kickoff");
    (document.querySelector('button[data-release="pre:COL-PS"]') as HTMLButtonElement).click();
    setValue("release-section", "everyone");
    (document.getElementById("release-access-close") as HTMLInputElement).value = "2027-01-16T09:00";
    click("release-review");
    click("release-apply");
    setValue("release-student", "malia.kealoha");
    (document.getElementById("release-access-close") as HTMLInputElement).value = "2027-01-30T23:59";
    click("release-review");
    expect(document.getElementById("release-review-summary")?.textContent).toContain("Student: Malia Kealoha");
    expect(document.getElementById("release-review-summary")?.textContent).toContain("does not write to the workbook");
    click("release-apply");
    const malia = document.querySelector('#effective-availability tr[data-student="malia.kealoha"]')!;
    const keoni = document.querySelector('#effective-availability tr[data-student="keoni.kealoha"]')!;
    expect(malia.querySelector('[data-field="effective"]')?.textContent).toBe("Open");
    expect(malia.querySelector('[data-field="source"]')?.textContent).toBe("Student override");
    expect(malia.querySelector('[data-field="due"]')?.getAttribute("data-iso")).toBe("2027-01-23T23:59:00-10:00");
    expect(keoni.querySelector('[data-field="effective"]')?.textContent).toBe("Closed");
    expect(keoni.querySelector('[data-field="source"]')?.textContent).toBe("Cohort dates");
    const post = effectiveRelease(view.state, "post:COL-PS", "section-a", "malia.kealoha");
    expect(post.source).toBe("cohort");
    expect(post.dates.accessClose).not.toBe("2027-01-30T23:59:00-10:00");
    click("release-clear");
    const cleared = document.querySelector('#effective-availability tr[data-student="malia.kealoha"]')!;
    expect(cleared.querySelector('[data-field="effective"]')?.textContent).toBe("Closed");
    expect(cleared.querySelector('[data-field="source"]')?.textContent).toBe("Cohort dates");
    expect(cleared.querySelector('[data-field="accessClose"]')?.getAttribute("data-iso")).toBe(
      keoni.querySelector('[data-field="accessClose"]')?.getAttribute("data-iso"),
    );
  });
});
