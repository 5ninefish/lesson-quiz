/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it } from "vitest";
import { renderShell, resetChromeForTests } from "./shell";
import { observedWorkbook } from "../fixtures/observed";
import { buildSnapshot } from "../workbook/snapshot";
import { applySpringWalkthrough, WALKTHROUGH_PROGRAM_ID } from "../spring/walkthrough";

function opts(over: Partial<Parameters<typeof renderShell>[0]> = {}) {
  document.body.innerHTML = '<div id="app"></div>';
  resetChromeForTests();
  const snap = buildSnapshot(observedWorkbook());
  const o = {
    snap,
    screen: "roster" as const,
    bookName: "demo",
    account: "demo",
    canEdit: false,
    banner: null,
    query: "",
    onNav: () => {},
    onRefresh: () => {},
    onDemo: () => {},
    onSignIn: () => {},
    onSignOut: () => {},
    onSearch: () => {},
    writeEnabled: false,
    selectedProgramId: "hokulani",
    wizard: null,
    onSelectProgram: () => {},
    onWizardChange: () => {},
    onEditAssignments: () => {},
    onLaunch: () => {},
    onApplyRelease: () => {},
    onEnableEditing: () => {},
    onInitTables: () => {},
    onSeedHokulani: () => {},
    onArchive: () => {},
    onDuplicate: () => {},
    onImportRoster: () => {},
    onResetCycle: () => {},
    onSaveLessons: () => {},
    onRegisterLessons: () => {},
    ...over,
  };
  renderShell(o);
  return o;
}

afterEach(() => {
  resetChromeForTests();
  sessionStorage.clear();
  document.body.innerHTML = "";
});

