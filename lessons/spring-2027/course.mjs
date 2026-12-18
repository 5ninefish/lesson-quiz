// Spring 2027 course outline for the signed-in student page and instructor preview.
// Assessment ids point at the existing staff forms. This file has no items and no keys.

export const PREVIEW_STORAGE_KEY = "hokulani-staff-preview";
export const SPRING_PROGRAM_ID = "tier-2-spring-2027";

export function isSpringProgram(programId) {
  return String(programId || "").trim().toLowerCase() === SPRING_PROGRAM_ID;
}

export const SPRING_OUTLINE = [
  { number: "01", title: "Goal Setting (Hōkūlani Mindset)", delivery: "digital", lessonId: "spring-goal-setting@2027", assessmentId: "" },
  { number: "02", title: "Technology for Learning and Internship Work", delivery: "instructor-led", lessonId: "", assessmentId: "" },
  { number: "03", title: "College Application & Resume Building", delivery: "digital", lessonId: "spring-college-app@2027", assessmentId: "COL-APP" },
  { number: "04", title: "Personal Statement", delivery: "digital", lessonId: "spring-personal-statement@2027", assessmentId: "COL-PS" },
  { number: "05", title: "Interviews for Internship, Scholarship, or Work", delivery: "digital", lessonId: "ment-interviews@2026-10", assessmentId: "MENT-INT", skills: true },
  { number: "06", title: "Intro to Hōkūlani Internship", delivery: "digital", lessonId: "spring-internship-intro@2027", assessmentId: "" },
  { number: "07", title: "Ways to Pay for College", delivery: "digital", lessonId: "spring-ways-to-pay@2027", assessmentId: "COL-PAY" },
  { number: "08", title: "Explore STEM Interests & Career Card Sort", delivery: "digital", lessonId: "ment-card-sort@2026-10", assessmentId: "MENT-SORT" },
  { number: "09", title: "Internship Project, Understand My Needs, and Meet My Team", delivery: "digital", lessonId: "spring-needs-team@2027", assessmentId: "" },
  { number: "10", title: "Presentation Content & Formats", delivery: "digital", lessonId: "spring-presentation@2027", assessmentId: "" },
  { number: "11", title: "Required Forms", delivery: "digital", lessonId: "spring-required-forms@2027", assessmentId: "" },
  { number: "12", title: "What Does a Scientist Look Like?", delivery: "digital", lessonId: "ment-scientist@2026-10", assessmentId: "MENT-SCI" },
  { number: "13", title: "STEM in Native Hawaiian Culture", delivery: "digital", lessonId: "spring-stem-culture@2027", assessmentId: "" },
  { number: "14", title: "STEM Pre-requisite & Course Planning", delivery: "digital", lessonId: "spring-stem-prereq@2027", assessmentId: "COL-PRE" },
  { number: "15", title: "STEM Career Development at College", delivery: "digital", lessonId: "spring-stem-career@2027", assessmentId: "COL-CAREER" },
  { number: "16", title: "Campus Student Service Program", delivery: "digital", lessonId: "spring-student-services@2027", assessmentId: "COL-SERV" },
  { number: "17", title: "Early College and Dual Enrollment Program", delivery: "digital", lessonId: "spring-early-college@2027", assessmentId: "COL-EARLY" },
];

export function staffShells() {
  return SPRING_OUTLINE.map(function (item) {
    const known = KNOWN_ACTIVITIES[item.lessonId] || {};
    return {
      number: item.number,
      title: item.title,
      delivery: item.delivery,
      lessonId: item.lessonId,
      assessmentId: item.assessmentId || "",
      skills: !!item.skills,
      url: known.url || "",
      topicCount: known.topics || 0,
    };
  });
}

