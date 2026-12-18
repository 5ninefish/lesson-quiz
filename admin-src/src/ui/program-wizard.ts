import { TEST_IDS, TEST_TITLES, TEST_TO_LESSON } from "../ids";
import { planAssignmentUpdate } from "../programs/assignment-save";
import { buildLaunchPlan, defaultDraft, type WizardDraft } from "../programs/launcher";
import { phaseOf, suggestProgramId, uniqueProgramId, type AssessmentPhase } from "../programs/ids";
import { instructorProgramUrl, studentProgramUrl } from "../programs/urls";
import type { DashboardSnapshot, LaunchPlan, ReleaseManual } from "../types";
import { el } from "./dom";
import { pageHeading } from "./help";

export type WizardState = {
  step: 1 | 2 | 3 | 4 | 5;
  mode: "create" | "edit";
  draft: WizardDraft;
};

export function emptyWizard(name = ""): WizardState {
  return { step: 1, mode: "create", draft: defaultDraft(name) };
}

export function wizardFromDuplicate(snap: DashboardSnapshot, programId: string): WizardState | null {
  const source = wizardFromProgram(snap, programId);
  if (!source) return null;
  const existing = snap.programs.map((p) => p.programId);
  return {
    step: 1,
    mode: "create",
    draft: {
      ...source.draft,
      programName: `${source.draft.programName} copy`,
      programId: uniqueProgramId(source.draft.programId, existing),
      status: "DRAFT",
      actor: "",
      nowHst: "",
    },
  };
}

