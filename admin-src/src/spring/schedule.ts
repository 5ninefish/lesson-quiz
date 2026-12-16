import type { TestId } from "../ids";
import type { PublishedLesson } from "../teaching";

export const WALKTHROUGH_PROGRAM_ID = "spring-2027-walkthrough";
/** Production Spring cohort. Name is Tier 2 Spring 2027. */
export const SPRING_PROGRAM_ID = "tier-2-spring-2027";

export function usesSpringSchedule(programId: string): boolean {
  return programId === SPRING_PROGRAM_ID || programId === WALKTHROUGH_PROGRAM_ID;
}

/** Section ids that open the Feb 10 and Feb 11 POST windows in the student service. */
export const SECTION_FEB_10 = "2027-02-10";
export const SECTION_FEB_11 = "2027-02-11";

export function sectionLabel(sectionId: string | null | undefined): string {
  const id = String(sectionId || "").trim();
  if (!id) return "Unassigned";
  if (id === SECTION_FEB_10) return "Feb 10 session";
  if (id === SECTION_FEB_11) return "Feb 11 session";
  return id;
}

export function sectionOptionLabel(sectionId: string | null | undefined): string {
  const id = String(sectionId || "").trim();
  if (!id) return "Unassigned";
  const label = sectionLabel(id);
  return label === id ? id : `${label} · ${id}`;
}

/** Same staff form id for PRE and POST. No items and no keys. */
export const WALKTHROUGH_ASSESSMENTS: ReadonlyArray<{ testId: TestId; title: string }> = [
  { testId: "COL-APP", title: "College Application & Resume Building" },
  { testId: "COL-PS", title: "Personal Statement" },
  { testId: "MENT-INT", title: "Interviews for Internship, Scholarship, or Work" },
  { testId: "COL-PAY", title: "Ways to Pay for College" },
  { testId: "MENT-SORT", title: "Explore STEM Interests & Career Card Sort" },
  { testId: "MENT-SCI", title: "What Does a Scientist Look Like?" },
  { testId: "COL-PRE", title: "STEM Pre-requisite & Course Planning" },
  { testId: "COL-CAREER", title: "STEM Career Development at College" },
  { testId: "COL-SERV", title: "Campus Student Service Program" },
  { testId: "COL-EARLY", title: "Early College and Dual Enrollment Program" },
];

/** Instructor list, same order as the student course. Technology is instructor-led and has no test. */
export const SPRING_INSTRUCTOR_LESSONS: PublishedLesson[] = [
  { lessonId: "spring-goal-setting@2027", title: "Goal Setting (Hōkūlani Mindset)", version: "2027-staff", slug: "spring-goal-setting", assessmentId: "", linked: false, topicCount: 5 },
  { lessonId: "spring-technology@2027", title: "Technology for Learning and Internship Work", version: "2027-staff", slug: "spring-technology", assessmentId: "", linked: false, topicCount: 0 },
  { lessonId: "spring-college-app@2027", title: "College Application & Resume Building", version: "2027-staff", slug: "spring-college-app", assessmentId: "COL-APP", linked: true, topicCount: 3 },
  { lessonId: "spring-personal-statement@2027", title: "Personal Statement", version: "2027-staff", slug: "spring-personal-statement", assessmentId: "COL-PS", linked: true, topicCount: 2 },
  { lessonId: "ment-interviews@2026-10", title: "Interviews for Internship, Scholarship, or Work", version: "2026-10", slug: "ment-interviews", assessmentId: "MENT-INT", linked: true, topicCount: 8 },
  { lessonId: "spring-internship-intro@2027", title: "Intro to Hōkūlani Internship", version: "2027-staff", slug: "spring-internship-intro", assessmentId: "", linked: false, topicCount: 5 },
  { lessonId: "spring-ways-to-pay@2027", title: "Ways to Pay for College", version: "2027-staff", slug: "spring-ways-to-pay", assessmentId: "COL-PAY", linked: true, topicCount: 5 },
  { lessonId: "ment-card-sort@2026-10", title: "Explore STEM Interests & Career Card Sort", version: "2026-10", slug: "ment-card-sort", assessmentId: "MENT-SORT", linked: true, topicCount: 8 },
  { lessonId: "spring-needs-team@2027", title: "Internship Project, Understand My Needs, and Meet My Team", version: "2027-staff", slug: "spring-needs-team", assessmentId: "", linked: false, topicCount: 3 },
  { lessonId: "spring-presentation@2027", title: "Presentation Content & Formats", version: "2027-staff", slug: "spring-presentation", assessmentId: "", linked: false, topicCount: 2 },
  { lessonId: "spring-required-forms@2027", title: "Required Forms", version: "2027-staff", slug: "spring-required-forms", assessmentId: "", linked: false, topicCount: 2 },
  { lessonId: "ment-scientist@2026-10", title: "What Does a Scientist Look Like?", version: "2026-10", slug: "ment-scientist", assessmentId: "MENT-SCI", linked: true, topicCount: 8 },
  { lessonId: "spring-stem-culture@2027", title: "STEM in Native Hawaiian Culture", version: "2027-staff", slug: "spring-stem-culture", assessmentId: "", linked: false, topicCount: 6 },
  { lessonId: "spring-stem-prereq@2027", title: "STEM Pre-requisite & Course Planning", version: "2027-staff", slug: "spring-stem-prereq", assessmentId: "COL-PRE", linked: true, topicCount: 2 },
  { lessonId: "spring-stem-career@2027", title: "STEM Career Development at College", version: "2027-staff", slug: "spring-stem-career", assessmentId: "COL-CAREER", linked: true, topicCount: 4 },
  { lessonId: "spring-student-services@2027", title: "Campus Student Service Program", version: "2027-staff", slug: "spring-student-services", assessmentId: "COL-SERV", linked: true, topicCount: 2 },
  { lessonId: "spring-early-college@2027", title: "Early College and Dual Enrollment Program", version: "2027-staff", slug: "spring-early-college", assessmentId: "COL-EARLY", linked: true, topicCount: 4 },
];

export const WALKTHROUGH_KICKOFF = "2027-01-16T10:00:00.000Z";

export function walkthroughTestsForMissing<T extends { state: string }>(tests: T[]): T[] {
  return tests.filter((test) => test.state === "open");
}
