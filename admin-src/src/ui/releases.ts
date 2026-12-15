import { formatHst, phaseOf, secondsToMinutes } from "../programs/ids";
import { releaseMutation } from "../releases/mutations";
import { WALKTHROUGH_PROGRAM_ID } from "../spring/walkthrough";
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
  pageHeading(main, "Releases", "releases");
  if (programId === WALKTHROUGH_PROGRAM_ID) {
    main.append(
      el(
        "p",
        {},
        "Jan 16 kickoff: the ten PREs are Open. POSTs are Upcoming. Later lessons are Upcoming on Lessons & tests. Technology stays Instructor-led. This demo cohort does not change live release rules.",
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
  const card = el("section", { class: "release-card" });
  const phase = phaseOf(t.phase);
  const phaseLabel = phase === "SINGLE" ? "Single sitting" : phase;
  card.append(el("h2", {}, `${t.title} · ${phaseLabel}`));
  card.append(el("p", { class: "muted" }, `${t.testId} · ${phaseLabel} · ${t.stateLabel} · Manual ${t.manual}`));
  const meta = el("p");
  meta.textContent = `Window ${formatHst(t.openAt)} → ${formatHst(t.closeAt)} · Max ${t.maxTries} · Timer ${secondsToMinutes(t.timeLimitSec)} min (${t.timeLimitSec}s)`;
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
  add("Schedule window", () => schedule(t, actor, onApply));
  add("Set attempts", () => attempts(t, actor, onApply));
  add("Set time limit", () => timer(t, actor, onApply));
  add("Return to legacy default", () => previewAction(t, "unset", actor, onApply));
  const missing = el("button", { type: "button" }, "View missing students");
  missing.onclick = () => {
    const btn = document.querySelector<HTMLButtonElement>('#nav button[data-screen="missing"]');
    btn?.click();
  };
  actions.append(missing);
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

function schedule(t: ProgramTestView, actor: string, onApply: (preview: MutationPreview) => void): void {
  const openAt = window.prompt("Open at", t.openAt) || "";
  const closeAt = window.prompt("Close at", t.closeAt) || "";
  const planned = releaseMutation({
    current: t,
    action: "schedule",
    openAt,
    closeAt,
    actor,
    nowHst: new Date().toISOString(),
  });
  confirmDialog({
    title: `Schedule ${t.title}`,
    body: `${openAt || "no open time"} → ${closeAt || "no close time"}\n\nThis saves on the workbook this page is reading.`,
    confirmLabel: "Save",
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
  box.append(el("h3", {}, "Makeup window"));
  box.append(el("p", { class: "muted" }, "Set visible-from, due, and access close for the cohort, one section, or one named student. A student window wins, then the section, then the cohort. Clearing a window falls back to the next level. Due does not open or close access."));
  const scope = el("select", { id: `window-scope-${t.rowNumber}` }) as HTMLSelectElement;
  scope.append(el("option", { value: "cohort" }, "Cohort"));
  scope.append(el("option", { value: "section" }, "Section"));
  scope.append(el("option", { value: "student" }, "One student"));
  const section = el("input", { id: `window-section-${t.rowNumber}`, placeholder: "section id" }) as HTMLInputElement;
  const username = el("input", { id: `window-user-${t.rowNumber}`, placeholder: "username" }) as HTMLInputElement;
  const openAt = el("input", { id: `window-open-${t.rowNumber}`, placeholder: "visible from" }) as HTMLInputElement;
  const dueAt = el("input", { id: `window-due-${t.rowNumber}`, placeholder: "due" }) as HTMLInputElement;
  const closeAt = el("input", { id: `window-close-${t.rowNumber}`, placeholder: "access close" }) as HTMLInputElement;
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
    openAt.value = stored?.openAt || t.openAt || "";
    dueAt.value = stored?.dueAt || t.dueAt || "";
    closeAt.value = stored?.closeAt || t.closeAt || "";
    clear.disabled = !canWrite || chosen === "cohort" || !stored;
    if (chosen === "cohort") status.textContent = "Cohort dates. A section or student window replaces these for the people it names.";
    else if (stored) status.textContent = `Stored ${chosen} window. Clear falls back to the next level.`;
    else status.textContent = `No ${chosen} window yet. Dates shown are the cohort. Saving stores this ${chosen}.`;
  };
  for (const node of [scope, section, username, openAt, dueAt, closeAt]) node.disabled = !canWrite;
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
      openAt: openAt.value.trim(),
      dueAt: dueAt.value.trim(),
      closeAt: closeAt.value.trim(),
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
  const students = snap.programStudents.filter((row) => row.programId === t.programId && row.active).slice(0, 8);
  if (students.length) {
    const table = el("table");
    const head = el("tr");
    for (const label of ["Student", "Section", "Visible from", "Due", "Access close", "Source"]) head.append(el("th", {}, label));
    table.append(head);
    for (const student of students) {
      const window = effectiveReleaseWindow(t, student, snap.releaseOverrides);
      const row = el("tr");
      for (const value of [student.username, student.sectionId || "—", window.openAt || "—", window.dueAt || "—", window.closeAt || "—", window.source]) {
        row.append(el("td", {}, value));
      }
      table.append(row);
    }
    box.append(table);
  }
  box.append(status, scope, section, username, openAt, dueAt, closeAt, save, clear);
  return box;
}
