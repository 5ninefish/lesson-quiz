import { fetchExam, fetchStaffKey, renderExam } from "../../../lessons/spring-2027/staff-preview.mjs";
import { studentSuggestions } from "../programs/student-match";
import { getAccessToken } from "../auth/google-token";
import { formatHstLabel, hstInputToIso, isoToHstInput } from "../programs/hst";
import { phaseOf, secondsToMinutes } from "../programs/ids";
import { releaseMutation } from "../releases/mutations";
import { sectionOptionLabel, usesSpringSchedule } from "../spring/schedule";
import type { DashboardSnapshot, MutationPreview, ProgramTestView } from "../types";
import { effectiveReleaseWindow } from "../workbook/release-windows";
import { confirmDialog } from "./dialogs";
import { el } from "./dom";
import { pageHeading } from "./help";

export type ReleaseWindowRequest = {
  programId: string;
  testId: string;
  phase: "SINGLE" | "PRE" | "POST";
  scope: "cohort" | "section" | "student";
  sectionId: string;
  username: string;
  openAt: string;
  dueAt: string;
  closeAt: string;
  clear: boolean;
  manual: ProgramTestView["manual"];
  maxTries: number;
  timeLimitSec: number;
  expectedCohort: { manual: string; openAt: string; dueAt: string; closeAt: string; maxTries: string; timeLimitSec: string };
  expectedScope: { openAt: string; dueAt: string; closeAt: string };
};

