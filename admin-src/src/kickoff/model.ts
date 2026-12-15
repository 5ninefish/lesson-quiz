import { WALKTHROUGH_ASSESSMENTS } from "../spring/walkthrough";

/**
 * Synthetic kickoff preview.
 *
 * Dates on this page stay in the browser. The instructor command in Code.gs
 * stores the same visible-from, due, and access-close fields for a cohort,
 * a section, or one named student. Student overrides win, then section, then
 * cohort. Clearing a level falls back to the next. Due does not change access.
 */
export const BACKEND_GAP =
  "This page keeps its own synthetic dates so the Jan 16 preview can show the workflow. The instructor command stores visible-from, due, and access-close for the cohort, a section, or one named student. A cleared student override falls back to that student's section, then to the cohort. Due does not open or close access. Attempt limits stay on the cohort row.";

export const COURSE_ID = "hokulani-spring-2027";
export const COURSE_NAME = "Hōkūlani Spring Internship";
export const COHORT_ID = "spring-2027-walkthrough";
export const COHORT_NAME = "Spring 2027 staff walkthrough";

export const SECTIONS = [
  { id: "section-a", label: "Section A — Honolulu" },
  { id: "section-b", label: "Section B — Hilo" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
export const EVERYONE = "everyone";
export type ReleaseAudience = SectionId | typeof EVERYONE;

export const INSTRUCTOR_CLOCK = "2027-01-16T10:00:00-10:00";
export const DEFAULT_PREVIEW_DATE = INSTRUCTOR_CLOCK;

export type ReleaseDates = {
  visibleFrom: string;
  due: string;
  accessClose: string;
};

export const KICKOFF_DATES: ReleaseDates = {
  visibleFrom: "2027-01-16T00:00:00-10:00",
  due: "2027-01-23T23:59:00-10:00",
  accessClose: "2027-01-30T23:59:00-10:00",
};

export const SECTION_B_VISIBLE = "2027-01-18T08:00:00-10:00";
export const SECTION_B_ESSAY_CLOSE = "2027-02-02T23:59:00-10:00";

export type AssignmentKind = "lesson" | "pre" | "essay" | "fixture" | "post";

export type Assignment = {
  id: string;
  title: string;
  kind: AssignmentKind;
  interactive: boolean;
  moduleId: string;
  testId?: string;
  phase?: "PRE" | "POST";
};

export type AttemptRecord = {
  id: string;
  assignmentId: string;
  status: "in_flight" | "done";
  startedAt: string;
};

export type ProgressRecord = {
  username: string;
  name: string;
  email: string;
  sectionId: SectionId;
  missingAssignmentIds: string[];
  submittedAssignmentIds: string[];
  attempts: AttemptRecord[];
};

export type PeopleKind = "duplicate" | "invalid" | "matched" | "eligible";

export type PeopleRow = {
  name: string;
  email: string;
  kind: PeopleKind;
  label: string;
};

export type Filters = {
  sectionId: SectionId | "all";
  status: "all" | "missing" | "submitted";
  assignmentId: string;
  query: string;
};

export type InstructorScreen = "home" | "modules" | "item" | "release" | "people" | "progress" | "settings";
export type StudentScreen = "student-home" | "student-modules" | "student-tests" | "student-fixture";
export type AppScreen = InstructorScreen | StudentScreen;

export type PreviewState = {
  sectionId: SectionId;
  date: string;
  origin: { screen: InstructorScreen; filters: Filters };
};

export type ReleaseDraft = {
  assignmentId: string;
  sectionId: ReleaseAudience;
  studentUsername: string;
  dates: ReleaseDates;
  step: "edit" | "review";
};

export type KickoffState = {
  mode: "instructor" | "student" | "preview";
  screen: AppScreen;
  filters: Filters;
  itemId: string | null;
  release: ReleaseDraft | null;
  preview: PreviewState | null;
  attemptId: string | null;
  fixtureId: string | null;
  studentClock: { sectionId: SectionId; date: string };
  cohortDates: Record<string, ReleaseDates>;
  sectionOverrides: Record<string, Record<string, ReleaseDates>>;
  studentOverrides: Record<string, Record<string, ReleaseDates>>;
  peopleReview: PeopleKind | "all";
};

export type Action =
  | { type: "nav"; screen: InstructorScreen }
  | { type: "studentNav"; screen: StudentScreen }
  | { type: "openItem"; assignmentId: string }
  | { type: "openRelease"; assignmentId: string; sectionId?: ReleaseAudience }
  | { type: "setReleaseSection"; sectionId: ReleaseAudience }
  | { type: "setReleaseStudent"; username: string }
  | { type: "clearRelease" }
  | { type: "reviewRelease"; dates: ReleaseDates }
  | { type: "applyRelease" }
  | { type: "backToEdit" }
  | { type: "setFilters"; filters: Partial<Filters> }
  | { type: "showMissing"; assignmentId: string }
  | { type: "openAttempt"; attemptId: string }
  | { type: "closeAttempt" }
  | { type: "enterPreview" }
  | { type: "setPreview"; sectionId?: SectionId; date?: string }
  | { type: "exitPreview" }
  | { type: "setStudentClock"; sectionId?: SectionId; date?: string }
  | { type: "openFixture"; assignmentId: string }
  | { type: "setPeopleReview"; kind: PeopleKind | "all" };

const FIRST = ["Malia", "Keoni", "Noelani", "Leilani", "Kainoa", "Hoku", "Nalani", "Ikaika", "Kalea", "Moana", "Ailana", "Kalani", "Nainoa", "Pua", "Keahi", "Mahina", "Olina", "Tua"];
const LAST = ["Kealoha", "Wong", "Silva", "Nakamura", "Costa", "Young", "Parker", "Medeiros", "Ahn", "Bishop"];

export const ESSAY_ID = "essay:nurturing-our-gifts";
export const ESSAY_TITLE = "Nurturing Our Gifts";

export const FIXTURES: Assignment[] = [
  { id: "fixture:kickoff-check-in", title: "Synthetic kickoff check-in", kind: "fixture", interactive: true, moduleId: "mod-jan-16" },
  { id: "fixture:section-pulse", title: "Synthetic section pulse", kind: "fixture", interactive: true, moduleId: "mod-jan-16" },
  { id: "fixture:ready-check", title: "Synthetic ready check", kind: "fixture", interactive: true, moduleId: "mod-jan-21" },
];

export const FIXTURE_PROMPTS: Record<string, { prompt: string; choices: string[] }> = {
  "fixture:kickoff-check-in": {
    prompt: "Synthetic check-in. This is not a course assessment. Choose the sample line.",
    choices: ["Sample line A", "Sample line B"],
  },
  "fixture:section-pulse": {
    prompt: "Synthetic section pulse. This is not a course assessment. Choose the sample line.",
    choices: ["Sample line A", "Sample line B"],
  },
  "fixture:ready-check": {
    prompt: "Synthetic ready check. This is not a course assessment. Choose the sample line.",
    choices: ["Sample line A", "Sample line B"],
  },
};

const PRE_ASSIGNMENTS: Assignment[] = WALKTHROUGH_ASSESSMENTS.map((item) => ({
  id: `pre:${item.testId}`,
  title: item.title,
  kind: "pre" as const,
  interactive: false,
  moduleId: "mod-jan-16",
  testId: item.testId,
  phase: "PRE" as const,
}));

const POST_ASSIGNMENTS: Assignment[] = WALKTHROUGH_ASSESSMENTS.map((item) => ({
  id: `post:${item.testId}`,
  title: item.title,
  kind: "post" as const,
  interactive: false,
  moduleId: "mod-later-post",
  testId: item.testId,
  phase: "POST" as const,
}));

const ESSAY: Assignment = {
  id: ESSAY_ID,
  title: ESSAY_TITLE,
  kind: "essay",
  interactive: false,
  moduleId: "mod-jan-16",
};

const GOAL: Assignment = {
  id: "lesson:spring-goal-setting",
  title: "Goal Setting (Hōkūlani Mindset)",
  kind: "lesson",
  interactive: false,
  moduleId: "mod-jan-16",
};

export const ASSIGNMENTS: Assignment[] = [
  GOAL,
  ...PRE_ASSIGNMENTS,
  ESSAY,
  ...FIXTURES,
  ...POST_ASSIGNMENTS,
];

export const MODULES = [
  {
    id: "mod-jan-16",
    title: "January 16 Kickoff",
    note: "Ten PRE entries stay named placeholders. The essay is a separate task. Two synthetic fixtures are the only interactive checks in this module.",
  },
  {
    id: "mod-jan-21",
    title: "January 21 session",
    note: "Upcoming. One synthetic fixture. Technology for Learning and Internship Work stays instructor-led and has no test.",
  },
  {
    id: "mod-later-post",
    title: "Later POST placeholders",
    note: "Same official form names as the PREs. Cross-phase gain stays deferred until POST is in scope.",
  },
] as const;

const ASSIGNMENT_MAP = new Map(ASSIGNMENTS.map((item) => [item.id, item]));

export function assignmentById(id: string): Assignment | undefined {
  return ASSIGNMENT_MAP.get(id);
}

export function moduleItems(moduleId: string): Assignment[] {
  return ASSIGNMENTS.filter((item) => item.moduleId === moduleId);
}

export function testList(): Assignment[] {
  return ASSIGNMENTS.filter((item) => item.kind === "pre" || item.kind === "essay" || item.kind === "fixture" || item.kind === "post");
}

export function requiredSequence(): Assignment[] {
  return [...PRE_ASSIGNMENTS, ESSAY];
}

export function preIds(): string[] {
  return PRE_ASSIGNMENTS.map((item) => item.id);
}

export function sectionLabel(id: string): string {
  if (id === EVERYONE) return "Everyone in the cohort";
  return SECTIONS.find((section) => section.id === id)?.label || id;
}

export function toLocalInput(iso: string): string {
  const match = iso.match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/);
  return match ? match[1] : "";
}

export function fromLocalInput(value: string): string {
  if (!value) return "";
  return value.length === 16 ? `${value}:00-10:00` : value;
}

export function formatHstLabel(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!match) return iso;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hour = Number(match[4]);
  const ampm = hour >= 12 ? "PM" : "AM";
  const h12 = hour % 12 || 12;
  return `${months[Number(match[2]) - 1]} ${Number(match[3])}, ${match[1]}, ${h12}:${match[5]} ${ampm} HST`;
}

