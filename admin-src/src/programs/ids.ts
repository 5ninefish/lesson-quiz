export type AssessmentPhase = "SINGLE" | "PRE" | "POST";

export function phaseOf(raw: string | null | undefined): AssessmentPhase {
  const value = String(raw || "").trim().toUpperCase();
  if (value === "PRE" || value === "POST") return value;
  return "SINGLE";
}

export const PROGRAM_ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizeProgramId(raw: string | null | undefined): string {
  return String(raw || "")
    .trim()
    .toLowerCase();
}

export function isValidProgramId(raw: string | null | undefined): boolean {
  const id = normalizeProgramId(raw);
  return PROGRAM_ID_RE.test(id);
}

/** Practice rows that are not a real cohort. They stay in the workbook and off the staff list. */
export function isStaffClutterProgram(program: { programId: string; programName: string }): boolean {
  const id = normalizeProgramId(program.programId);
  const name = String(program.programName || "").trim().toLowerCase();
  if (id === "preview" || name === "preview") return true;
  if (name.startsWith("teaching")) return true;
  if (/^walk\s*a$/.test(name) || /^walk\s*b$/.test(name)) return true;
  if (id === "walk-a" || id === "walk-b") return true;
  return false;
}

/** Cohorts staff work in now. Fall Interns stays in the workbook and off this picker. */
export function activePickerPrograms<T extends { programId: string; programName: string; status: string }>(programs: T[]): T[] {
  return programs.filter((program) => program.status === "ACTIVE" && program.programId !== "hokulani" && !isStaffClutterProgram(program));
}

export function suggestProgramId(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function minutesToSeconds(minutes: number): number {
  if (!Number.isFinite(minutes) || minutes < 0) return 0;
  return Math.round(minutes * 60);
}

export function secondsToMinutes(seconds: number): number {
  if (!Number.isFinite(seconds) || seconds <= 0) return 0;
  return seconds / 60;
}

export function formatHst(raw: string): string {
  const s = String(raw || "").trim();
  if (!s) return "—";
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return s;
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Pacific/Honolulu",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
  return `${formatted} HST`;
}

export function uniqueProgramId(base: string, existing: string[]): string {
  const stem = base.replace(/-copy(-\d+)?$/, "") || "program";
  let id = `${stem}-copy`;
  let n = 2;
  const taken = new Set(existing);
  while (taken.has(id) || !isValidProgramId(id)) {
    id = `${stem}-copy-${n}`;
    n += 1;
    if (n > 50) break;
  }
  return id;
}
