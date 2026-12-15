import type { AttemptView, DashboardSnapshot, ProgramLessonView, ProgramTestView, ProgramView, ResultView, StudentView } from "../types";
import { TEST_IDS, type TestId } from "../ids";
import { bestCompleteScores } from "../reports/best-scores";
import { missingTestsForProgram } from "../missing/calculate";
export {
  SPRING_INSTRUCTOR_LESSONS,
  SPRING_PROGRAM_ID,
  usesSpringSchedule,
  WALKTHROUGH_ASSESSMENTS,
  WALKTHROUGH_KICKOFF,
  WALKTHROUGH_PROGRAM_ID,
} from "./schedule";
import { SPRING_INSTRUCTOR_LESSONS, WALKTHROUGH_ASSESSMENTS, WALKTHROUGH_KICKOFF, WALKTHROUGH_PROGRAM_ID, walkthroughTestsForMissing } from "./schedule";

/** Lesson numbers that have a staff form. Kept in step with the student outline. */
export const WALKTHROUGH_LESSON_TESTS: Record<string, TestId> = {
  "03": "COL-APP",
  "04": "COL-PS",
  "05": "MENT-INT",
  "07": "COL-PAY",
  "08": "MENT-SORT",
  "12": "MENT-SCI",
  "14": "COL-PRE",
  "15": "COL-CAREER",
  "16": "COL-SERV",
  "17": "COL-EARLY",
};

const SYNTHETIC = [
  ["synthetic.student", "synthetic.student@example.edu"],
  ["synthetic.two", "synthetic.two@example.edu"],
  ["synthetic.three", "synthetic.three@example.edu"],
] as const;

/** First session after kickoff. Lessons omitted here are open at kickoff. Technology is not in this map. */
const LATER_LESSON_OPEN_AT: Record<string, string> = {
  "spring-internship-intro@2027": "2027-01-21T10:00:00.000Z",
  "spring-needs-team@2027": "2027-01-28T10:00:00.000Z",
  "spring-presentation@2027": "2027-01-28T10:00:00.000Z",
  "spring-required-forms@2027": "2027-01-28T10:00:00.000Z",
  "spring-stem-culture@2027": "2027-02-03T10:00:00.000Z",
};

/** POST windows from the spring release map. All of them are after Jan 16. */
const POST_OPEN_AT: Record<string, string> = {
  "COL-APP": "2027-01-20T10:00:00.000Z",
  "COL-PS": "2027-01-20T10:00:00.000Z",
  "MENT-INT": "2027-01-21T10:00:00.000Z",
  "COL-PAY": "2027-01-27T10:00:00.000Z",
  "MENT-SORT": "2027-01-27T10:00:00.000Z",
  "MENT-SCI": "2027-02-03T10:00:00.000Z",
  "COL-PRE": "2027-02-04T10:00:00.000Z",
  "COL-CAREER": "2027-02-04T10:00:00.000Z",
  "COL-SERV": "2027-02-10T10:00:00.000Z",
  "COL-EARLY": "2027-02-10T10:00:00.000Z",
};

export { walkthroughTestsForMissing } from "./schedule";

export const WALKTHROUGH_USERNAMES = SYNTHETIC.map(([username]) => username);

export type WalkthroughAttemptRecord = {
  username: string;
  lesson: string;
  phase: "PRE" | "POST";
  correct: number;
  total: number;
  at: string;
};

function blankCounts(sample: StudentView): Pick<StudentView, "sits" | "cycles"> {
  const sits = {} as StudentView["sits"];
  const cycles = {} as StudentView["cycles"];
  for (const id of TEST_IDS) {
    sits[id] = 0;
    cycles[id] = 1;
  }
  if (!sample) return { sits, cycles };
  return { sits, cycles };
}