const KNOWN_ACTIVITIES = {
  "sci-cs@2026-10": { title: "Computer Science", url: "https://5ninefish.github.io/lesson-quiz/lessons/sci-cs/", topics: 8, assessmentId: "SCI-CS" },
  "sci-health@2026-10": { title: "Health", url: "https://5ninefish.github.io/lesson-quiz/lessons/sci-health/", topics: 8, assessmentId: "SCI-HEALTH" },
  "sci-astro@2026-10": { title: "Astronomy", url: "https://5ninefish.github.io/lesson-quiz/lessons/sci-astro/", topics: 8, assessmentId: "SCI-ASTRO" },
  "sci-soil@2026-10": { title: "Soil", url: "https://5ninefish.github.io/lesson-quiz/lessons/sci-soil/", topics: 8, assessmentId: "SCI-SOIL" },
  "sci-sust@2026-10": { title: "Sustainability", url: "https://5ninefish.github.io/lesson-quiz/lessons/sci-sust/", topics: 8, assessmentId: "" },
  "ment-interviews@2026-10": { title: "Interviews", url: "https://5ninefish.github.io/lesson-quiz/lessons/ment-interviews/", topics: 8, assessmentId: "MENT-INT" },
  "ment-card-sort@2026-10": { title: "STEM Interests and Career Card Sort", url: "https://5ninefish.github.io/lesson-quiz/lessons/ment-card-sort/", topics: 8, assessmentId: "MENT-SORT" },
  "ment-scientist@2026-10": { title: "What a Scientist Does", url: "https://5ninefish.github.io/lesson-quiz/lessons/ment-scientist/", topics: 8, assessmentId: "MENT-SCI" },
  "spring-goal-setting@2027": { title: "Goal Setting", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=01", topics: 5, assessmentId: "" },
  "spring-college-app@2027": { title: "College Application and Resume", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=03", topics: 3, assessmentId: "COL-APP" },
  "spring-personal-statement@2027": { title: "Personal Statement", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=04", topics: 3, assessmentId: "COL-PS" },
  "spring-internship-intro@2027": { title: "Intro to the Hōkūlani Internship", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=06", topics: 5, assessmentId: "" },
  "spring-ways-to-pay@2027": { title: "Ways to Pay for College", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=07", topics: 6, assessmentId: "COL-PAY" },
  "spring-needs-team@2027": { title: "Internship Project, Needs, and Team", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=09", topics: 3, assessmentId: "" },
  "spring-presentation@2027": { title: "Presentation Content and Formats", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=10", topics: 3, assessmentId: "" },
  "spring-required-forms@2027": { title: "Required Forms", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=11", topics: 3, assessmentId: "" },
  "spring-stem-culture@2027": { title: "STEM in Native Hawaiian Culture", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=13", topics: 6, assessmentId: "" },
  "spring-stem-prereq@2027": { title: "STEM Prerequisites and Course Planning", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=14", topics: 2, assessmentId: "COL-PRE" },
  "spring-stem-career@2027": { title: "STEM Career Development at College", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=15", topics: 4, assessmentId: "COL-CAREER" },
  "spring-student-services@2027": { title: "Campus Student Services", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=16", topics: 2, assessmentId: "COL-SERV" },
  "spring-early-college@2027": { title: "Early College and Dual Enrollment", url: "https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=17", topics: 4, assessmentId: "COL-EARLY" },
};

export function phaseOf(raw) {
  const value = String(raw || "").trim().toUpperCase();
  return value === "PRE" || value === "POST" ? value : "SINGLE";
}

export function sameTestId(a, b) {
  return String(a || "").trim().toUpperCase() === String(b || "").trim().toUpperCase();
}

export function lessonAvailability(openAt, closeAt, now) {
  const t = now instanceof Date ? now.getTime() : Date.parse(now || "");
  const openMs = Date.parse(openAt || "");
  const closeMs = Date.parse(closeAt || "");
  if (!Number.isNaN(openMs) && t < openMs) return "upcoming";
  if (!Number.isNaN(closeMs) && t > closeMs) return "locked";
  return "open";
}

function noAssessment(phase) {
  return { linked: false, testId: "", phase: phase, state: "no_assessment", tries: 0, maxTries: 0, submitted: false };
}

function cardFromTest(test, phase, assessmentId) {
  if (!test) {
    return { linked: true, testId: assessmentId, phase: phase, state: "not_assigned", tries: 0, maxTries: 0, submitted: false };
  }
  return {
    linked: true,
    testId: test.testId,
    phase: phase,
    state: test.state || "not_assigned",
    tries: Number(test.tries) || 0,
    maxTries: Number(test.maxTries) || 0,
    submitted: test.submitted === true,
    programId: test.programId || "",
  };
}

function findPhase(tests, assessmentId, phase) {
  return (tests || []).find(function (test) {
    return sameTestId(test.testId, assessmentId) && phaseOf(test.phase) === phase;
  }) || null;
}

export function mergeCourse(outline, lessons, tests) {
  const rows = outline || SPRING_OUTLINE;
  return rows.map(function (item) {
    const lesson = item.lessonId
      ? (lessons || []).find(function (row) { return row.lessonId === item.lessonId; }) || null
      : null;
    const assessed = !!item.assessmentId;
    const preTest = assessed ? findPhase(tests, item.assessmentId, "PRE") : null;
    const postTest = assessed ? findPhase(tests, item.assessmentId, "POST") : null;
    const pre = !assessed
      ? noAssessment("PRE")
      : (lesson && lesson.pre && lesson.pre.testId ? lesson.pre : cardFromTest(preTest, "PRE", item.assessmentId));
    const post = !assessed
      ? noAssessment("POST")
      : (lesson && lesson.post && lesson.post.testId ? lesson.post : cardFromTest(postTest, "POST", item.assessmentId));
    let availability = "unbuilt";
    if (item.delivery === "instructor-led") availability = "instructor-led";
    else if (item.lessonId && lesson) availability = lesson.availability || "open";
    else if (item.lessonId) availability = "not_assigned";
    return {
      number: item.number,
      title: item.title,
      delivery: item.delivery,
      lessonId: item.lessonId,
      assessmentId: item.assessmentId || "",
      skills: item.skills === true,
      draft: String(item.lessonId || "").indexOf("spring-") === 0,
      lesson: lesson,
      availability: availability,
      requirePre: !!(lesson && lesson.requirePre),
      progress: lesson ? (lesson.progress || null) : null,
      topics: lesson && lesson.topics ? lesson.topics : [],
      pre: pre,
      post: post,
      sameForm: assessed,
    };
  });
}

export function assignedOutsideOutline(lessons, outline) {
  const ids = {};
  (outline || SPRING_OUTLINE).forEach(function (item) { if (item.lessonId) ids[item.lessonId] = true; });
  return (lessons || []).filter(function (lesson) { return lesson.lessonId && !ids[lesson.lessonId]; });
}

export function springAssessmentRows(merged) {
  const rows = [];
  (merged || []).forEach(function (item) {
    if (!item.assessmentId) return;
    ["PRE", "POST"].forEach(function (phase) {
      rows.push({
        number: item.number,
        title: item.title,
        phase: phase,
        assessmentId: item.assessmentId,
        card: phase === "PRE" ? item.pre : item.post,
        sameForm: true,
      });
    });
  });
  return rows;
}

export function otherAssignedTests(tests, outline) {
  const ids = {};
  (outline || SPRING_OUTLINE).forEach(function (item) {
    if (item.assessmentId) ids[String(item.assessmentId).toUpperCase()] = true;
  });
  return (tests || []).filter(function (test) {
    return !ids[String(test.testId || "").toUpperCase()];
  });
}

export function pairedChange(pre, post) {
  if (!pre || !post) return null;
  const preScore = Number(pre.score);
  const postScore = Number(post.score);
  const total = Number(pre.total);
  if (!Number.isFinite(preScore) || !Number.isFinite(postScore) || !Number.isFinite(total) || total <= 0) return null;
  if (Number(post.total) !== total) return null;
  if (pre.formId && post.formId && pre.formId !== post.formId) return null;
  return { delta: postScore - preScore, total: total, sameForm: true };
}

function studentTestState(raw) {
  if (raw === "open") return "open";
  if (raw === "closed") return "locked";
  if (raw === "scheduled") return "upcoming";
  if (raw === "hidden") return "hidden";
  return "unavailable";
}

function phaseForKnown(tests, assessmentId, phase) {
  if (!assessmentId) return noAssessment(phase);
  return cardFromTest(findPhase(tests, assessmentId, phase), phase, assessmentId);
}

export function buildStaffPreview(input) {
  const now = input.now ? new Date(input.now) : new Date();
  const programId = String(input.programId || "");
  const lessonsIn = (input.programLessons || []).filter(function (row) {
    return row && row.programId === programId && row.enabled !== false;
  });
  const testsIn = (input.programTests || []).filter(function (row) {
    return row && row.programId === programId && row.enabled !== false;
  });
  const tests = [];
  testsIn.forEach(function (row) {
    const state = studentTestState(row.state);
    if (state === "hidden") return;
    tests.push({
      testId: row.testId,
      lesson: row.testId,
      phase: phaseOf(row.phase),
      title: row.title || row.testId,
      strand: "",
      state: state,
      tries: 0,
      maxTries: Number(row.maxTries) || 0,
      openAt: row.openAt || "",
      closeAt: row.closeAt || "",
      submitted: false,
      programId: programId,
    });
  });
  const lessons = lessonsIn.filter(function (row) {
    return row.lessonId !== "spring-technology@2027";
  }).map(function (row) {
    const known = KNOWN_ACTIVITIES[row.lessonId] || {};
    const assessmentId = known.assessmentId || "";
    return {
      lessonId: row.lessonId,
      title: known.title || row.lessonId,
      url: known.url || "",
      availability: lessonAvailability(row.openAt, row.closeAt, now),
      requirePre: row.requirePre === true,
      programId: programId,
      progress: { done: 0, total: known.topics || 0 },
      topics: [],
      pre: phaseForKnown(tests, assessmentId, "PRE"),
      post: phaseForKnown(tests, assessmentId, "POST"),
    };
  });
  return {
    programId: programId,
    programName: String(input.programName || programId),
    createdAt: now.toISOString(),
    lessons: lessons,
    tests: tests,
  };
}

export function readPreviewPayload(raw) {
  let parsed = raw;
  if (typeof raw === "string") {
    try { parsed = JSON.parse(raw); } catch (e) { return null; }
  }
  if (!parsed || typeof parsed !== "object" || !parsed.programId) return null;
  return buildStaffPreview({
    programId: parsed.programId,
    programName: parsed.programName,
    programLessons: (parsed.lessons || []).map(function (lesson) {
      return {
        programId: parsed.programId,
        lessonId: lesson.lessonId,
        enabled: lesson.availability === "not_assigned" ? false : true,
        openAt: lesson.availability === "upcoming" ? "2999-01-01T00:00:00.000Z" : "",
        closeAt: lesson.availability === "locked" ? "2000-01-01T00:00:00.000Z" : "",
        requirePre: lesson.requirePre === true,
      };
    }),
    programTests: (parsed.tests || []).map(function (test) {
      const state = test.state === "locked" ? "closed" : test.state === "upcoming" ? "scheduled" : test.state === "open" ? "open" : test.state === "hidden" ? "hidden" : "malformed";
      return {
        programId: parsed.programId,
        testId: test.testId,
        enabled: true,
        phase: test.phase,
        title: test.title,
        state: state,
        maxTries: test.maxTries,
        openAt: test.openAt,
        closeAt: test.closeAt,
      };
    }),
    now: parsed.createdAt || new Date().toISOString(),
  });
}

export function activityCanOpen(row) {
  return !!(row && row.availability === "open" && row.lesson);
}

const SCHEDULE_KICKOFF = "2027-01-16T10:00:00.000Z";

/** Fill Spring rows the cohort sheet does not yet list, using the release dates. */
export function withSpringSchedule(lessons, tests, now) {
  const when = now instanceof Date ? now : new Date(now || Date.now());
  const haveLesson = {};
  (lessons || []).forEach(function (row) {
    if (row && row.lessonId) haveLesson[row.lessonId] = true;
  });
  const haveTest = {};
  (tests || []).forEach(function (row) {
    if (!row || !row.testId) return;
    haveTest[String(row.testId).toUpperCase() + "::" + phaseOf(row.phase)] = true;
  });
  const nextLessons = (lessons || []).slice();
  const nextTests = (tests || []).slice();
  SPRING_OUTLINE.forEach(function (item) {
    if (item.delivery === "instructor-led" || !item.lessonId || haveLesson[item.lessonId]) return;
    const known = KNOWN_ACTIVITIES[item.lessonId] || {};
    const openAt = LATER_LESSON_OPEN_AT[item.lessonId] || SCHEDULE_KICKOFF;
    nextLessons.push({
      lessonId: item.lessonId,
      title: known.title || item.title,
      url: known.url || "",
      availability: lessonAvailability(openAt, "", when),
      requirePre: false,
      progress: { done: 0, total: known.topics || 0 },
      topics: [],
    });
  });
  SPRING_OUTLINE.forEach(function (item) {
    if (!item.assessmentId) return;
    ["PRE", "POST"].forEach(function (phase) {
      const key = String(item.assessmentId).toUpperCase() + "::" + phase;
      if (haveTest[key]) return;
      const openAt = phase === "PRE" ? SCHEDULE_KICKOFF : (POST_OPEN_AT[item.assessmentId] || "");
      const availability = lessonAvailability(openAt, "", when);
      nextTests.push({
        testId: item.assessmentId,
        phase: phase,
        state: availability === "open" ? "open" : "upcoming",
        title: item.title,
        tries: 0,
        maxTries: 1,
        openAt: openAt,
        submitted: false,
      });
    });
  });
  return { lessons: nextLessons, tests: nextTests };
}

const LATER_LESSON_OPEN_AT = {
  "spring-internship-intro@2027": "2027-01-21T10:00:00.000Z",
  "spring-needs-team@2027": "2027-01-28T10:00:00.000Z",
  "spring-presentation@2027": "2027-01-28T10:00:00.000Z",
  "spring-required-forms@2027": "2027-01-28T10:00:00.000Z",
  "spring-stem-culture@2027": "2027-02-03T10:00:00.000Z",
};

const POST_OPEN_AT = {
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

export function walkthroughRelease(now) {
  const programId = "spring-2027-walkthrough";
  const kickoff = "2027-01-16T10:00:00.000Z";
  const lessons = [];
  const tests = [];
  SPRING_OUTLINE.forEach(function (item) {
    if (item.lessonId) {
      lessons.push({
        programId: programId,
        lessonId: item.lessonId,
        enabled: true,
        openAt: LATER_LESSON_OPEN_AT[item.lessonId] || "",
        closeAt: "",
        requirePre: false,
      });
    }
    if (item.assessmentId) {
      ["PRE", "POST"].forEach(function (phase) {
        const atKickoff = phase === "PRE";
        tests.push({
          programId: programId,
          testId: item.assessmentId,
          phase: phase,
          enabled: true,
          state: atKickoff ? "open" : "scheduled",
          title: item.title,
          maxTries: 1,
          openAt: atKickoff ? kickoff : (POST_OPEN_AT[item.assessmentId] || ""),
        });
      });
    }
  });
  return buildStaffPreview({
    programId: programId,
    programName: "Spring 2027 staff walkthrough",
    programLessons: lessons,
    programTests: tests,
    now: now || kickoff,
  });
}


/** True when same-origin GET /staff-private/mode identified this origin as the demo.
 * status is null on network error or timeout. A 404 is production.
 * An error or timeout stays fail-closed on loopback, and on an origin already confirmed. */
export function walkthroughDemoFromProbe(status, body, hostname, originConfirmed) {
  if (status === 200 && body && body.walkthrough === true) return true;
  if (status === 200 || status === 404) return false;
  if (hostname === "127.0.0.1" || hostname === "localhost") return true;
  if (originConfirmed === true) return true;
  return false;
}

/** Loopback fail-closed check used when the probe itself did not return. */
export function shouldPostWalkthroughLogin(hostname) {
  return walkthroughDemoFromProbe(null, null, hostname, false);
}

/** Walkthrough mode never continues into the production sign-in call. */
export function walkthroughLoginDisposition(demo, localResult) {
  if (demo !== true) return "production";
  if (localResult === "ok") return "done";
  return "stop";
}

/** Keep lesson links on this origin during the demo, including a tunnel hostname. */
export function lessonHrefForOrigin(url, preview, demo) {
  let href = url || "";
  if (demo === true) {
    const i = href.indexOf("/lessons/");
    if (i >= 0) href = href.slice(i + 1);
  }
  if (preview && href) href += (href.indexOf("?") >= 0 ? "&" : "?") + "staffPreview=1";
  return href;
}

/** Mark PRE/POST submitted from walkthrough records. Records are counts only. */
export function applyRecordedAttempts(payload, attempts) {
  const byKey = {};
  (attempts || []).forEach(function (row) {
    if (!row) return;
    const item = SPRING_OUTLINE.find(function (lesson) { return lesson.number === String(row.lesson || ""); });
    if (!item || !item.assessmentId) return;
    const phase = phaseOf(row.phase);
    const correct = Number(row.correct);
    const total = Number(row.total);
    byKey[String(item.assessmentId).toUpperCase() + "::" + phase] = {
      scoreNum: Number.isFinite(correct) ? correct : null,
      scoreDen: Number.isFinite(total) && total > 0 ? total : null,
    };
  });
  function mark(card) {
    if (!card || !card.testId) return card;
    const hit = byKey[String(card.testId).toUpperCase() + "::" + phaseOf(card.phase)];
    if (!hit) return card;
    const next = Object.assign({}, card, { submitted: true, tries: Math.max(Number(card.tries) || 0, 1) });
    if (hit.scoreNum != null && hit.scoreDen != null) {
      next.scoreNum = hit.scoreNum;
      next.scoreDen = hit.scoreDen;
    }
    return next;
  }
  return {
    programId: payload.programId,
    programName: payload.programName,
    createdAt: payload.createdAt,
    lessons: (payload.lessons || []).map(function (lesson) {
      return Object.assign({}, lesson, { pre: mark(lesson.pre), post: mark(lesson.post) });
    }),
    tests: (payload.tests || []).map(mark),
  };
}
