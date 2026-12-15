import type { ProgramStudentView, ProgramTestView, ReleaseOverrideView } from "../types";

export type WindowSource = "cohort" | "section" | "student";

export type EffectiveWindow = {
  openAt: string;
  dueAt: string;
  closeAt: string;
  source: WindowSource;
};

function activeOverride(
  overrides: ReleaseOverrideView[],
  test: Pick<ProgramTestView, "programId" | "testId" | "phase">,
  scope: "SECTION" | "STUDENT",
  scopeId: string,
): ReleaseOverrideView | undefined {
  const phase = test.phase || "SINGLE";
  return overrides.find((row) =>
    row.active &&
    row.programId === test.programId &&
    row.testId === test.testId &&
    row.phase === phase &&
    row.scope === scope &&
    row.scopeId === scopeId);
}

export function effectiveReleaseWindow(
  test: Pick<ProgramTestView, "programId" | "testId" | "phase" | "openAt" | "closeAt" | "dueAt">,
  student: Pick<ProgramStudentView, "username" | "sectionId"> | null,
  overrides: ReleaseOverrideView[],
): EffectiveWindow {
  const cohort: EffectiveWindow = {
    openAt: test.openAt || "",
    dueAt: test.dueAt || "",
    closeAt: test.closeAt || "",
    source: "cohort",
  };
  if (!student) return cohort;
  const section = student.sectionId
    ? activeOverride(overrides, test, "SECTION", student.sectionId)
    : undefined;
  const personal = activeOverride(overrides, test, "STUDENT", student.username);
  const chosen = personal || section;
  if (!chosen) return cohort;
  return {
    openAt: chosen.openAt,
    dueAt: chosen.dueAt,
    closeAt: chosen.closeAt,
    source: personal ? "student" : "section",
  };
}