export function applySpringWalkthrough(base: DashboardSnapshot, now = WALKTHROUGH_KICKOFF): DashboardSnapshot {
  const snap: DashboardSnapshot = structuredClone(base);
  const sampleStudent = snap.students[0];
  const counts = sampleStudent ? blankCounts(sampleStudent) : blankCounts({ username: "", email: "", rowNumber: 1, sits: {} as StudentView["sits"], cycles: {} as StudentView["cycles"] });
  const program: ProgramView = {
    programId: WALKTHROUGH_PROGRAM_ID,
    programName: "Spring 2027 staff walkthrough",
    status: "ACTIVE",
    startAt: "2027-01-16",
    endAt: "2027-05-29",
    createdAtHst: now,
    createdBy: "walkthrough",
    updatedAtHst: now,
    updatedBy: "walkthrough",
    rowNumber: 2,
  };
  snap.programs = [program];
  snap.students = SYNTHETIC.map(([username, email], index) => ({
    username,
    email,
    rowNumber: index + 2,
    sits: { ...counts.sits },
    cycles: { ...counts.cycles },
  }));
  snap.programStudents = SYNTHETIC.map(([username], index) => ({
    programId: WALKTHROUGH_PROGRAM_ID,
    username,
    active: true,
    assignedAtHst: now,
    assignedBy: "walkthrough",
    rowNumber: index + 2,
  }));
  const tests: ProgramTestView[] = [];
  WALKTHROUGH_ASSESSMENTS.forEach((item, index) => {
    (["PRE", "POST"] as const).forEach((phase, phaseIndex) => {
      const atKickoff = phase === "PRE";
      tests.push({
        programId: WALKTHROUGH_PROGRAM_ID,
        testId: item.testId,
        enabled: true,
        sortOrder: index * 2 + phaseIndex + 1,
        manual: atKickoff ? "OPEN" : "AUTO",
        openAt: atKickoff ? WALKTHROUGH_KICKOFF : (POST_OPEN_AT[item.testId] || ""),
        closeAt: "",
        maxTries: 1,
        timeLimitSec: 0,
        updatedAtHst: now,
        updatedBy: "walkthrough",
        rowNumber: tests.length + 2,
        title: item.title,
        state: atKickoff ? "open" : "scheduled",
        stateLabel: atKickoff ? "Open" : "Upcoming",
        phase,
      });
    });
  });
  snap.programTests = tests;
  snap.programLessons = SPRING_INSTRUCTOR_LESSONS.map((pack, index): ProgramLessonView => ({
    programId: WALKTHROUGH_PROGRAM_ID,
    lessonId: pack.lessonId,
    enabled: true,
    sortOrder: index + 1,
    lessonVersion: pack.version,
    openAt: LATER_LESSON_OPEN_AT[pack.lessonId] || "",
    closeAt: "",
    updatedAtHst: now,
    updatedBy: "walkthrough",
    requirePre: false,
    rowNumber: index + 2,
  }));
  snap.lessonCatalog = SPRING_INSTRUCTOR_LESSONS.map((pack) => ({
    lessonId: pack.lessonId,
    title: pack.title,
    version: pack.version,
    url: "",
    status: "published",
  }));
  snap.programState = [];
  snap.attempts = [];
  snap.results = [];
  snap.bestScores = [];
  snap.missing = [];
  snap.lessonProgress = [];
  snap.questions = [];
  const emptyCounts = {} as DashboardSnapshot["questionCounts"];
  for (const id of TEST_IDS) emptyCounts[id] = 0;
  snap.questionCounts = emptyCounts;
  snap.releases = [];
  snap.audit = [];
  snap.issues = [];
  snap.fetchedAt = now;
  snap.programTablesPresent = true;
  snap.missingProgramTables = [];
  return snap;
}

/** Copy recorded staff-copy counts onto the walkthrough snapshot. No item text and no keys. */
export function applyWalkthroughRecords(base: DashboardSnapshot, records: WalkthroughAttemptRecord[]): DashboardSnapshot {
  const snap = structuredClone(base);
  const allowed = new Set<string>(WALKTHROUGH_USERNAMES);
  const results: ResultView[] = [];
  const attempts: AttemptView[] = [];
  records.forEach((row, index) => {
    if (!allowed.has(row.username)) return;
    const testId = WALKTHROUGH_LESSON_TESTS[row.lesson];
    if (!testId) return;
    const phase = row.phase === "POST" ? "POST" : "PRE";
    if (!Number.isFinite(row.correct) || !Number.isFinite(row.total) || row.total <= 0 || row.correct < 0 || row.correct > row.total) return;
    const submissionId = `walkthrough-${row.username}-${row.lesson}-${phase}`;
    results.push({
      username: row.username,
      testId,
      rawTestId: testId,
      timestamp: row.at,
      cycle: 1,
      lifetimeSeq: 1,
      scoreNum: row.correct,
      scoreDen: row.total,
      answers: [],
      complete: true,
      submissionId,
      status: "submitted",
      rowNumber: index + 2,
      source: "headered",
      programId: WALKTHROUGH_PROGRAM_ID,
      phase,
      attribution: "explicit",
    });
    attempts.push({
      username: row.username,
      testId,
      cycle: 1,
      submissionId,
      startedAt: row.at,
      timeLimitSec: null,
      status: "done",
      displayStatus: "done",
      deadlineAt: null,
      remainingSec: null,
      rowNumber: index + 2,
      rawTestId: testId,
      programId: WALKTHROUGH_PROGRAM_ID,
      phase,
    });
  });
  snap.results = results;
  snap.attempts = attempts;
  snap.bestScores = bestCompleteScores(results, snap.questionCounts);
  snap.missing = missingTestsForProgram({
    programId: WALKTHROUGH_PROGRAM_ID,
    memberships: snap.programStudents,
    tests: walkthroughTestsForMissing(snap.programTests),
    results,
  });
  return snap;
}