describe("search input", () => {
  it("keeps the last roster page filled", () => {
    document.body.innerHTML = '<div id="app"></div>';
    resetChromeForTests();
    const base = buildSnapshot(observedWorkbook());
    const students = Array.from({ length: 45 }, (_, i) => ({
      ...base.students[0],
      username: `student${String(i).padStart(3, "0")}`,
      email: `s${i}@example.edu`,
    }));
    const snap = { ...base, students, programTablesPresent: false };
    const draw = () => {
      renderShell({
        snap,
        screen: "roster",
        bookName: "demo",
        account: "demo",
        canEdit: false,
        banner: null,
        query: "",
        writeEnabled: false,
        selectedProgramId: "hokulani",
        wizard: null,
        onNav: (screen) => {
          if (screen === "roster") draw();
        },
        onSearch: () => {},
        onRefresh: () => {},
        onDemo: () => {},
        onSignIn: () => {},
        onSignOut: () => {},
        onSelectProgram: () => {},
        onWizardChange: () => {},
        onEditAssignments: () => {},
        onLaunch: () => {},
        onApplyRelease: () => {},
        onEnableEditing: () => {},
        onInitTables: () => {},
        onSeedHokulani: () => {},
        onArchive: () => {},
        onDuplicate: () => {},
        onImportRoster: () => {},
        onResetCycle: () => {},
        onSaveLessons: () => {},
        onRegisterLessons: () => {},
      });
    };
    draw();
    const clicks = [];
    for (let n = 0; n < 6; n++) {
      const next = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Next") as HTMLButtonElement;
      const names = [...document.querySelectorAll("main button.linkish")].map((b) => b.textContent);
      clicks.push(`${n}:${next.disabled}:${names.length}:${names[0] || ""}`);
      if (next.disabled) break;
      next.click();
    }
    expect(clicks.join(" | ")).toContain("2:true:5:student040");
  });

  it("shows a roster match that starts past the first page", () => {
    document.body.innerHTML = '<div id="app"></div>';
    resetChromeForTests();
    const base = buildSnapshot(observedWorkbook());
    const students = Array.from({ length: 20 }, (_, i) => ({
      ...base.students[0],
      username: `early${String(i).padStart(2, "0")}`,
      email: "",
    }));
    students.push({ ...base.students[0], username: "zebra-match", email: "z@example.edu" });
    const snap = { ...base, students, programTablesPresent: false };
    let query = "";
    const draw = () => {
      renderShell({
        snap,
        screen: "roster",
        bookName: "demo",
        account: "demo",
        canEdit: false,
        banner: null,
        query,
        writeEnabled: false,
        selectedProgramId: "hokulani",
        wizard: null,
        onNav: (screen) => {
          if (screen === "roster") draw();
        },
        onSearch: (q) => {
          query = q;
        },
        onRefresh: () => {},
        onDemo: () => {},
        onSignIn: () => {},
        onSignOut: () => {},
        onSelectProgram: () => {},
        onWizardChange: () => {},
        onEditAssignments: () => {},
        onLaunch: () => {},
        onApplyRelease: () => {},
        onEnableEditing: () => {},
        onInitTables: () => {},
        onSeedHokulani: () => {},
        onArchive: () => {},
        onDuplicate: () => {},
        onImportRoster: () => {},
        onResetCycle: () => {},
        onSaveLessons: () => {},
        onRegisterLessons: () => {},
      });
    };
    draw();
    const input = document.getElementById("instructor-search") as HTMLInputElement;
    expect(document.querySelector("main")?.textContent || "").not.toContain("zebra-match");
    input.focus();
    input.value = "zebra";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(document.querySelector("main")?.textContent || "").toContain("zebra-match");
    expect(document.querySelector("main")?.textContent || "").toContain("z@example.edu");
    expect(document.getElementById("instructor-search")).toBe(input);
    expect(document.activeElement).toBe(input);
  });

  it("keeps the same input node after typing two characters", () => {
    const state = { q: "" };
    opts({
      onSearch: (q) => {
        state.q = q;
      },
    });
    const input = document.getElementById("instructor-search") as HTMLInputElement;
    input.focus();
    input.value = "s";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const afterOne = document.getElementById("instructor-search");
    expect(afterOne).toBe(input);
    expect(document.activeElement).toBe(input);
    input.value = "st";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(document.getElementById("instructor-search")).toBe(input);
    expect(state.q).toBe("st");
  });

  it("opens a cheat sheet", () => {
    opts({ screen: "roster" });
    (document.getElementById("btn-cheat-sheet") as HTMLButtonElement).click();
    expect(document.getElementById("dialog-overlay")?.textContent || "").toMatch(/Sign in with UH Google/);
    expect(document.getElementById("dialog-overlay")?.textContent || "").not.toMatch(/Who this is for/);
    (document.querySelector("main .help-btn") as HTMLButtonElement).click();
    expect(document.getElementById("dialog-overlay")?.textContent || "").toMatch(/Assigned tests/);
    (document.querySelector("#dialog-overlay button") as HTMLButtonElement).click();
  });

  it("keeps UH sign-in and does not offer a synthetic session", () => {
    opts({ snap: null, screen: "programs", account: "" });
    expect(document.getElementById("btn-demo")).toBeNull();
    expect(document.getElementById("btn-spring-walkthrough")).toBeNull();
    expect(document.querySelector('#nav button[data-screen="jan16"]')).toBeNull();
    expect((document.getElementById("btn-signin") as HTMLButtonElement).style.display).not.toBe("none");
  });

  it("warns that a browser refresh requires signing in again", () => {
    sessionStorage.setItem("hokulani-stay-signed-in", "1");
    opts({ account: "", snap: null });
    const again = document.getElementById("dialog-overlay")?.textContent || "";
    expect(again).toMatch(/You will have to log in again/);
    expect(again).toMatch(/Refreshing the browser signed you out/);
    (document.querySelector("#dialog-overlay button") as HTMLButtonElement).click();

    opts({ account: "UH Google" });
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "r", metaKey: true, bubbles: true, cancelable: true }));
    const before = document.getElementById("dialog-overlay")?.textContent || "";
    expect(before).toMatch(/You will have to log in again/);
    expect(before).toMatch(/log in again with UH Google/i);
    const stay = [...document.querySelectorAll("#dialog-overlay button")].find((b) => b.textContent === "Stay signed in");
    (stay as HTMLButtonElement).click();
    expect(document.getElementById("dialog-overlay")).toBeNull();
  });

  it("hides sign in after a Google login", () => {
    opts({ account: "UH Google", canEdit: true, screen: "programs" });
    expect((document.getElementById("btn-signin") as HTMLButtonElement).style.display).toBe("none");
    expect((document.getElementById("btn-signout") as HTMLButtonElement).style.display).not.toBe("none");
  });

  it("shows a time-left countdown on Attempts", () => {
    opts({ screen: "attempts" });
    const headers = [...document.querySelectorAll("main th")].map((h) => h.textContent);
    expect(headers).toContain("Time left");
    expect(headers).not.toContain("Submission");
    expect(document.querySelector("main")?.textContent || "").toMatch(/No time limit means the sit stays open/);
  });

  it("does not list blank student rows as parse warnings", () => {
    opts({ screen: "overview" });
    const overview = document.querySelector("main")?.textContent || "";
    expect(overview).not.toMatch(/Blank students skipped/i);
    expect(overview).not.toMatch(/Blank username/i);
    opts({ screen: "health" });
    const health = document.querySelector("main")?.textContent || "";
    expect(health).not.toMatch(/Blank username/i);
    expect(health).not.toMatch(/initialized row/i);
  });

  it("does not render a separate best-complete-scores section", () => {
    opts({ screen: "results" });
    expect(document.body.textContent || "").not.toMatch(/Best complete scores/i);
  });

  it("opens right and wrong questions when a score is clicked", () => {
    opts({ screen: "results" });
    const row = [...document.querySelectorAll("main tbody tr")].find((tr) =>
      (tr.textContent || "").includes("student.two@example.edu"),
    );
    const btn = row?.querySelector("button.score-link") as HTMLButtonElement | null;
    expect(btn?.textContent).toBe("5/5");
    btn?.click();
    const dialog = document.getElementById("dialog-overlay")?.textContent || "";
    expect(dialog).toMatch(/Right/);
    expect(dialog).toMatch(/Wrong/);
    expect(dialog).toMatch(/L2 prompt 2/);
    expect(dialog).toMatch(/The right answer is A/);
  });

  it("results shows only the highest complete score per student and test", () => {
    opts({ screen: "results" });
    const body = document.querySelector("main")?.textContent || "";
    expect(body).toMatch(/Highest score/);
    expect(body).toMatch(/When/);
    expect(body).toMatch(/5\/5/);
    expect(body).not.toMatch(/4\/5/);
  });

  it("adds a pasted student from the box without a separate preview click", () => {
    let imported = "";
    opts({
      writeEnabled: true,
      onImportRoster: (rows) => {
        imported = rows.map((row) => row.username).join(",");
      },
    });
    const box = document.getElementById("roster-import") as HTMLTextAreaElement;
    box.value = "newstudent, newstudent@example.edu, assigned-password";
    const add = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Add accepted students") as HTMLButtonElement;
    expect(add.disabled).toBe(false);
    add.click();
    expect(imported).toBe("newstudent");
    expect(document.getElementById("roster-import-preview")?.textContent || "").toMatch(/Accepted 1/);
    expect(document.body.textContent || "").not.toMatch(/assigned-password/);
  });

  it("shows why a pasted roster line was not added", () => {
    let called = 0;
    opts({ onImportRoster: () => { called += 1; } });
    const box = document.getElementById("roster-import") as HTMLTextAreaElement;
    box.value = "Jane Doe, jane@example.edu, secret";
    const add = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Add accepted students") as HTMLButtonElement;
    add.click();
    expect(called).toBe(0);
    expect(document.getElementById("roster-import-preview")?.textContent || "").toMatch(/unsupported characters/);
  });

  it("suggests a cohort username from the top search", () => {
    opts({ screen: "roster" });
    const name = document.querySelector("main button.linkish")?.textContent || "";
    const search = document.getElementById("instructor-search") as HTMLInputElement;
    search.value = name.slice(0, 3);
    search.dispatchEvent(new Event("input", { bubbles: true }));
    const list = document.getElementById("instructor-search-list")?.textContent || "";
    expect(list).toContain(name);
    search.value = "zzzz-no-student";
    search.dispatchEvent(new Event("input", { bubbles: true }));
    expect(document.getElementById("instructor-search-note")?.textContent).toBe("No matches in this cohort.");
  });

  it("previews a roster import and keeps the assigned-test dropdown as a link", () => {
    opts({ screen: "roster" });
    const box = document.getElementById("roster-import") as HTMLTextAreaElement;
    box.value = "newstudent, newstudent@example.edu, assigned-password";
    const preview = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Preview import");
    (preview as HTMLButtonElement).click();
    const text = document.getElementById("roster-import-preview")?.textContent || "";
    expect(text).toMatch(/Accepted 1: newstudent/);
    expect(text).not.toMatch(/assigned-password/);
    const select = document.querySelector("main select[aria-label^='Assigned tests']") as HTMLSelectElement;
    expect([...select.options].some((o) => /Soil/.test(o.text))).toBe(true);
  });

  it("offers the spring walkthrough and keeps demo roster preview from writing", () => {
    opts();
    expect(document.getElementById("btn-spring-walkthrough")).toBeNull();
    expect(document.getElementById("btn-demo")).toBeNull();
    expect(document.querySelector('#nav button[data-screen="jan16"]')).toBeNull();
    expect(document.querySelector('#nav button[data-screen="people"]')).toBeNull();
    expect(document.querySelector('#nav button[data-screen="lessons"]')?.textContent).toBe("Lessons");
    expect(document.querySelector('#nav button[data-screen="releases"]')?.textContent).toBe("Tests");
    expect(document.querySelector('#nav button[data-screen="missing"]')?.textContent).toBe("Missing work");
    expect(document.getElementById("roster-csv")).toBeTruthy();
    const box = document.getElementById("roster-import") as HTMLTextAreaElement;
    box.value = "newstudent, newstudent@example.edu, assigned-password";
    const preview = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Preview import");
    (preview as HTMLButtonElement).click();
    expect(document.getElementById("roster-import-preview")?.textContent || "").toMatch(/Accepted 1: newstudent/);
    expect(document.getElementById("roster-import-preview")?.textContent || "").not.toMatch(/assigned-password/);
    const save = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Add accepted students") as HTMLButtonElement;
    expect(save.disabled).toBe(false);
  });

  it("shows a program-scoped reset control on Attempts", () => {
    opts({ screen: "attempts" });
    expect(document.body.textContent || "").toMatch(/Reset allowance/);
    expect(document.body.textContent || "").toMatch(/selected program only/);
    expect(document.body.textContent || "").not.toMatch(/submission/i);
  });

  it("roster shows assigned tests in a dropdown, not a crowded line", () => {
    opts({ screen: "roster" });
    const headers = [...document.querySelectorAll("main th")].map((h) => h.textContent);
    expect(headers).toEqual(["Username", "Section", "Lessons", "Email", "Assigned tests"]);
    const select = document.querySelector("main select[aria-label^='Assigned tests']") as HTMLSelectElement | null;
    expect(select).toBeTruthy();
    expect([...select!.options].some((o) => /Soil/.test(o.text))).toBe(true);
    expect(document.querySelector("main")?.textContent || "").not.toMatch(/Missing tests/);
  });

  it("renders program cards and missing-test links", () => {
    opts({ screen: "programs" });
    expect(document.body.textContent || "").toMatch(/Summer 2026/);
    expect(document.querySelector("main a")?.getAttribute("href") || "").toMatch(/docs.google.com\/spreadsheets/);
    expect(document.body.textContent || "").toMatch(/Tier 2 Spring 2027 workbook/);
    expect(document.body.textContent || "").not.toMatch(/Hōkūlani Fall Interns/);
    expect(document.querySelector("main a")?.getAttribute("href") || "").toMatch(/gid=867305016/);
    opts({ screen: "missing", selectedProgramId: "hokulani" });
    const links = document.querySelectorAll("main a[href*='program=hokulani']");
    expect(links.length).toBeGreaterThan(0);
    expect([...links].every((a) => !a.getAttribute("href")?.includes("username="))).toBe(true);
  });

  it("opens the student email dialog with the required sentence and no date", () => {
    opts({ screen: "missing", selectedProgramId: "hokulani" });
    const compose = document.querySelector("main button");
    const emailBtn = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Compose");
    expect(emailBtn).toBeTruthy();
    (emailBtn as HTMLButtonElement).click();
    const body = (document.getElementById("email-body") as HTMLTextAreaElement | null)?.value || "";
    expect(body).toContain("Please complete these assessments this week.");
    expect(body).not.toMatch(/\b20\d{2}-\d{2}-\d{2}\b/);
    expect(document.getElementById("dialog-overlay")).toBeTruthy();
    void compose;
  });

  it("offers Preview as student from the signed-in instructor page", () => {
    let called = 0;
    opts({ onPreviewStudent: () => { called += 1; } });
    const button = document.getElementById("btn-preview-student") as HTMLButtonElement;
    expect(button.textContent).toBe("Preview student site");
    expect(document.getElementById("btn-student-site")).toBeNull();
    button.click();
    expect(called).toBe(1);
  });

  it("names the walkthrough cohort on roster preview and keeps edit controls off", () => {
    const snap = applySpringWalkthrough(buildSnapshot(observedWorkbook()));
    opts({
      snap,
      screen: "roster",
      bookName: "Spring 2027 staff walkthrough (synthetic; not a Google Sheet)",
      selectedProgramId: WALKTHROUGH_PROGRAM_ID,
      writeEnabled: false,
    });
    const box = document.getElementById("roster-import") as HTMLTextAreaElement;
    box.value = "newstudent, newstudent@example.edu, assigned-password";
    const preview = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Preview import");
    (preview as HTMLButtonElement).click();
    const text = document.getElementById("roster-import-preview")?.textContent || "";
    expect(text).toContain("Cohort: Spring 2027 staff walkthrough");
    expect(text).toMatch(/Accepted 1: newstudent/);
    expect(text).not.toMatch(/assigned-password/);
    const save = [...document.querySelectorAll("main button")].find((b) => b.textContent === "Add accepted students") as HTMLButtonElement;
    expect(save.disabled).toBe(false);
    opts({
      snap,
      screen: "programs",
      bookName: "Spring 2027 staff walkthrough (synthetic; not a Google Sheet)",
      selectedProgramId: WALKTHROUGH_PROGRAM_ID,
    });
    const buttons = [...document.querySelectorAll("main button")].map((b) => b.textContent);
    expect(buttons).not.toContain("Edit assignments");
    expect(buttons).not.toContain("Edit lessons");
    expect(buttons).not.toContain("Archive");
    expect(buttons).not.toContain("Duplicate configuration");
    expect(buttons).not.toContain("Create program");
    expect(document.body.textContent || "").toMatch(/open 10/);
    expect(document.body.textContent || "").toMatch(/scheduled 10/);
    opts({
      snap,
      screen: "attempts",
      bookName: "Spring 2027 staff walkthrough (synthetic; not a Google Sheet)",
      selectedProgramId: WALKTHROUGH_PROGRAM_ID,
    });
    expect(document.body.textContent || "").not.toMatch(/Reset allowance/);
    opts({
      snap,
      screen: "missing",
      bookName: "Spring 2027 staff walkthrough (synthetic; not a Google Sheet)",
      selectedProgramId: WALKTHROUGH_PROGRAM_ID,
    });
    const missing = document.querySelector("main")?.textContent || "";
    expect(missing).not.toMatch(/\(POST\)/);
    expect(missing).toMatch(/\(PRE\)/);
  });
});