export function wizardFromProgram(snap: DashboardSnapshot, programId: string): WizardState | null {
  const program = snap.programs.find((p) => p.programId === programId);
  if (!program) return null;
  const usernames = snap.programStudents.filter((m) => m.programId === programId && m.active).map((m) => m.username);
  const tests = snap.programTests
    .filter((t) => t.programId === programId && t.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((t) => ({
      testId: t.testId,
      sortOrder: t.sortOrder,
      manual: t.manual,
      openAt: t.openAt,
      closeAt: t.closeAt,
      maxTries: t.maxTries,
      timeLimitMinutes: t.timeLimitSec / 60,
      phase: phaseOf(t.phase),
    }));
  return {
    step: 2,
    mode: "edit",
    draft: {
      programName: program.programName,
      programId: program.programId,
      startAt: program.startAt,
      endAt: program.endAt,
      status: program.status === "ARCHIVED" ? "DRAFT" : program.status,
      usernames,
      tests,
      actor: "",
      nowHst: "",
    },
  };
}

export function renderWizard(
  main: HTMLElement,
  snap: DashboardSnapshot,
  wizard: WizardState,
  onChange: (next: WizardState) => void,
  onCancel: () => void,
  onLaunch: (plan: LaunchPlan) => void,
): void {
  pageHeading(
    main,
    wizard.mode === "edit" ? `Edit assignments — ${wizard.draft.programName}` : "Create program",
    "wizard",
  );
  const steps = el("p", { class: "muted" }, `Step ${wizard.step} of 5`);
  main.append(steps);
  main.append(el("p", {}, wizard.mode === "edit"
    ? "This saves the whole cohort. A checked student is in it. A checked test is a test that cohort takes. Leave a box checked to keep it. Unchecking removes it for everyone in the cohort. Lessons and dates already set stay in place. You do not pick them again to add one student."
    : "This creates a new cohort. A cohort is one group, such as Tier 2 Spring 2027. Hōkūlani is the whole program."));

  if (wizard.step === 1) stepInfo(main, wizard, onChange);
  if (wizard.step === 2) stepStudents(main, snap, wizard, onChange);
  if (wizard.step === 3) stepTests(main, snap, wizard, onChange);
  if (wizard.step === 4) stepConfig(main, wizard, onChange);
  if (wizard.step === 5) stepReview(main, snap, wizard, onLaunch);

  const nav = el("div", { class: "toolbar" });
  const back = el("button", { type: "button" }, wizard.step === 1 ? "Cancel" : "Back");
  back.onclick = () => {
    if (wizard.step === 1) onCancel();
    else onChange({ ...wizard, step: (wizard.step - 1) as WizardState["step"], draft: readWizardDom(wizard.draft) });
  };
  const next = el("button", { type: "button", class: "primary" }, wizard.step === 5 ? "Stay on review" : "Next");
  next.onclick = () => {
    if (wizard.step < 5) {
      onChange({ ...wizard, step: (wizard.step + 1) as WizardState["step"], draft: readWizardDom(wizard.draft) });
    }
  };
  nav.append(back);
  if (wizard.step < 5) nav.append(next);
  main.append(nav);
}

function stepInfo(main: HTMLElement, wizard: WizardState, _onChange: (next: WizardState) => void): void {
  const name = field(main, "Program name", wizard.draft.programName, () => {}, "wizard-name");
  name.autocomplete = "off";
  const slug = field(main, wizard.mode === "edit" ? "Short id, already set" : "Short id", wizard.draft.programId, () => {}, "wizard-id");
  if (wizard.mode === "edit") {
    slug.readOnly = true;
    main.append(el("p", { class: "muted" }, "Leave this. It is the permanent id for the cohort."));
  }
  let slugTouched = Boolean(wizard.draft.programId) && wizard.draft.programId !== suggestProgramId(wizard.draft.programName);
  name.addEventListener("input", () => {
    if (!slugTouched) slug.value = suggestProgramId(name.value);
  });
  slug.addEventListener("input", () => {
    slugTouched = true;
  });
  field(main, "Start (optional)", wizard.draft.startAt, () => {}, "wizard-start");
  field(main, "End (optional)", wizard.draft.endAt, () => {}, "wizard-end");
  const status = el("label", {}, "Active or draft");
  main.append(el("p", { class: "muted" }, "Active means students can use it. Draft means it is not open yet."));
  const sel = el("select", { id: "wizard-status" }) as HTMLSelectElement;
  sel.append(new Option("Draft", "DRAFT"), new Option("Active", "ACTIVE"));
  sel.value = wizard.draft.status;
  main.append(status, sel);
}

function stepStudents(main: HTMLElement, snap: DashboardSnapshot, wizard: WizardState, _onChange: (next: WizardState) => void): void {
  main.append(el("p", {}, "Checked names are in this cohort. Search for the person, check that box, and leave everyone else checked. Clear all visible removes every name on this screen."));
  const selected = new Set(wizard.draft.usernames);
  const count = el("p", { id: "wizard-selected-count" }, `${selected.size} students in this cohort`);
  main.append(count);
  const search = el("input", {
    type: "text",
    id: "wizard-student-search",
    placeholder: "Search students",
    autocomplete: "off",
  }) as HTMLInputElement;
  main.append(search);
  const list = el("div", { class: "picker-list", id: "wizard-student-list" });
  const paintList = () => {
    const q = search.value.trim().toLowerCase();
    list.replaceChildren();
    for (const s of [...snap.students].sort((a, b) => a.username.localeCompare(b.username))) {
      if (q && !s.username.includes(q)) continue;
      const other = snap.programStudents.filter((m) => m.username === s.username).map((m) => m.programId);
      const row = el("label", { class: "picker-row" });
      const cb = el("input", { type: "checkbox", "data-username": s.username }) as HTMLInputElement;
      cb.checked = selected.has(s.username);
      cb.onchange = () => {
        if (cb.checked) selected.add(s.username);
        else selected.delete(s.username);
        count.textContent = `${selected.size} selected`;
      };
      row.append(cb, document.createTextNode(` ${s.username}${other.length ? ` (${other.join(", ")})` : ""}`));
      list.append(row);
    }
  };
  const tools = el("div", { class: "toolbar", id: "wizard-student-tools" });
  const all = el("button", { type: "button" }, "Select all visible");
  all.onclick = () => {
    list.querySelectorAll<HTMLInputElement>("input[data-username]").forEach((cb) => {
      cb.checked = true;
      selected.add(cb.dataset.username || "");
    });
    count.textContent = `${selected.size} selected`;
  };
  const none = el("button", { type: "button" }, "Clear all visible");
  none.onclick = () => {
    list.querySelectorAll<HTMLInputElement>("input[data-username]").forEach((cb) => {
      cb.checked = false;
      selected.delete(cb.dataset.username || "");
    });
    count.textContent = `${selected.size} selected`;
  };
  tools.append(all, none);
  main.append(tools, list);
  search.addEventListener("input", paintList);
  paintList();
}

function readWizardDom(draft: WizardDraft): WizardDraft {
  const next = { ...draft };
  const name = document.getElementById("wizard-name") as HTMLInputElement | null;
  const id = document.getElementById("wizard-id") as HTMLInputElement | null;
  const start = document.getElementById("wizard-start") as HTMLInputElement | null;
  const end = document.getElementById("wizard-end") as HTMLInputElement | null;
  const status = document.getElementById("wizard-status") as HTMLSelectElement | null;
  if (name) next.programName = name.value;
  if (id) next.programId = id.value;
  if (start) next.startAt = start.value;
  if (end) next.endAt = end.value;
  if (status && (status.value === "DRAFT" || status.value === "ACTIVE")) next.status = status.value;
  if (document.getElementById("wizard-student-list")) {
    next.usernames = [...document.querySelectorAll<HTMLInputElement>("#wizard-student-list input[data-username]:checked")].map(
      (cb) => cb.dataset.username || "",
    );
  }
  return next;
}

function stepTests(main: HTMLElement, snap: DashboardSnapshot, wizard: WizardState, onChange: (next: WizardState) => void): void {
  main.append(el("p", {}, "Checked tests are the tests this cohort takes. Spring already has the right ones checked. Leave them checked unless you mean to drop a test for the whole cohort. Teaching lessons are changed with Edit lessons, not here."));
  TEST_IDS.forEach((id) => {
    const count = snap.questionCounts[id] || 0;
    const row = el("label", { class: "picker-row" });
    const cb = el("input", { type: "checkbox" }) as HTMLInputElement;
    cb.checked = wizard.draft.tests.some((test) => test.testId === id);
    cb.onchange = () => {
      const rest = wizard.draft.tests.filter((test) => test.testId !== id);
      const tests = cb.checked
        ? rest.concat([{
            testId: id,
            sortOrder: rest.length + 1,
            manual: "UNSET",
            openAt: "",
            closeAt: "",
            maxTries: 2,
            timeLimitMinutes: 0,
            phase: "SINGLE",
          }])
        : rest;
      onChange({ ...wizard, draft: { ...wizard.draft, tests } });
    };
    const code = el("span", { class: "lesson-code" }, TEST_TO_LESSON[id]);
    const title = el("span", { class: "picker-title" }, `${TEST_TITLES[id]} (${count} questions)`);
    row.append(cb, code, title);
    if (count === 0) row.append(el("span", { class: "sev-error" }, "no valid questions"));
    main.append(row);
  });
}

function stepConfig(main: HTMLElement, wizard: WizardState, onChange: (next: WizardState) => void): void {
  main.append(el("p", {}, "When each test opens, how many tries a student gets, and the timer. 0 minutes means no timer. Leave these as they are unless you are changing the schedule."));
  wizard.draft.tests.forEach((t, i) => {
    const box = el("section", { class: "release-card" });
    const phaseLabel = phaseOf(t.phase);
    box.append(el("h2", {}, phaseLabel === "SINGLE" ? TEST_TITLES[t.testId] : `${TEST_TITLES[t.testId]} (${phaseLabel})`));
    const phase = el("select") as HTMLSelectElement;
    for (const value of ["SINGLE", "PRE", "POST"] as AssessmentPhase[]) phase.append(new Option(value, value));
    phase.value = phaseLabel;
    phase.onchange = () => {
      const nextPhase = phaseOf(phase.value);
      const clash = wizard.draft.tests.some((other, index) => index !== i && other.testId === t.testId && phaseOf(other.phase) === nextPhase);
      if (clash) return;
      updateTest(wizard, i, { phase: nextPhase }, onChange);
    };
    box.append(el("label", {}, "Phase"), phase);
    if (phaseLabel !== "SINGLE" && !wizard.draft.tests.some((other) => other.testId === t.testId && phaseOf(other.phase) === (phaseLabel === "PRE" ? "POST" : "PRE"))) {
      const add = el("button", { type: "button" }, phaseLabel === "PRE" ? "Also assign POST" : "Also assign PRE");
      add.onclick = () => {
        const other = phaseLabel === "PRE" ? "POST" : "PRE";
        onChange({
          ...wizard,
          draft: {
            ...wizard.draft,
            tests: wizard.draft.tests.concat([{ ...t, phase: other, sortOrder: wizard.draft.tests.length + 1 }]),
          },
        });
      };
      box.append(add);
    }
    const manual = el("select") as HTMLSelectElement;
    for (const m of ["UNSET", "OPEN", "CLOSED", "AUTO"] as ReleaseManual[]) manual.append(new Option(m, m));
    manual.value = t.manual;
    manual.onchange = () => updateTest(wizard, i, { manual: manual.value as ReleaseManual }, onChange);
    box.append(el("label", {}, "Open, closed, or on a schedule"), manual);
    const open = field(box, "Open at", t.openAt, (v) => updateTest(wizard, i, { openAt: v }, onChange));
    const close = field(box, "Close at", t.closeAt, (v) => updateTest(wizard, i, { closeAt: v }, onChange));
    void open;
    void close;
    field(box, "Max attempts", String(t.maxTries), (v) => updateTest(wizard, i, { maxTries: Number(v) || 2 }, onChange));
    field(box, "Timer (minutes)", String(t.timeLimitMinutes), (v) =>
      updateTest(wizard, i, { timeLimitMinutes: Number(v) || 0 }, onChange),
    );
    main.append(box);
  });
}

function stepReview(main: HTMLElement, snap: DashboardSnapshot, wizard: WizardState, onLaunch: (plan: LaunchPlan) => void): void {
  const plan = buildLaunchPlan({
    draft: { ...wizard.draft, nowHst: new Date().toISOString(), actor: "instructor" },
    existingProgramIds: snap.programs.map((p) => p.programId).filter((id) => wizard.mode === "create" || id !== wizard.draft.programId),
    students: snap.students,
    questions: snap.questions,
  });
  main.append(el("p", {}, `${plan.program.programName} (${plan.program.programId}) · ${plan.program.status}`));
  main.append(el("p", {}, `${plan.students.length} students · ${plan.tests.length} tests`));
  main.append(el("p", { class: "mono" }, studentProgramUrl(plan.program.programId)));
  main.append(el("p", { class: "mono" }, instructorProgramUrl(plan.program.programId)));
  for (const t of plan.tests) {
    main.append(
      el(
        "p",
        {},
        `${t.title} ${phaseOf(t.phase)}: ${t.manual}, max ${t.maxTries}, timer ${t.timeLimitSec}s (${t.timeLimitSec / 60} min stored from minutes)`,
      ),
    );
  }
  if (wizard.mode === "edit") {
    const update = planAssignmentUpdate({
      programId: wizard.draft.programId,
      draft: { ...wizard.draft, nowHst: new Date().toISOString(), actor: "instructor" },
      memberships: snap.programStudents,
      programTests: snap.programTests,
      state: snap.programState,
    });
    main.append(el("h2", {}, "What will change"));
    main.append(el("p", {}, "Read this before you save. To add one student, that name should be the only addition. The other three lines should say none."));
    main.append(el("p", {}, `Students to add: ${update.addedStudents.join(", ") || "none"}`));
    main.append(el("p", {}, `Students to remove: ${update.removedStudents.join(", ") || "none"}`));
    main.append(el("p", {}, `Tests to add: ${update.addedTests.join(", ") || "none"}`));
    main.append(el("p", {}, `Tests to remove: ${update.removedTests.join(", ") || "none"}`));
    main.append(el("p", {}, "Lessons and tests already on this cohort stay attached. A new student gets those. You do not choose them again."));
    for (const b of update.blocking) main.append(el("p", { class: "sev-error" }, b));
  } else {
    main.append(el("h2", {}, "Sheet rows to add"));
    for (const row of plan.rows) {
      main.append(el("p", { class: "mono" }, `${row.tab}: ${row.values.join(" | ")}`));
    }
  }
  for (const w of plan.warnings) main.append(el("p", { class: "sev-warn" }, w));
  for (const b of plan.blocking) main.append(el("p", { class: "sev-error" }, b));
  const launch = el(
    "button",
    { type: "button", class: "primary", id: "btn-launch-program" },
    wizard.mode === "edit" ? "Save assignments" : "Launch Program",
  );
  launch.disabled = plan.blocking.length > 0;
  launch.onclick = () => onLaunch(plan);
  main.append(launch);
}

function updateTest(
  wizard: WizardState,
  i: number,
  patch: Partial<WizardDraft["tests"][number]>,
  onChange: (next: WizardState) => void,
): void {
  const tests = wizard.draft.tests.map((t, idx) => (idx === i ? { ...t, ...patch } : t));
  onChange({ ...wizard, draft: { ...wizard.draft, tests } });
}

function field(parent: HTMLElement, label: string, value: string, onInput: (v: string) => void, id?: string): HTMLInputElement {
  parent.append(el("label", {}, label));
  const attrs: Record<string, string> = { type: "text", value };
  if (id) attrs.id = id;
  const input = el("input", attrs) as HTMLInputElement;
  input.addEventListener("input", () => onInput(input.value));
  parent.append(input);
  return input;
}
