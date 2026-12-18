import { PROGRAM, SPRING_WORKBOOK_TABS, workbookTabUrl } from "../config";
import { activePickerPrograms, isStaffClutterProgram } from "../programs/ids";
import { summarizeProgram } from "../programs/summaries";
import { instructorProgramUrl, studentProgramUrl } from "../programs/urls";
import type { DashboardSnapshot, ProgramView } from "../types";
import { confirmDialog } from "./dialogs";
import { el } from "./dom";
import { SPREADSHEET_GUIDE, pageHeading } from "./help";

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

export function renderPrograms(
  main: HTMLElement,
  snap: DashboardSnapshot,
  selectedProgramId: string,
  opts: {
    canEdit: boolean;
    writeEnabled: boolean;
    signedIn: boolean;
    onOpen: (id: string) => void;
    onWizard: () => void;
    onEdit: (programId: string) => void;
    onLessons: (programId: string) => void;
    onArchive: (id: string) => void;
    onDuplicate: (id: string) => void;
    onInit: () => void;
    onSeed: () => void;
    walkthrough?: boolean;
  },
): void {
  pageHeading(main, "Programs", "programs");
  const guide = el("section", { class: "sheet-guide" });
  guide.append(el("h2", {}, "Tier 2 Spring 2027 workbook"));
  const workbook = el("p");
  workbook.append(el("a", {
    href: workbookTabUrl(SPRING_WORKBOOK_TABS.programs, PROGRAM.spreadsheetId),
    target: "_blank",
    rel: "noopener",
  }, "Open the live Spring workbook"));
  guide.append(workbook, el("p", {}, "Use the links below to open the cohort, roster, lesson, and test data that powers this dashboard."));
  const tabs: Array<[string, number, string]> = [
    ["Programs", SPRING_WORKBOOK_TABS.programs, "Cohort list. Tier 2 Spring 2027 is the current cohort."],
    ["ProgramStudents", SPRING_WORKBOOK_TABS.students, "Usernames and section. Feb 10 session and Feb 11 session are stored as 2027-02-10 and 2027-02-11."],
    ["ProgramTests", SPRING_WORKBOOK_TABS.tests, "PRE and POST visible-from, due, and access close for the cohort."],
    ["ProgramLessons", SPRING_WORKBOOK_TABS.lessons, "Which lessons this cohort can open, and when."],
    ["ReleaseOverrides", SPRING_WORKBOOK_TABS.overrides, "Section and student windows. A blank row is not an assignment."],
  ];
  for (const [label, gid, note] of tabs) {
    const row = el("p");
    row.append(el("a", { href: workbookTabUrl(gid, PROGRAM.spreadsheetId), target: "_blank", rel: "noopener" }, label));
    row.append(document.createTextNode(` — ${note}`));
    guide.append(row);
  }
  guide.append(el("h2", {}, "How to use the spreadsheet"));
  const steps = el("div", { class: "help-body" });
  steps.textContent = SPREADSHEET_GUIDE;
  guide.append(steps);
  main.append(guide);
  if (!snap.programTablesPresent) {
    main.append(
      el(
        "p",
        { class: "muted" },
        `Missing tabs: ${snap.missingProgramTables.join(", ")}. Creates only those four tabs. Do not run setup().`,
      ),
    );
    main.append(
      el(
        "p",
        { class: "muted" },
        opts.signedIn
          ? "Click the button below. Google will ask for permission to edit the live workbook, then the four tabs are created."
          : "Sign in first, then you can create the program tabs.",
      ),
    );
    const init = el("button", { type: "button", class: "primary" }, "Initialize Program Launcher");
    init.disabled = !opts.signedIn;
    init.onclick = () => opts.onInit();
    main.append(init);
    return;
  }

  if (!opts.walkthrough) {
    const create = el("button", { type: "button", class: "primary program-create" }, "Create program");
    create.onclick = () => opts.onWizard();
    main.append(create);
    const hasHokulani = snap.programs.some((p) => p.programId === "hokulani");
    if (!hasHokulani) {
      const seed = el("button", { type: "button", class: "program-create" }, "Seed Hōkūlani");
      seed.disabled = !opts.writeEnabled;
      seed.onclick = () => opts.onSeed();
      main.append(seed);
    }
  }

  const visible = snap.programs.filter((item) => !isStaffClutterProgram(item) && item.programId !== "hokulani");
  for (const program of visible) {
    const sum = summarizeProgram(snap, program);
    const card = el("section", { class: "program-card" });
    if (program.programId === selectedProgramId) card.classList.add("selected");
    card.append(el("h2", {}, program.programName));
    card.append(el("p", { class: "muted" }, `${program.programId} · ${program.status}`));
    card.append(
      el(
        "p",
        {},
        `${sum.activeStudents}/${sum.assignedStudents} students · ${sum.enabledTests} tests · open ${sum.openTests} · scheduled ${sum.scheduledTests} · closed ${sum.closedTests} · hidden ${sum.hiddenTests}`,
      ),
    );
    card.append(el("p", {}, `Active attempts ${sum.activeAttempts} · Students missing a test ${sum.missingStudents}`));
    card.append(el("p", { class: "mono" }, sum.studentUrl));
    card.append(el("p", { class: "mono" }, sum.instructorUrl));
    card.append(el("p", { class: "muted" }, `Updated ${program.updatedAtHst} ${program.updatedBy}`));
    const actions = el("div", { class: "toolbar" });
    const open = el("button", { type: "button" }, "Open dashboard");
    open.onclick = () => opts.onOpen(program.programId);
    const copyS = el("button", { type: "button" }, "Copy student link");
    copyS.onclick = () => void copyText(studentProgramUrl(program.programId));
    const copyI = el("button", { type: "button" }, "Copy instructor link");
    copyI.onclick = () => void copyText(instructorProgramUrl(program.programId));
    const edit = el("button", { type: "button" }, "Edit assignments");
    edit.onclick = () => opts.onEdit(program.programId);
    const lessons = el("button", { type: "button" }, "Edit lessons");
    lessons.onclick = () => opts.onLessons(program.programId);
    const arch = el("button", { type: "button" }, "Archive");
    arch.disabled = program.status === "ARCHIVED";
    arch.onclick = () => {
      confirmDialog({
        title: `Archive ${program.programName}?`,
        body: "Archiving never deletes records. Confirm to mark ARCHIVED.",
        onConfirm: () => opts.onArchive(program.programId),
      });
    };
    const dup = el("button", { type: "button" }, "Duplicate configuration");
    dup.onclick = () => opts.onDuplicate(program.programId);
    actions.append(open, copyS, copyI);
    if (!opts.walkthrough) actions.append(edit, lessons, arch, dup);
    card.append(actions);
    if (opts.walkthrough) {
      card.append(el("p", { class: "muted" }, "Roster and program edits are off in this demo."));
    }
    main.append(card);
  }
}

export function duplicateConfig(source: ProgramView): { name: string; idHint: string } {
  return { name: `${source.programName} copy`, idHint: `${source.programId}-copy` };
}