function instant(iso: string): number {
  const value = Date.parse(iso);
  if (Number.isNaN(value)) throw new Error(`Bad date ${iso}`);
  return value;
}

export type Availability = "hidden" | "open" | "past-due" | "closed";

export function availability(dates: ReleaseDates, nowIso: string): Availability {
  const now = instant(nowIso);
  if (now < instant(dates.visibleFrom)) return "hidden";
  if (now >= instant(dates.accessClose)) return "closed";
  if (now >= instant(dates.due)) return "past-due";
  return "open";
}

export function availabilityLabel(value: Availability): string {
  if (value === "hidden") return "Not visible";
  if (value === "past-due") return "Past due, still open";
  if (value === "closed") return "Closed";
  return "Open";
}

export function isAccessible(value: Availability): boolean {
  return value === "open" || value === "past-due";
}

function cloneDates(dates: ReleaseDates): ReleaseDates {
  return { visibleFrom: dates.visibleFrom, due: dates.due, accessClose: dates.accessClose };
}

function addDaysHst(iso: string, days: number): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2}:\d{2})(-10:00)$/);
  if (!match) return iso;
  const stamp = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + days);
  const dt = new Date(stamp);
  const yyyy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${match[4]}${match[5]}`;
}

function laterDates(visibleFrom: string): ReleaseDates {
  return {
    visibleFrom,
    due: addDaysHst(visibleFrom, 7),
    accessClose: addDaysHst(visibleFrom, 14),
  };
}

function sectionBDates(assignmentId: string): ReleaseDates {
  const dates = { ...KICKOFF_DATES, visibleFrom: SECTION_B_VISIBLE };
  if (assignmentId === ESSAY_ID) dates.accessClose = SECTION_B_ESSAY_CLOSE;
  return dates;
}

function buildCohortDates(): Record<string, ReleaseDates> {
  const dates: Record<string, ReleaseDates> = {};
  for (const item of ASSIGNMENTS) {
    if (item.moduleId === "mod-jan-16") dates[item.id] = cloneDates(KICKOFF_DATES);
    else dates[item.id] = laterDates("2027-01-21T08:00:00-10:00");
  }
  return dates;
}

function buildSectionOverrides(): Record<string, Record<string, ReleaseDates>> {
  const sectionB: Record<string, ReleaseDates> = {};
  for (const item of moduleItems("mod-jan-16")) {
    if (item.kind === "lesson") continue;
    sectionB[item.id] = sectionBDates(item.id);
  }
  return { "section-b": sectionB };
}

export const RELEASE_SAMPLE_USERNAMES = ["malia.kealoha", "keoni.kealoha", "malia.young"] as const;

export function effectiveRelease(
  state: Pick<KickoffState, "cohortDates" | "sectionOverrides" | "studentOverrides">,
  assignmentId: string,
  sectionId: SectionId,
  username = "",
): { dates: ReleaseDates; source: "cohort" | "section-override" | "student-override" } {
  const personal = username ? state.studentOverrides[username]?.[assignmentId] : undefined;
  if (personal) return { dates: cloneDates(personal), source: "student-override" };
  const override = state.sectionOverrides[sectionId]?.[assignmentId];
  if (override) return { dates: cloneDates(override), source: "section-override" };
  const cohort = state.cohortDates[assignmentId] || KICKOFF_DATES;
  return { dates: cloneDates(cohort), source: "cohort" };
}

export function hasStoredOverride(
  state: Pick<KickoffState, "sectionOverrides" | "studentOverrides">,
  assignmentId: string,
  sectionId: ReleaseAudience,
  username = "",
): boolean {
  if (username) return Boolean(state.studentOverrides[username]?.[assignmentId]);
  if (sectionId === EVERYONE) return false;
  return Boolean(state.sectionOverrides[sectionId]?.[assignmentId]);
}

function datesForReleaseTarget(state: KickoffState, assignmentId: string, sectionId: ReleaseAudience, username: string): ReleaseDates {
  if (username) {
    const student = PROGRESS_RECORDS.find((row) => row.username === username);
    const section = student?.sectionId || "section-a";
    return effectiveRelease(state, assignmentId, section, username).dates;
  }
  if (sectionId === EVERYONE) return cloneDates(state.cohortDates[assignmentId] || KICKOFF_DATES);
  return effectiveRelease(state, assignmentId, sectionId).dates;
}

export function nextTask(
  state: Pick<KickoffState, "cohortDates" | "sectionOverrides" | "studentOverrides">,
  sectionId: SectionId,
  nowIso: string,
): Assignment | null {
  for (const item of requiredSequence()) {
    const { dates } = effectiveRelease(state, item.id, sectionId);
    if (isAccessible(availability(dates, nowIso))) return item;
  }
  return null;
}

export const PROGRESS_RECORDS: ProgressRecord[] = buildProgress();

function buildProgress(): ProgressRecord[] {
  const ids = preIds();
  const personal = "pre:COL-PS";
  const rows: ProgressRecord[] = [];
  for (let index = 0; index < FIRST.length * LAST.length; index += 1) {
    const first = FIRST[index % FIRST.length];
    const last = LAST[Math.floor(index / FIRST.length)];
    const name = `${first} ${last}`;
    const username = `${first}.${last}`.toLowerCase();
    const missing = ids.filter((_, slot) => (index + slot) % 4 === 0);
    if (index === 0 && !missing.includes(personal)) missing.push(personal);
    const submitted = ids.filter((id) => !missing.includes(id));
    const attempts: AttemptRecord[] = [];
    if (index === 0) {
      attempts.push({
        id: "attempt-malia-kealoha-pre-COL-PS",
        assignmentId: personal,
        status: "in_flight",
        startedAt: "2027-01-16T10:05:00-10:00",
      });
    }
    rows.push({
      username,
      name,
      email: `${username}.${index}@example.edu`,
      sectionId: index < 90 ? "section-a" : "section-b",
      missingAssignmentIds: missing,
      submittedAssignmentIds: submitted,
      attempts,
    });
  }
  return rows;
}

export function missingSubmissions(
  records: ProgressRecord[],
  assignmentId: string,
  sectionId: SectionId | "all",
): ProgressRecord[] {
  return records.filter((row) => {
    if (sectionId !== "all" && row.sectionId !== sectionId) return false;
    return row.missingAssignmentIds.includes(assignmentId);
  });
}

export function findAttempt(records: ProgressRecord[], attemptId: string): { student: ProgressRecord; attempt: AttemptRecord } | null {
  for (const student of records) {
    const attempt = student.attempts.find((row) => row.id === attemptId);
    if (attempt) return { student, attempt };
  }
  return null;
}

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function classifyPeople(
  input: Array<{ name: string; email: string }>,
  rosterEmails: Set<string>,
): PeopleRow[] {
  const counts = new Map<string, number>();
  for (const row of input) {
    const key = row.email.trim().toLowerCase();
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const rows: PeopleRow[] = input.map((row) => {
    const key = row.email.trim().toLowerCase();
    if (!EMAIL_OK.test(row.email.trim())) {
      return { ...row, kind: "invalid" as const, label: "Invalid email" };
    }
    if ((counts.get(key) || 0) > 1) {
      return { ...row, kind: "duplicate" as const, label: "Duplicate email" };
    }
    if (rosterEmails.has(key)) {
      return { ...row, kind: "matched" as const, label: "Matched existing account" };
    }
    return { ...row, kind: "eligible" as const, label: "Eligible new account" };
  });
  const rank: Record<PeopleKind, number> = { duplicate: 0, invalid: 1, matched: 2, eligible: 3 };
  return rows.sort((a, b) => rank[a.kind] - rank[b.kind] || a.name.localeCompare(b.name));
}

export function peoplePreviewRows(records: ProgressRecord[] = PROGRESS_RECORDS): PeopleRow[] {
  const malia = records[0];
  const keoni = records[1];
  const roster = new Set(records.map((row) => row.email.toLowerCase()));
  return classifyPeople(
    [
      { name: "New Student One", email: "new.one@example.edu" },
      { name: malia.name, email: malia.email },
      { name: "Broken Address", email: "not-an-email" },
      { name: "Aloha Example", email: "aloha.example@example.edu" },
      { name: "Aloha Repeated", email: "ALOHA.example@example.edu" },
      { name: keoni.name, email: keoni.email },
      { name: "New Student Two", email: "new.two@example.edu" },
      { name: "Space Email", email: "has space@example.edu" },
      { name: "New Student Three", email: "new.three@example.edu" },
    ],
    roster,
  );
}

export function peopleCounts(rows: PeopleRow[]): Record<PeopleKind, number> {
  return {
    duplicate: rows.filter((row) => row.kind === "duplicate").length,
    invalid: rows.filter((row) => row.kind === "invalid").length,
    matched: rows.filter((row) => row.kind === "matched").length,
    eligible: rows.filter((row) => row.kind === "eligible").length,
  };
}

export function filteredProgress(records: ProgressRecord[], filters: Filters): ProgressRecord[] {
  const query = filters.query.trim().toLowerCase();
  return records.filter((row) => {
    if (filters.sectionId !== "all" && row.sectionId !== filters.sectionId) return false;
    if (query && !`${row.name} ${row.username} ${row.email}`.toLowerCase().includes(query)) return false;
    if (!filters.assignmentId || filters.status === "all") return true;
    if (filters.status === "missing") return row.missingAssignmentIds.includes(filters.assignmentId);
    return row.submittedAssignmentIds.includes(filters.assignmentId);
  });
}

function defaultFilters(): Filters {
  return { sectionId: "section-a", status: "all", assignmentId: "", query: "" };
}

export function initialState(mode: "instructor" | "student" = "instructor"): KickoffState {
  const student = mode === "student";
  return {
    mode,
    screen: student ? "student-home" : "home",
    filters: defaultFilters(),
    itemId: null,
    release: null,
    preview: null,
    attemptId: null,
    fixtureId: null,
    studentClock: { sectionId: "section-a", date: DEFAULT_PREVIEW_DATE },
    cohortDates: buildCohortDates(),
    sectionOverrides: buildSectionOverrides(),
    studentOverrides: {},
    peopleReview: "all",
  };
}

function copyFilters(filters: Filters): Filters {
  return { sectionId: filters.sectionId, status: filters.status, assignmentId: filters.assignmentId, query: filters.query };
}

export function reduce(state: KickoffState, action: Action): KickoffState {
  switch (action.type) {
    case "nav":
      return { ...state, mode: "instructor", screen: action.screen, attemptId: action.screen === "progress" ? state.attemptId : null };
    case "studentNav":
      return { ...state, screen: action.screen, fixtureId: action.screen === "student-fixture" ? state.fixtureId : null };
    case "openItem":
      return { ...state, screen: "item", itemId: action.assignmentId };
    case "openRelease": {
      const sectionId = action.sectionId || (state.filters.sectionId === "all" ? "section-a" : state.filters.sectionId);
      const dates = sectionId === EVERYONE
        ? cloneDates(state.cohortDates[action.assignmentId] || KICKOFF_DATES)
        : effectiveRelease(state, action.assignmentId, sectionId).dates;
      return {
        ...state,
        mode: "instructor",
        screen: "release",
        release: { assignmentId: action.assignmentId, sectionId, studentUsername: "", dates, step: "edit" },
      };
    }
    case "setReleaseSection": {
      if (!state.release) return state;
      const dates = action.sectionId === EVERYONE
        ? cloneDates(state.cohortDates[state.release.assignmentId] || KICKOFF_DATES)
        : effectiveRelease(state, state.release.assignmentId, action.sectionId).dates;
      return { ...state, release: { ...state.release, sectionId: action.sectionId, studentUsername: "", dates, step: "edit" } };
    }
    case "setReleaseStudent": {
      if (!state.release) return state;
      const dates = datesForReleaseTarget(state, state.release.assignmentId, state.release.sectionId, action.username);
      return { ...state, release: { ...state.release, studentUsername: action.username, dates, step: "edit" } };
    }
    case "clearRelease": {
      if (!state.release) return state;
      const { assignmentId, sectionId, studentUsername } = state.release;
      if (studentUsername) {
        const prior = { ...(state.studentOverrides[studentUsername] || {}) };
        delete prior[assignmentId];
        const studentOverrides = { ...state.studentOverrides, [studentUsername]: prior };
        const next = { ...state, studentOverrides };
        const dates = datesForReleaseTarget(next, assignmentId, sectionId, studentUsername);
        return { ...next, release: { ...state.release, dates, step: "edit" } };
      }
      if (sectionId === EVERYONE) return state;
      const prior = { ...(state.sectionOverrides[sectionId] || {}) };
      delete prior[assignmentId];
      const sectionOverrides = { ...state.sectionOverrides, [sectionId]: prior };
      const next = { ...state, sectionOverrides };
      const dates = datesForReleaseTarget(next, assignmentId, sectionId, "");
      return { ...next, release: { ...state.release, dates, step: "edit" } };
    }
    case "reviewRelease":
      if (!state.release) return state;
      return { ...state, release: { ...state.release, dates: cloneDates(action.dates), step: "review" } };
    case "backToEdit":
      if (!state.release) return state;
      return { ...state, release: { ...state.release, step: "edit" } };
    case "applyRelease": {
      if (!state.release || state.release.step !== "review") return state;
      const { assignmentId, sectionId, studentUsername, dates } = state.release;
      const nextDates = cloneDates(dates);
      if (studentUsername) {
        const prior = state.studentOverrides[studentUsername] || {};
        return {
          ...state,
          studentOverrides: { ...state.studentOverrides, [studentUsername]: { ...prior, [assignmentId]: nextDates } },
          release: { ...state.release, step: "edit", dates: nextDates },
        };
      }
      if (sectionId === EVERYONE) {
        return {
          ...state,
          cohortDates: { ...state.cohortDates, [assignmentId]: nextDates },
          release: { ...state.release, step: "edit", dates: nextDates },
        };
      }
      const prior = state.sectionOverrides[sectionId] || {};
      return {
        ...state,
        sectionOverrides: { ...state.sectionOverrides, [sectionId]: { ...prior, [assignmentId]: nextDates } },
        release: { ...state.release, step: "edit", dates: nextDates },
      };
    }
    case "setFilters":
      return { ...state, filters: { ...state.filters, ...action.filters } };
    case "showMissing":
      return {
        ...state,
        mode: "instructor",
        screen: "progress",
        filters: { ...state.filters, assignmentId: action.assignmentId, status: "missing" },
      };
    case "openAttempt":
      return { ...state, screen: "progress", attemptId: action.attemptId };
    case "closeAttempt":
      return { ...state, attemptId: null };
    case "enterPreview": {
      const sectionId = state.filters.sectionId === "all" ? "section-a" : state.filters.sectionId;
      const originScreen: InstructorScreen = state.screen === "student-home" || state.screen === "student-modules" || state.screen === "student-tests" || state.screen === "student-fixture"
        ? "home"
        : state.screen;
      return {
        ...state,
        mode: "preview",
        screen: "student-home",
        preview: { sectionId, date: DEFAULT_PREVIEW_DATE, origin: { screen: originScreen, filters: copyFilters(state.filters) } },
      };
    }
    case "setPreview":
      if (!state.preview) return state;
      return {
        ...state,
        preview: {
          ...state.preview,
          sectionId: action.sectionId || state.preview.sectionId,
          date: action.date || state.preview.date,
        },
      };
    case "exitPreview":
      if (!state.preview) return state;
      return {
        ...state,
        mode: "instructor",
        screen: state.preview.origin.screen,
        filters: copyFilters(state.preview.origin.filters),
        preview: null,
        fixtureId: null,
      };
    case "setStudentClock":
      return {
        ...state,
        studentClock: {
          sectionId: action.sectionId || state.studentClock.sectionId,
          date: action.date || state.studentClock.date,
        },
      };
    case "openFixture":
      return { ...state, screen: "student-fixture", fixtureId: action.assignmentId };
    case "setPeopleReview":
      return { ...state, screen: "people", peopleReview: action.kind };
    default:
      return state;
  }
}