export function renderReleases(
  main: HTMLElement,
  snap: DashboardSnapshot,
  programId: string,
  canWrite: boolean,
  actor: string,
  onApply: (preview: MutationPreview) => void,
  onWindow?: (request: ReleaseWindowRequest) => void,
): void {
  pageHeading(main, "Tests", "releases");
  if (usesSpringSchedule(programId)) {
    main.append(
      el(
        "p",
        {},
        "Spring dates come from this cohort's workbook rows. A makeup window can cover the cohort, one section, or one named student. Technology stays instructor-led and has no test.",
      ),
    );
  }
  main.append(
    el(
      "p",
      { class: "muted" },
      canWrite
        ? "Open, close, schedule, attempts, and timer write ProgramTests after confirmation."
        : "Read-only. Enable editing (workbook editors only) to change releases. Quiz Admin is no longer required once writes are on.",
    ),
  );
  const tests = snap.programTests
    .filter((t) => t.programId === programId)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.rowNumber - b.rowNumber);
  const seen = new Set<string>();
  const unique = tests.filter((t) => {
    const key = `${t.programId}::${t.testId}::${phaseOf(t.phase)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  if (!unique.length) {
    main.append(el("p", {}, "No ProgramTests for this program. Seed or launch first."));
    return;
  }
  if (unique.length < tests.length) {
    main.append(
      el(
        "p",
        { class: "muted" },
        "A repeated row for the same program, test, and phase is not shown again. Data Health still lists that row. PRE and POST stay separate.",
      ),
    );
  }
  for (const t of unique) main.append(testCard(t, snap, canWrite, actor, onApply, onWindow));
}

function testCard(
  t: ProgramTestView,
  snap: DashboardSnapshot,
  canWrite: boolean,
  actor: string,
  onApply: (preview: MutationPreview) => void,
  onWindow?: (request: ReleaseWindowRequest) => void,
): HTMLElement {
  const card = el("details", { class: "release-card" });
  const phase = phaseOf(t.phase);
  const phaseLabel = phase === "SINGLE" ? "Single sitting" : phase;
  card.append(el("summary", {}, `${t.title} · ${phaseLabel}`));
  card.append(el("p", { class: "muted" }, `${t.testId} · ${phaseLabel} · ${t.stateLabel} · Manual ${t.manual}`));
  const meta = el("p");
  meta.textContent = `Window ${formatHstLabel(t.openAt)} → ${formatHstLabel(t.closeAt)} · Max ${t.maxTries} · Timer ${secondsToMinutes(t.timeLimitSec)} min (${t.timeLimitSec}s)`;
  const submitted = snap.results.filter((row) => row.complete && row.programId === t.programId && String(row.testId || row.rawTestId || "").toUpperCase() === t.testId.toUpperCase() && phaseOf(row.phase) === phase).length;
  card.append(el("p", {}, `Completion: ${submitted} submitted result${submitted === 1 ? "" : "s"} for this assessment and phase.`));
  card.append(meta);
  const actions = el("div", { class: "toolbar" });
  const add = (label: string, fn: () => void) => {
    const b = el("button", { type: "button" }, label);
    b.disabled = !canWrite;
    b.onclick = fn;
    actions.append(b);
  };
  add("Open now", () => previewAction(t, "open", actor, onApply));
  add("Close now", () => previewAction(t, "close", actor, onApply));
  add("Set attempts", () => attempts(t, actor, onApply));
  add("Set time limit", () => timer(t, actor, onApply));
  add("Return to legacy default", () => previewAction(t, "unset", actor, onApply));
  const missing = el("button", { type: "button" }, "View missing students");
  missing.onclick = () => {
    const btn = document.querySelector<HTMLButtonElement>('#nav button[data-screen="missing"]');
    btn?.click();
  };
  const preview = el("button", { type: "button", id: `preview-${phase.toLowerCase()}-${t.rowNumber}` }, `Preview ${phase === "SINGLE" ? "test" : phase}`);
  preview.onclick = () => showExamPreview(t);
  actions.append(missing, preview);
  card.append(actions);
  card.append(windowForm(t, snap, canWrite, onWindow));
  return card;
}

function previewAction(
  t: ProgramTestView,
  action: "open" | "close" | "unset",
  actor: string,
  onApply: (preview: MutationPreview) => void,
  onWindow?: (request: ReleaseWindowRequest) => void,
): void {
  const planned = releaseMutation({
    current: t,
    action,
    actor,
    nowHst: new Date().toISOString(),
  });
  const verb = action === "open" ? "Open" : action === "close" ? "Close" : "Update";
  confirmDialog({
    title: `${verb} ${t.title}`,
    body: `${t.title} is ${t.manual} and will become ${planned.next.manual}.\n\nThis saves on the workbook this page is reading.`,
    confirmLabel: verb === "Open" ? "Open test" : "Save",
    onConfirm: () => onApply(planned.preview),
  });
}

function attempts(t: ProgramTestView, actor: string, onApply: (preview: MutationPreview) => void): void {
  const raw = window.prompt("Maximum attempts (whole number, at least 1)", String(t.maxTries));
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) return;
  const planned = releaseMutation({
    current: t,
    action: "attempts",
    maxTries: n,
    actor,
    nowHst: new Date().toISOString(),
  });
  confirmDialog({
    title: `Set attempts for ${t.title}`,
    body: `${t.maxTries} → ${n}`,
    confirmLabel: "Save",
    onConfirm: () => onApply(planned.preview),
  });
}

function timer(t: ProgramTestView, actor: string, onApply: (preview: MutationPreview) => void): void {
  const raw = window.prompt("Time limit in minutes (0 = none)", String(secondsToMinutes(t.timeLimitSec)));
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return;
  const planned = releaseMutation({
    current: t,
    action: "timer",
    timeLimitMinutes: n,
    actor,
    nowHst: new Date().toISOString(),
  });
  confirmDialog({
    title: `Set timer for ${t.title}`,
    body: `${secondsToMinutes(t.timeLimitSec)} min → ${n} min`,
    confirmLabel: "Save",
    onConfirm: () => onApply(planned.preview),
  });
}

function windowForm(
  t: ProgramTestView,
  snap: DashboardSnapshot,
  canWrite: boolean,
  onWindow?: (request: ReleaseWindowRequest) => void,
): HTMLElement {
  const phase = phaseOf(t.phase);
  const box = el("div", { class: "release-window" });
  box.append(el("h3", {}, "Visible from, due, and access close"));
  box.append(el("p", { class: "muted" }, "These three times are the schedule. A student window wins, then the section, then the cohort. Clearing a window falls back to the next level. Due does not open or close access. Open now and Close now still change the manual state without typing dates."));
  if ((t.testId === "COL-SERV" || t.testId === "COL-EARLY") && phase === "POST") {
    box.append(el("p", {}, "Automatic section schedule: a student in the Feb 10 session opens on Feb 10, and a student in the Feb 11 session opens on Feb 11. Unassigned students stay closed until a section or a student window is saved."));
  }
  const scope = el("select", { id: `window-scope-${t.rowNumber}` }) as HTMLSelectElement;
  scope.append(el("option", { value: "cohort" }, "Cohort"));
  scope.append(el("option", { value: "section" }, "Section"));
  scope.append(el("option", { value: "student" }, "One student"));
  const members = snap.programStudents.filter((row) => row.programId === t.programId && row.active);
  const sections = [...new Set(members.map((row) => (row.sectionId || "").trim()).filter(Boolean))].sort();
  const section = el("select", { id: `window-section-${t.rowNumber}` }) as HTMLSelectElement;
  section.append(el("option", { value: "" }, sections.length ? "Choose a section" : "No sections assigned yet"));
  for (const id of sections) section.append(el("option", { value: id }, sectionOptionLabel(id)));
  const emailOf = new Map(snap.students.map((student) => [student.username, student.email || ""]));
  const cohortRows = members.map((row) => ({
    username: row.username,
    email: emailOf.get(row.username) || "",
    sectionId: row.sectionId || "",
  }));
  const userSearch = el("input", {
    id: `window-user-search-${t.rowNumber}`,
    type: "search",
    placeholder: "Type a name, email, or section",
    role: "combobox",
    "aria-autocomplete": "list",
    "aria-expanded": "false",
  }) as HTMLInputElement;
  const username = el("select", { id: `window-user-${t.rowNumber}`, class: "student-choice" }) as HTMLSelectElement;
  username.append(el("option", { value: "" }, "Choose a student"));
  const suggest = el("ul", { id: `window-user-list-${t.rowNumber}`, role: "listbox" });
  const suggestNote = el("p", { class: "muted", id: `window-user-note-${t.rowNumber}` });
  let activeIndex = -1;
  const paintSuggestions = () => {
    const found = studentSuggestions(userSearch.value, cohortRows);
    suggest.replaceChildren();
    activeIndex = -1;
    if (!userSearch.value.trim()) {
      suggestNote.textContent = username.value ? `Selected ${username.value}` : "Suggestions stay inside this cohort.";
      userSearch.setAttribute("aria-expanded", "false");
      return;
    }
    if (found.empty) {
      suggestNote.textContent = "No matches in this cohort.";
      userSearch.setAttribute("aria-expanded", "false");
      return;
    }
    suggestNote.textContent = "";
    userSearch.setAttribute("aria-expanded", "true");
    found.matches.forEach((row, index) => {
      const item = el("li", { role: "option", id: `window-user-opt-${t.rowNumber}-${index}` }, `${row.username}${row.email ? ` · ${row.email}` : ""} · ${sectionOptionLabel(row.sectionId)}`);
      item.onclick = () => chooseStudent(row.username);
      suggest.append(item);
    });
  };
  const chooseStudent = (value: string) => {
    if (![...username.options].some((option) => option.value === value)) username.append(el("option", { value }, value));
    username.value = value;
    userSearch.value = value;
    paintSuggestions();
    loadScope();
  };
  userSearch.addEventListener("input", () => {
    if (username.value && username.value !== userSearch.value.trim()) username.value = "";
    paintSuggestions();
  });
  userSearch.addEventListener("keydown", (event) => {
    const items = [...suggest.querySelectorAll("li")];
    if (event.key === "Escape") {
      suggest.replaceChildren();
      userSearch.setAttribute("aria-expanded", "false");
      return;
    }
    if (!items.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      activeIndex = event.key === "ArrowDown" ? Math.min(items.length - 1, activeIndex + 1) : Math.max(0, activeIndex - 1);
      items.forEach((item, index) => item.setAttribute("aria-selected", index === activeIndex ? "true" : "false"));
      userSearch.setAttribute("aria-activedescendant", items[activeIndex].id);
    }
    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      const picked = foundUsername(items[activeIndex].textContent || "");
      if (picked) chooseStudent(picked);
    }
  });
  function foundUsername(label: string): string {
    const name = label.split(" · ")[0].trim();
    return cohortRows.some((row) => row.username === name) ? name : "";
  }
  const openAt = el("input", { id: `window-open-${t.rowNumber}`, type: "datetime-local" }) as HTMLInputElement;
  const dueAt = el("input", { id: `window-due-${t.rowNumber}`, type: "datetime-local" }) as HTMLInputElement;
  const closeAt = el("input", { id: `window-close-${t.rowNumber}`, type: "datetime-local" }) as HTMLInputElement;
  const effective = el("p", { id: `window-effective-${t.rowNumber}` });
  const status = el("p", { class: "muted", id: `window-status-${t.rowNumber}` });
  const clear = el("button", { type: "button" }, "Clear override") as HTMLButtonElement;
  const loadScope = () => {
    const chosen = scope.value as ReleaseWindowRequest["scope"];
    const scopeId = chosen === "student" ? username.value.trim().toLowerCase() : section.value.trim().toLowerCase();
    const stored = chosen === "cohort" ? undefined : snap.releaseOverrides.find((row) =>
      row.programId === t.programId &&
      row.testId === t.testId &&
      row.phase === phase &&
      row.scope === (chosen === "student" ? "STUDENT" : "SECTION") &&
      row.scopeId === scopeId);
    openAt.value = isoToHstInput(stored?.openAt || t.openAt || "");
    dueAt.value = isoToHstInput(stored?.dueAt || t.dueAt || "");
    closeAt.value = isoToHstInput(stored?.closeAt || t.closeAt || "");
    const audience = chosen === "student"
      ? members.find((row) => row.username === username.value)
      : chosen === "section"
        ? members.find((row) => row.sectionId === section.value)
        : null;
    if (audience) {
      const shown = effectiveReleaseWindow(t, audience, snap.releaseOverrides);
      effective.textContent = `Effective for ${audience.username}: visible ${formatHstLabel(shown.openAt)}, due ${formatHstLabel(shown.dueAt)}, close ${formatHstLabel(shown.closeAt)}. Source: ${shown.source}.`;
    } else if (chosen === "cohort") {
      effective.textContent = `Cohort dates: visible ${formatHstLabel(t.openAt)}, due ${formatHstLabel(t.dueAt || "")}, close ${formatHstLabel(t.closeAt)}. Source: cohort.`;
    } else {
      effective.textContent = "Choose a section or student to see the effective dates and where they come from.";
    }
    clear.disabled = !canWrite || chosen === "cohort" || !stored;
    if (chosen === "cohort") status.textContent = "Cohort dates. A section or student window replaces these for the people it names.";
    else if (stored) status.textContent = `Stored ${chosen} window. Clear falls back to the next level.`;
    else status.textContent = `No ${chosen} window yet. Dates shown are the cohort. Saving stores this ${chosen}.`;
  };
  for (const node of [scope, section, username, userSearch, openAt, dueAt, closeAt]) node.disabled = !canWrite;
  const save = el("button", { type: "button" }, "Save window") as HTMLButtonElement;
  save.disabled = !canWrite;
  scope.addEventListener("change", loadScope);
  section.addEventListener("change", loadScope);
  username.addEventListener("change", loadScope);
  const send = (doClear: boolean) => {
    if (!onWindow) return;
    const chosen = scope.value as ReleaseWindowRequest["scope"];
    const scopeId = chosen === "student" ? username.value.trim().toLowerCase() : section.value.trim().toLowerCase();
    const current = snap.releaseOverrides.find((row) =>
      row.programId === t.programId &&
      row.testId === t.testId &&
      row.phase === phase &&
      row.scope === (chosen === "student" ? "STUDENT" : "SECTION") &&
      row.scopeId === scopeId);
    onWindow({
      programId: t.programId,
      testId: t.testId,
      phase,
      scope: chosen,
      sectionId: section.value.trim().toLowerCase(),
      username: username.value.trim().toLowerCase(),
      openAt: hstInputToIso(openAt.value),
      dueAt: hstInputToIso(dueAt.value),
      closeAt: hstInputToIso(closeAt.value),
      clear: doClear,
      manual: t.manual,
      maxTries: t.maxTries,
      timeLimitSec: t.timeLimitSec,
      expectedCohort: {
        manual: t.manual,
        openAt: t.openAt || "",
        dueAt: t.dueAt || "",
        closeAt: t.closeAt || "",
        maxTries: String(t.maxTries),
        timeLimitSec: String(t.timeLimitSec),
      },
      expectedScope: {
        openAt: current?.openAt || "",
        dueAt: current?.dueAt || "",
        closeAt: current?.closeAt || "",
      },
    });
  };
  save.onclick = () => send(false);
  clear.onclick = () => send(true);
  loadScope();
  paintSuggestions();
  box.append(
    el("p", { class: "muted" }, "Times are Hawaii time. Section means the student's cohort session group. Feb 10 session and Feb 11 session are the scheduled sessions that set the section-specific POST windows. Unassigned is a student with no session yet."),
    status,
    el("label", {}, "Scope "),
    scope,
    el("label", {}, "Section "),
    section,
    el("label", {}, "Find student "),
    userSearch,
    suggest,
    suggestNote,
    username,
    el("label", {}, "Visible from "),
    openAt,
    el("label", {}, "Due "),
    dueAt,
    el("label", {}, "Access close "),
    closeAt,
    effective,
    save,
    clear,
  );
  return box;
}

function showExamPreview(test: ProgramTestView): void {
  const phase = phaseOf(test.phase);
  const overlay = el("div", { class: "dialog-overlay", id: "dialog-overlay" });
  const box = el("div", { class: "dialog", role: "dialog", "aria-modal": "true", "aria-label": `Preview ${phase}` });
  const back = el("button", { type: "button" }, "Back");
  back.onclick = () => overlay.remove();
  box.append(back);
  const token = getAccessToken();
  if (!token) {
    box.append(el("p", {}, "Sign in on this dashboard to preview the exam. A link alone does not open it."));
  } else {
    box.append(el("p", {}, "Loading."));
    void Promise.all([fetchExam(token, test.testId), fetchStaffKey(token, test.testId)]).then(([result, key]) => {
      box.querySelector("p")?.remove();
      if (!result.ok) {
        box.append(el("p", {}, "The instructor sign-in could not read this exam."));
        return;
      }
      renderExam(box, phase, test.title, result.questions, key);
    });
  }
  overlay.append(box);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.remove();
  });
  document.body.append(overlay);
}
