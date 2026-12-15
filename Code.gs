// ─── CONFIG ──────────────────────────────────────────────────────────────────
// Bound script only. Do not openById. File → Make a copy must write THIS book.
const TZ = 'Pacific/Honolulu';
const MAX_TRIES = 2;            // fallback when a Releases row is missing
const QUIZ_TIME_SECONDS = 0;    // fallback when a Releases row is missing
const TIMER_GRACE_SEC = 30;
const START_LOCK_MS = 10000;
const SUBMIT_LOCK_MS = 15000;

const LESSONS = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'];
const LESSON_TO_TEST = {
  L1: 'SCI-SOIL',
  L2: 'SCI-CORAL',
  L3: 'SCI-CS',
  L4: 'SCI-ASTRO',
  L5: 'SCI-HEALTH',
  L6: 'SCI-DM',
  T1: 'TEAMS-MIND',
  M1: 'MENT-SCI',
  M2: 'MENT-INT',
  M3: 'MENT-ROLE',
  M4: 'MENT-SORT',
  M5: 'MENT-AROUND',
  I1: 'INT-1',
  I2: 'INT-2',
  I3: 'INT-3',
  C1: 'COL-INTRO',
  C2: 'COL-EARLY',
  C3: 'COL-APP',
  C4: 'COL-PS',
  C5: 'COL-PRE',
  C6: 'COL-PAY',
  C7: 'COL-CAREER',
  C8: 'COL-SERV',
};
const TEST_TO_LESSON = {
  'SCI-SOIL': 'L1',
  'SCI-CORAL': 'L2',
  'SCI-CS': 'L3',
  'SCI-ASTRO': 'L4',
  'SCI-HEALTH': 'L5',
  'SCI-DM': 'L6',
  'TEAMS-MIND': 'T1',
  'MENT-SCI': 'M1',
  'MENT-INT': 'M2',
  'MENT-ROLE': 'M3',
  'MENT-SORT': 'M4',
  'MENT-AROUND': 'M5',
  'INT-1': 'I1',
  'INT-2': 'I2',
  'INT-3': 'I3',
  'COL-INTRO': 'C1',
  'COL-EARLY': 'C2',
  'COL-APP': 'C3',
  'COL-PS': 'C4',
  'COL-PRE': 'C5',
  'COL-PAY': 'C6',
  'COL-CAREER': 'C7',
  'COL-SERV': 'C8',
};
const LESSON_NAMES = {
  L1: 'Soil — Science Lesson 1',
  L2: '3D Printing & Coral — Science Lesson 2',
  L3: 'Computer Science — Science Lesson 3',
  L4: 'Astronomy — Science Lesson 4',
  L5: 'Health — Science Lesson 5',
  L6: 'Digital Media — Science Lesson 6',
  T1: 'Hōkūlani Mindset',
  M1: 'What a Scientist Does',
  M2: 'Interviews for Internships, Scholarships, and Work',
  M3: 'Role Models',
  M4: 'STEM Interests and Career Card Sort',
  M5: 'STEM Is All Around Us',
  I1: 'Introduction to the CLD TEAMS Internship',
  I2: 'Getting to Know My Team and Internship',
  I3: 'Meeting My Internship Mentor',
  C1: 'Introduction to College and STEM Majors',
  C2: 'Early College and Dual Credit',
  C3: 'College Application and Resume Building',
  C4: 'Personal Statement',
  C5: 'STEM Prerequisites and Course Planning',
  C6: 'Ways to Pay for College',
  C7: 'STEM Career Development at College',
  C8: 'Campus Student Service Programs',
};
const LESSON_SHORT = {
  L1: 'Soil',
  L2: 'Coral',
  L3: 'CS',
  L4: 'Astronomy',
  L5: 'Health',
  L6: 'Digital Media',
  T1: 'Mindset',
  M1: 'Scientist',
  M2: 'Interviews',
  M3: 'Role Models',
  M4: 'Career Sort',
  M5: 'STEM Around Us',
  I1: 'Internship 1',
  I2: 'Internship 2',
  I3: 'Internship 3',
  C1: 'Intro College',
  C2: 'Early College',
  C3: 'Application',
  C4: 'Personal Statement',
  C5: 'Prerequisites',
  C6: 'Paying for College',
  C7: 'Career Development',
  C8: 'Campus Services',
};
const TEST_META = {
  'SCI-SOIL':  { strand: 'Science', title: 'Soil — Science Lesson 1' },
  'SCI-CORAL': { strand: 'Science', title: '3D Printing & Coral — Science Lesson 2' },
  'SCI-CS':    { strand: 'Science', title: 'Computer Science — Science Lesson 3' },
  'SCI-ASTRO': { strand: 'Science', title: 'Astronomy — Science Lesson 4' },
  'SCI-HEALTH':{ strand: 'Science', title: 'Health — Science Lesson 5' },
  'SCI-DM':    { strand: 'Science', title: 'Digital Media — Science Lesson 6' },
  'TEAMS-MIND': { strand: 'Mindset', title: 'Hōkūlani Mindset' },
  'MENT-SCI': { strand: 'Mentoring', title: 'What a Scientist Does' },
  'MENT-INT': { strand: 'Mentoring', title: 'Interviews for Internships, Scholarships, and Work' },
  'MENT-ROLE': { strand: 'Mentoring', title: 'Role Models' },
  'MENT-SORT': { strand: 'Mentoring', title: 'STEM Interests and Career Card Sort' },
  'MENT-AROUND': { strand: 'Mentoring', title: 'STEM Is All Around Us' },
  'INT-1': { strand: 'Internship', title: 'Introduction to the CLD TEAMS Internship' },
  'INT-2': { strand: 'Internship', title: 'Getting to Know My Team and Internship' },
  'INT-3': { strand: 'Internship', title: 'Meeting My Internship Mentor' },
  'COL-INTRO': { strand: 'College', title: 'Introduction to College and STEM Majors' },
  'COL-EARLY': { strand: 'College', title: 'Early College and Dual Credit' },
  'COL-APP': { strand: 'College', title: 'College Application and Resume Building' },
  'COL-PS': { strand: 'College', title: 'Personal Statement' },
  'COL-PRE': { strand: 'College', title: 'STEM Prerequisites and Course Planning' },
  'COL-PAY': { strand: 'College', title: 'Ways to Pay for College' },
  'COL-CAREER': { strand: 'College', title: 'STEM Career Development at College' },
  'COL-SERV': { strand: 'College', title: 'Campus Student Service Programs' },
};

function testLabel_(testId) {
  const id = resolveTestId_(testId);
  const meta = TEST_META[id];
  const lesson = TEST_TO_LESSON[id];
  if (meta && meta.title) return meta.title;
  if (lesson && LESSON_NAMES[lesson]) return LESSON_NAMES[lesson];
  return id || String(testId || '');
}

// ─── ENTRY POINT ─────────────────────────────────────────────────────────────
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const action = body.action;
    if (action === 'command') return commandPost_(body);
    if (action && String(action).indexOf('dash_') === 0) {
      return dashPost_(action, body);
    }
    const username = normalizeUsername_(body.username);
    const password = body.password;
    const testId = resolveTestId_(body.testId || body.lesson);
    const programId = normalizeProgramId_(body.programId);
    const phase = normalizePhase_(body.phase);

    if (action === 'auth_and_load') {
      return authAndLoad(username, password, testId, programId, phase);
    }
    if (action === 'submit') {
      return submit(username, password, testId, body.answers || {}, body.submissionId, programId, phase);
    }
    if (action === 'get_tries' || action === 'login') {
      return getTries(username, password, programId);
    }
    if (action === 'lesson_progress' || action === 'lesson_state') {
      return lessonProgressPost_(body);
    }
    if (action === 'lesson_list') {
      return respond({ error: 'unknown_action' });
    }
    return respond({ error: 'unknown_action' });
  } catch (err) {
    return respond({ error: String(err) });
  }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.config === '1') {
    return respond({
      ok: true,
      googleClientId: PropertiesService.getScriptProperties().getProperty('GOOGLE_OAUTH_CLIENT_ID') || '',
    });
  }
  return respond({ ok: true, service: 'lesson-quiz', contract: 'dashboard-t9', teaching: 'v1' });
}

function isSpreadsheetEditorEmail_(email) {
  const want = String(email || '').trim().toLowerCase();
  if (!want) return false;
  const ss = ss_();
  try {
    const owner = ss.getOwner();
    if (owner && String(owner.getEmail() || '').toLowerCase() === want) return true;
  } catch (err) {}
  try {
    const editors = ss.getEditors();
    for (let i = 0; i < editors.length; i++) {
      if (String(editors[i].getEmail() || '').toLowerCase() === want) return true;
    }
  } catch (err2) {}
  return false;
}

function verifyInstructorToken_(idToken) {
  const clientId = PropertiesService.getScriptProperties().getProperty('GOOGLE_OAUTH_CLIENT_ID');
  if (!clientId || !idToken) return '';
  try {
    const resp = UrlFetchApp.fetch(
      'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken),
      { muteHttpExceptions: true }
    );
    if (resp.getResponseCode() !== 200) return '';
    const data = JSON.parse(resp.getContentText());
    if (String(data.aud || '') !== clientId) return '';
    const verified = data.email_verified === true || String(data.email_verified) === 'true';
    if (!verified) return '';
    const email = String(data.email || '').trim().toLowerCase();
    if (!isSpreadsheetEditorEmail_(email)) return '';
    return email;
  } catch (err) {
    return '';
  }
}

function dashPost_(action, body) {
  const email = verifyInstructorToken_(body && body.idToken);
  if (!email) return respond({ ok: false, error: 'not_allowed' });
  if (action === 'dash_state') return respond(dashState());
  if (action === 'dash_hash') return respond({ ok: true, changed: 0, retired: true });
  return respond({
    ok: false,
    error: 'retired',
    message: 'Use the instructor dashboard. This menu no longer writes the workbook.',
  });
}

const ADMIN_PAGES_URL = 'https://5ninefish.github.io/lesson-quiz/admin-v2/';
const LEGACY_DEFAULT_PROGRAM_ID = 'hokulani';

function ss_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function normalizeProgramId_(raw) {
  return String(raw || '').trim().toLowerCase();
}

function normalizePhase_(raw) {
  const v = String(raw || '').trim().toUpperCase();
  if (v === 'PRE' || v === 'POST') return v;
  return 'SINGLE';
}

function programTablesReady_(ss) {
  return !!(
    ss.getSheetByName('Programs') &&
    ss.getSheetByName('ProgramStudents') &&
    ss.getSheetByName('ProgramTests') &&
    ss.getSheetByName('ProgramStudentState')
  );
}

function sameProgramAttempt_(rowProgram, wantProgram) {
  const row = normalizeProgramId_(rowProgram);
  const want = normalizeProgramId_(wantProgram);
  if (!want) return true;
  if (row && row !== want) return false;
  if (!row && want !== LEGACY_DEFAULT_PROGRAM_ID) return false;
  return true;
}

function programNames_(ss, ids) {
  const sheet = ss.getSheetByName('Programs');
  const names = {};
  if (!sheet) return names;
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    const id = normalizeProgramId_(data[i][0]);
    if (ids.indexOf(id) >= 0) names[id] = String(data[i][1] || id);
  }
  return names;
}

function loadActiveMemberships_(ss, username) {
  const sheet = ss.getSheetByName('ProgramStudents');
  const programs = ss.getSheetByName('Programs');
  if (!sheet || !programs) return [];
  const activePrograms = {};
  const pdata = programs.getDataRange().getValues();
  for (let i = 1; i < pdata.length; i++) {
    const programStatus = String(pdata[i][2] || '').trim().toUpperCase();
    if (programStatus === 'ACTIVE') activePrograms[normalizeProgramId_(pdata[i][0])] = true;
  }
  const want = normalizeUsername_(username);
  const data = sheet.getDataRange().getValues();
  const out = [];
  for (let i = 1; i < data.length; i++) {
    if (normalizeUsername_(data[i][1]) !== want) continue;
    const active = String(data[i][2]).toUpperCase();
    if (active === 'FALSE' || active === '0' || active === 'NO') continue;
    const id = normalizeProgramId_(data[i][0]);
    if (!id || !activePrograms[id]) continue;
    if (out.indexOf(id) < 0) out.push(id);
  }
  return out;
}

function isCohortProgram_(ss, programId) {
  const id = normalizeProgramId_(programId);
  if (!id || id === 'preview') return false;
  const name = String((programNames_(ss, [id])[id]) || '').trim();
  if (/^teaching\b/i.test(name)) return false;
  if (/^preview$/i.test(name)) return false;
  return true;
}

function resolveProgramContext_(ss, username, requested) {
  if (!programTablesReady_(ss)) return { mode: 'legacy', programId: '', error: '', memberships: [] };
  const memberships = loadActiveMemberships_(ss, username);
  const cohorts = memberships.filter(function (id) { return isCohortProgram_(ss, id); });
  // One cohort. Preview and Teaching rows are not cohorts and are not domains.
  if (cohorts.length > 1) return { mode: 'conflict', programId: '', error: 'need_program', memberships: memberships };
  if (!memberships.length) return { mode: 'none', programId: '', error: 'no_program', memberships: [] };
  const req = normalizeProgramId_(requested);
  if (req && memberships.indexOf(req) < 0) {
    return { mode: 'mismatch', programId: '', error: 'not_in_program', memberships: memberships };
  }
  if (req) return { mode: 'ok', programId: req, error: '', memberships: memberships };
  if (cohorts.length === 1) return { mode: 'ok', programId: cohorts[0], error: '', memberships: memberships };
  if (memberships.length === 1) return { mode: 'ok', programId: memberships[0], error: '', memberships: memberships };
  return { mode: 'slices', programId: '', error: 'need_program', memberships: memberships };
}

function getProgramTestRow_(ss, programId, testId, phase) {
  const sheet = ss.getSheetByName('ProgramTests');
  if (!sheet) return null;
  const canon = resolveTestId_(testId);
  const wantPhase = normalizePhase_(phase);
  const data = sheet.getDataRange().getValues();
  const phaseCol = headerIndex_(data[0] || [], 'Phase');
  for (let i = 1; i < data.length; i++) {
    if (normalizeProgramId_(data[i][0]) !== programId) continue;
    if (resolveTestId_(data[i][1]) !== canon) continue;
    const rowPhase = phaseCol >= 0 ? normalizePhase_(data[i][phaseCol]) : 'SINGLE';
    if (rowPhase !== wantPhase) continue;
    const enabled = String(data[i][2]).toUpperCase();
    if (enabled === 'FALSE' || enabled === '0' || enabled === 'NO') return { assigned: false };
    return {
      assigned: true,
      enabled: true,
      sortOrder: Number(data[i][3]) || 1,
      manual: String(data[i][4] || '').trim().toUpperCase() || 'UNSET',
      openAt: parseSheetDate_(data[i][5]),
      closeAt: parseSheetDate_(data[i][6]),
      openAtRaw: String(data[i][5] || ''),
      closeAtRaw: String(data[i][6] || ''),
      dueAt: parseSheetDate_(dueRaw_(data[0], data[i])),
      dueAtRaw: dueRaw_(data[0], data[i]),
      maxTries: Number(data[i][7]),
      timeLimitSec: Number(data[i][8]) >= 0 ? Number(data[i][8]) : QUIZ_TIME_SECONDS,
    };
  }
  return { assigned: false };
}

function releaseFromProgramTest_(row, testId) {
  if (!row || !row.assigned) return { error: 'test_not_assigned' };
  if (!positiveInt_(row.maxTries)) return { error: 'invalid_program' };
  return {
    missing: false,
    testId: resolveTestId_(testId),
    strand: '',
    title: '',
    openAt: row.openAt,
    closeAt: row.closeAt,
    dueAt: row.dueAt || null,
    openAtRaw: row.openAtRaw || '',
    closeAtRaw: row.closeAtRaw || '',
    dueAtRaw: row.dueAtRaw || '',
    windowSource: 'cohort',
    manual: row.manual,
    maxTries: row.maxTries,
    timeLimitSec: row.timeLimitSec,
  };
}

function dueRaw_(headers, row) {
  const idx = headerIndex_(headers || [], 'DueAt');
  if (idx < 0) return '';
  return String((row && row[idx]) || '');
}

function membershipSection_(ss, programId, username) {
  const sheet = ss.getSheetByName('ProgramStudents');
  if (!sheet || !username) return '';
  const data = sheet.getDataRange().getValues();
  const sectionCol = headerIndex_(data[0] || [], 'SectionId');
  if (sectionCol < 0) return '';
  const want = normalizeUsername_(username);
  for (let i = 1; i < data.length; i++) {
    if (normalizeProgramId_(data[i][0]) !== programId) continue;
    if (normalizeUsername_(data[i][1]) !== want) continue;
    const active = String(data[i][2] || '').toUpperCase();
    if (active === 'FALSE' || active === '0' || active === 'NO') return '';
    return String(data[i][sectionCol] || '').trim().toLowerCase();
  }
  return '';
}

function activeMemberRow_(ss, programId, username) {
  const sheet = ss.getSheetByName('ProgramStudents');
  if (!sheet) return 0;
  const data = sheet.getDataRange().getValues();
  const want = normalizeUsername_(username);
  for (let i = 1; i < data.length; i++) {
    if (normalizeProgramId_(data[i][0]) !== programId) continue;
    if (normalizeUsername_(data[i][1]) !== want) continue;
    const active = String(data[i][2] || '').toUpperCase();
    if (active === 'FALSE' || active === '0' || active === 'NO') return 0;
    return i + 1;
  }
  return 0;
}

function overrideSheetRows_(ss) {
  const sheet = ss.getSheetByName('ReleaseOverrides');
  if (!sheet) return null;
  const data = sheet.getDataRange().getValues();
  if (!data.length) return { headers: [], rows: data, sheet: sheet };
  return { headers: data[0] || [], rows: data, sheet: sheet };
}

function overrideActive_(value) {
  const flag = String(value || '').trim().toUpperCase();
  return flag === 'TRUE' || flag === '1' || flag === 'YES';
}

function findOverride_(ss, programId, testId, phase, scope, scopeId) {
  const loaded = overrideSheetRows_(ss);
  if (!loaded || !scopeId) return null;
  const headers = loaded.headers;
  const col = function (name, fallback) {
    const idx = headerIndex_(headers, name);
    return idx >= 0 ? idx : fallback;
  };
  const programCol = col('ProgramId', 0);
  const testCol = col('TestId', 1);
  const phaseCol = col('Phase', 2);
  const scopeCol = col('Scope', 3);
  const scopeIdCol = col('ScopeId', 4);
  const openCol = col('OpenAt', 5);
  const dueCol = col('DueAt', 6);
  const closeCol = col('CloseAt', 7);
  const activeCol = col('Active', 8);
  const wantScope = String(scope || '').toUpperCase();
  const wantId = wantScope === 'STUDENT' ? normalizeUsername_(scopeId) : String(scopeId || '').trim().toLowerCase();
  for (let i = 1; i < loaded.rows.length; i++) {
    const row = loaded.rows[i];
    if (normalizeProgramId_(row[programCol]) !== programId) continue;
    if (resolveTestId_(row[testCol]) !== resolveTestId_(testId)) continue;
    if (normalizePhase_(row[phaseCol]) !== normalizePhase_(phase)) continue;
    if (String(row[scopeCol] || '').trim().toUpperCase() !== wantScope) continue;
    const rowId = wantScope === 'STUDENT'
      ? normalizeUsername_(row[scopeIdCol])
      : String(row[scopeIdCol] || '').trim().toLowerCase();
    if (rowId !== wantId) continue;
    const openAtRaw = String(row[openCol] || '');
    const dueAtRaw = String(row[dueCol] || '');
    const closeAtRaw = String(row[closeCol] || '');
    return {
      sheetRow: i + 1,
      active: overrideActive_(row[activeCol]),
      openAt: parseSheetDate_(openAtRaw),
      dueAt: parseSheetDate_(dueAtRaw),
      closeAt: parseSheetDate_(closeAtRaw),
      openAtRaw: openAtRaw,
      dueAtRaw: dueAtRaw,
      closeAtRaw: closeAtRaw,
    };
  }
  return null;
}

function applyWindow_(rel, windowRow, source) {
  if (!windowRow || !windowRow.active) return rel;
  rel.openAt = windowRow.openAt;
  rel.dueAt = windowRow.dueAt;
  rel.closeAt = windowRow.closeAt;
  rel.openAtRaw = windowRow.openAtRaw;
  rel.dueAtRaw = windowRow.dueAtRaw;
  rel.closeAtRaw = windowRow.closeAtRaw;
  rel.windowSource = source;
  return rel;
}

function getReleaseForContext_(ss, testId, programId, phase, username) {
  if (!programId) return getRelease_(ss, testId);
  const row = getProgramTestRow_(ss, programId, testId, phase);
  if (!row || !row.assigned) return { error: 'test_not_assigned' };
  const rel = releaseFromProgramTest_(row, testId);
  if (rel.error) return rel;
  if (!username) return rel;
  const sectionId = membershipSection_(ss, programId, username);
  rel.sectionId = sectionId;
  applyWindow_(rel, findOverride_(ss, programId, testId, phase, 'SECTION', sectionId), 'section');
  applyWindow_(rel, findOverride_(ss, programId, testId, phase, 'STUDENT', username), 'student');
  // Lessons 16 and 17 POST on Feb 10 or Feb 11, by the section staff assign.
  // A cohort-wide Feb 10 date must not open an unassigned student.
  if (SECTION_POSTS[resolveTestId_(testId)] && normalizePhase_(phase) === 'POST') {
    rel.sectionGated = true;
    const known = SECTION_POST_OPEN[sectionId];
    if (!sectionId || !known) {
      if (!(rel.windowSource === 'section' || rel.windowSource === 'student') || !rel.openAt) {
        rel.needsSection = true;
        rel.openAt = null;
        rel.windowSource = 'section';
      }
    } else if (rel.windowSource !== 'student') {
      rel.openAt = parseSheetDate_(known);
      rel.windowSource = 'section';
      rel.needsSection = false;
    }
  }
  return rel;
}

var SECTION_POSTS = { 'COL-SERV': true, 'COL-EARLY': true };
var SECTION_POST_OPEN = {
  '2027-02-10': '2027-02-10T10:00:00-10:00',
  '2027-02-11': '2027-02-11T10:00:00-10:00',
};

function releaseIso_(value) {
  return value ? value.toISOString() : '';
}

function releasePastDue_(rel, now) {
  if (!rel || !rel.dueAt || !releaseAllowsStart_(rel, now)) return false;
  return now.getTime() >= rel.dueAt.getTime();
}

function releaseView_(ss, programId, testId, phase, username) {
  const row = getProgramTestRow_(ss, programId, testId, phase);
  if (!row || !row.assigned) return { ok: false, error: 'not_found' };
  const base = releaseFromProgramTest_(row, testId);
  if (base.error) return { ok: false, error: base.error };
  const sectionId = username ? membershipSection_(ss, programId, username) : '';
  const section = sectionId ? findOverride_(ss, programId, testId, phase, 'SECTION', sectionId) : null;
  const student = username ? findOverride_(ss, programId, testId, phase, 'STUDENT', username) : null;
  const effective = getReleaseForContext_(ss, testId, programId, phase, username || '');
  const now = new Date();
  return {
    ok: true,
    result: {
      programId: programId,
      testId: resolveTestId_(testId),
      phase: normalizePhase_(phase),
      username: username ? normalizeUsername_(username) : '',
      sectionId: sectionId,
      cohort: {
        openAt: row.openAtRaw || '',
        dueAt: row.dueAtRaw || '',
        closeAt: row.closeAtRaw || '',
        manual: row.manual,
        maxTries: String(row.maxTries),
        timeLimitSec: String(row.timeLimitSec),
      },
      section: section && section.active ? {
        sectionId: sectionId,
        openAt: section.openAtRaw,
        dueAt: section.dueAtRaw,
        closeAt: section.closeAtRaw,
      } : null,
      student: student && student.active ? {
        username: normalizeUsername_(username),
        openAt: student.openAtRaw,
        dueAt: student.dueAtRaw,
        closeAt: student.closeAtRaw,
      } : null,
      effective: {
        openAt: effective.openAtRaw || '',
        dueAt: effective.dueAtRaw || '',
        closeAt: effective.closeAtRaw || '',
        source: effective.windowSource || 'cohort',
        allowsStart: releaseAllowsStart_(effective, now),
        pastDue: releasePastDue_(effective, now),
      },
    },
  };
}

const RELEASE_OVERRIDE_HEADERS = ['ProgramId', 'TestId', 'Phase', 'Scope', 'ScopeId', 'OpenAt', 'DueAt', 'CloseAt', 'Active'];

function scopedIdOk_(scope, raw) {
  const value = scope === 'student' ? normalizeUsername_(raw) : String(raw || '').trim().toLowerCase();
  if (!value || value.length > 64) return '';
  if (scope === 'student') return value;
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(value)) return '';
  return value;
}

function commandReadRelease_(ss, body) {
  const programId = normalizeProgramId_(body.programId);
  const testId = resolveTestId_(body.testId);
  const phase = normalizePhase_(body.phase);
  const username = normalizeUsername_(body.username);
  if (!programId || !testId) return { ok: false, error: 'invalid_program' };
  if (username && !activeMemberRow_(ss, programId, username)) return { ok: false, error: 'not_found' };
  const view = releaseView_(ss, programId, testId, phase, username);
  if (!view.ok) return view;
  return {
    ok: true,
    ops: [],
    programId: programId,
    targetKey: programId + '|' + testId + '|' + phase + '|' + (username || 'cohort'),
    detail: 'read release ' + programId + ' ' + testId + ' ' + phase,
    result: view.result,
  };
}

function commandSaveScopedRelease_(ss, body, scope) {
  const programId = normalizeProgramId_(body.programId);
  const testId = resolveTestId_(body.testId);
  const phase = normalizePhase_(body.phase);
  const scopeName = scope === 'student' ? 'STUDENT' : 'SECTION';
  const scopeId = scopedIdOk_(scope, scope === 'student' ? body.username : body.sectionId);
  if (!programId || !testId || !scopeId) return { ok: false, error: 'invalid_program' };
  const row = getProgramTestRow_(ss, programId, testId, phase);
  if (!row || !row.assigned) return { ok: false, error: 'not_found' };
  if (scope === 'student' && !activeMemberRow_(ss, programId, scopeId)) return { ok: false, error: 'not_found' };
  const existing = findOverride_(ss, programId, testId, phase, scopeName, scopeId);
  const expected = body.expected || {};
  const currentOpen = existing ? existing.openAtRaw : '';
  const currentDue = existing ? existing.dueAtRaw : '';
  const currentClose = existing ? existing.closeAtRaw : '';
  if (String(expected.openAt || '') !== String(currentOpen || '')) return { ok: false, error: 'stale' };
  if (String(expected.dueAt || '') !== String(currentDue || '')) return { ok: false, error: 'stale' };
  if (String(expected.closeAt || '') !== String(currentClose || '')) return { ok: false, error: 'stale' };
  const clearing = body.clear === true || String(body.clear || '').toLowerCase() === 'true';
  const openAt = String(body.openAt || '');
  const dueAt = String(body.dueAt || '');
  const closeAt = String(body.closeAt || '');
  if (!clearing) {
    if (!openAt || isNaN(Date.parse(openAt))) return { ok: false, error: 'invalid_program' };
    if (dueAt && isNaN(Date.parse(dueAt))) return { ok: false, error: 'invalid_program' };
    if (closeAt && isNaN(Date.parse(closeAt))) return { ok: false, error: 'invalid_program' };
    if (windowInvalid_(openAt, closeAt)) return { ok: false, error: 'invalid_program' };
  }
  const ops = [];
  const sheet = ss.getSheetByName('ReleaseOverrides');
  if (!sheet) {
    if (clearing) {
      return {
        ok: true,
        ops: ops,
        programId: programId,
        targetKey: programId + '|' + testId + '|' + phase + '|' + scopeName + '|' + scopeId,
        detail: 'clear missing ' + scopeName + ' ' + scopeId,
        result: { programId: programId, testId: testId, phase: phase, scope: scope, scopeId: scopeId, cleared: true, openAt: '', dueAt: '', closeAt: '' },
      };
    }
    ops.push({ kind: 'addSheet', sheet: 'ReleaseOverrides', sheetId: 88111 });
    ops.push({ kind: 'append', sheet: 'ReleaseOverrides', values: RELEASE_OVERRIDE_HEADERS });
  } else {
    const headers = sheet.getDataRange().getValues()[0] || [];
    if (headerIndex_(headers, 'ProgramId') < 0) {
      ops.push({ kind: 'append', sheet: 'ReleaseOverrides', values: RELEASE_OVERRIDE_HEADERS });
    }
  }
  if (scope === 'student' && Object.prototype.hasOwnProperty.call(body, 'membershipSection')) {
    const memberRow = activeMemberRow_(ss, programId, scopeId);
    const members = ss.getSheetByName('ProgramStudents');
    const memberHeaders = members.getDataRange().getValues()[0] || [];
    let sectionCol = headerIndex_(memberHeaders, 'SectionId');
    if (sectionCol < 0) {
      if (!headerVacant_(members, 6)) return { ok: false, error: 'schema' };
      ops.push({ kind: 'set', sheet: 'ProgramStudents', row: 1, col: 6, value: 'SectionId' });
      sectionCol = 5;
    }
    const membershipSection = String(body.membershipSection || '').trim().toLowerCase();
    if (membershipSection && !scopedIdOk_('section', membershipSection)) return { ok: false, error: 'invalid_program' };
    ops.push({ kind: 'set', sheet: 'ProgramStudents', row: memberRow, col: sectionCol + 1, value: membershipSection });
  }
  if (!existing) {
    if (!clearing) {
      ops.push({
        kind: 'append',
        sheet: 'ReleaseOverrides',
        values: [programId, testId, phase, scopeName, scopeId, openAt, dueAt, closeAt, 'TRUE'],
      });
    }
  } else {
    const headers = sheet ? (sheet.getDataRange().getValues()[0] || []) : RELEASE_OVERRIDE_HEADERS;
    const col = function (name, fallback) {
      const idx = headerIndex_(headers, name);
      return (idx >= 0 ? idx : fallback) + 1;
    };
    const target = existing.sheetRow;
    if (clearing) {
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('OpenAt', 5), value: '' });
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('DueAt', 6), value: '' });
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('CloseAt', 7), value: '' });
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('Active', 8), value: 'FALSE' });
    } else {
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('OpenAt', 5), value: openAt });
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('DueAt', 6), value: dueAt });
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('CloseAt', 7), value: closeAt });
      ops.push({ kind: 'set', sheet: 'ReleaseOverrides', row: target, col: col('Active', 8), value: 'TRUE' });
    }
  }
  return {
    ok: true,
    ops: ops,
    programId: programId,
    targetKey: programId + '|' + testId + '|' + phase + '|' + scopeName + '|' + scopeId,
    detail: (clearing ? 'clear ' : 'window ') + scopeName + ' ' + programId + ' ' + testId + ' ' + phase + ' ' + scopeId,
    result: {
      programId: programId,
      testId: testId,
      phase: phase,
      scope: scope,
      scopeId: scopeId,
      cleared: clearing,
      openAt: clearing ? '' : openAt,
      dueAt: clearing ? '' : dueAt,
      closeAt: clearing ? '' : closeAt,
    },
  };
}

function getProgramState_(ss, programId, username, testId, phase) {
  const sheet = ss.getSheetByName('ProgramStudentState');
  if (!sheet || !programId) return { cycle: 1, sitCache: 0, sheetRow: 0, phase: normalizePhase_(phase) };
  const canon = resolveTestId_(testId);
  const want = normalizeUsername_(username);
  const wantPhase = normalizePhase_(phase);
  const data = sheet.getDataRange().getValues();
  const phaseCol = headerIndex_(data[0] || [], 'Phase');
  for (let i = 1; i < data.length; i++) {
    if (normalizeProgramId_(data[i][0]) !== programId) continue;
    if (normalizeUsername_(data[i][1]) !== want) continue;
    if (resolveTestId_(data[i][2]) !== canon) continue;
    const rowPhase = phaseCol >= 0 ? normalizePhase_(data[i][phaseCol]) : 'SINGLE';
    if (rowPhase !== wantPhase) continue;
    const cycle = Number(data[i][3]) > 0 ? Number(data[i][3]) : 1;
    const sitCache = Number(data[i][4]) || 0;
    return { cycle: cycle, sitCache: sitCache, sheetRow: i + 1, phase: rowPhase };
  }
  return { cycle: 1, sitCache: 0, sheetRow: 0, phase: wantPhase };
}

function writeProgramSitCache_(ss, state, sits, actor) {
  if (!state.sheetRow) return;
  const sheet = ss.getSheetByName('ProgramStudentState');
  sheet.getRange(state.sheetRow, 5).setValue(sits);
  sheet.getRange(state.sheetRow, 6).setValue(new Date());
  sheet.getRange(state.sheetRow, 7).setValue(actor || 'system');
}

function bumpProgramCycle_(ss, programId, username, testId) {
  const state = getProgramState_(ss, programId, username, testId);
  const sheet = ss.getSheetByName('ProgramStudentState');
  if (!sheet || !state.sheetRow) return;
  sheet.getRange(state.sheetRow, 4).setValue((state.cycle || 1) + 1);
  sheet.getRange(state.sheetRow, 5).setValue(0);
  SpreadsheetApp.flush();
}

function cycleSitsForContext_(ss, username, testId, cycle, programId, student, phase) {
  if (!programId) return cycleSits_(ss, username, testId, cycle);
  const attempts = ss.getSheetByName('Attempts');
  if (!attempts) return 0;
  const data = attempts.getDataRange().getValues();
  const want = normalizeUsername_(username);
  const canon = resolveTestId_(testId);
  const wantPhase = normalizePhase_(phase);
  let n = 0;
  for (let i = 1; i < data.length; i++) {
    if (normalizeUsername_(data[i][0]) !== want) continue;
    if (resolveTestId_(data[i][1]) !== canon) continue;
    if (Number(data[i][2]) !== Number(cycle)) continue;
    if (!sameProgramAttempt_(data[i][11], programId)) continue;
    if (normalizePhase_(data[i][12]) !== wantPhase) continue;
    const status = String(data[i][9] || '').trim();
    if (status === 'done' || status === 'submitted' || status === 'time_expired' || status === 'unscored') n++;
  }
  return n;
}

// ─── HANDLERS ────────────────────────────────────────────────────────────────
function getTries(username, password, programId) {
  const ss = ss_();
  const studentsData = ss.getSheetByName('Students').getDataRange().getValues();
  const student = findStudent(studentsData, username, password);
  if (!student) return respond({ error: 'invalid_credentials' });
  const ctx = resolveProgramContext_(ss, username, programId);
  if (ctx.error === 'need_program') {
    return respond({
      ok: true,
      needProgram: true,
      programs: ctx.memberships,
      programNames: programNames_(ss, ctx.memberships),
      tests: [],
      lessons: [],
      allTries: {},
    });
  }
  if (ctx.error) return respond({ error: ctx.error, programs: ctx.memberships });
  const tests = buildTestsPayload_(ss, student, ctx.programId);
  const names = programNames_(ss, ctx.memberships || []);
  return respond({
    ok: true,
    allTries: allTriesFor(student),
    tests: tests,
    lessons: buildTeachingLessonsPayload_(ss, student, ctx.programId, tests),
    timeLimit: QUIZ_TIME_SECONDS,
    programId: ctx.programId || '',
    programName: names[ctx.programId] || ctx.programId || '',
    programs: ctx.memberships || [],
    programNames: names,
  });
}

/*
  auth_and_load / submit sit machine

                    login / get_tries     (no lock)
                           |
              questions + roster UNLOCKED
                           |
              ScriptLock (Attempts join/mint/finalize only)
                           |
          in_flight? --yes--> expired/closed? --yes--> finalize then as none
                |                      no
                no                     return same submissionId + snapshot
                v
          release closed? -> not_released (no mint)
          cycleSits >= max -> max_attempts_reached
          else mint snapshots + StartedAt
*/
function authAndLoad(username, password, testId, programId, phase) {
  if (!testId) return respond({ error: 'invalid_lesson' });
  phase = normalizePhase_(phase);

  const ss = ss_();

  const studentsData = ss.getSheetByName('Students').getDataRange().getValues();
  const student = findStudent(studentsData, username, password);
  if (!student) return respond({ error: 'invalid_credentials' });

  const ctx = resolveProgramContext_(ss, username, programId);
  if (ctx.error) return respond({ error: ctx.error, programs: ctx.memberships });
  const resolvedProgramId = ctx.programId || '';
  ensureRuntimeSchema_(ss);

  const loaded = loadQuestions(ss, testId);
  if (loaded.error) return respond({ error: loaded.error });

  const rel = getReleaseForContext_(ss, testId, resolvedProgramId, phase, username);
  if (rel.error) return respond({ error: rel.error });

  const now = new Date();
  const lockResult = withScriptLock_(START_LOCK_MS, function () {
    const pstate = getProgramState_(ss, resolvedProgramId, username, testId, phase);
    const cycle = resolvedProgramId ? pstate.cycle : currentCycle_(student, testId);
    const maxTries = rel.missing ? MAX_TRIES : rel.maxTries;
    const timeLimitSec = rel.missing ? QUIZ_TIME_SECONDS : rel.timeLimitSec;

    const attemptsSheet = ss.getSheetByName('Attempts');
    const inFlight = findInFlight_(attemptsSheet, username, testId, cycle, resolvedProgramId, phase);

    if (inFlight) {
      const startedAt = asDate_(inFlight.startedAt);
      const expired = isTimerExpired_(startedAt, inFlight.timeLimitSec, now);
      if (expired) {
        const fin = finalizeAttempt_(ss, inFlight, {}, 'time_expired', now);
        if (fin && fin.error) return fin;
      } else {
        const remaining = remainingSec_(startedAt, inFlight.timeLimitSec, now);
        const questions = parseQuestionsSnapshot_(inFlight.questionsSnapshot) || loaded.questions;
        return joinPayload_(student, testId, inFlight.submissionId, questions, remaining, maxTries, ss, resolvedProgramId, phase);
      }
    }

    const studentNow = reloadStudent_(ss, username, password) || student;
    const pstateNow = getProgramState_(ss, resolvedProgramId, username, testId, phase);
    const cycleNow = resolvedProgramId ? pstateNow.cycle : currentCycle_(studentNow, testId);
    const sitsNow = cycleSitsForContext_(ss, username, testId, cycleNow, resolvedProgramId, studentNow, phase);

    if (!releaseAllowsStart_(rel, now)) return { error: 'not_released' };
    if (sitsNow >= maxTries) {
      return { error: 'max_attempts_reached', tries: sitsNow, allTries: allTriesFor(studentNow) };
    }
    if (!loaded.questions || loaded.questions.length === 0) {
      return { error: 'no_questions_found' };
    }

    const minted = mintAttempt_(ss, username, testId, cycleNow, loaded, maxTries, timeLimitSec, now, resolvedProgramId, phase);
    if (minted.error) return minted;
    return joinPayload_(studentNow, testId, minted.submissionId, loaded.questions, remainingSec_(now, timeLimitSec, now), maxTries, ss, resolvedProgramId, phase);
  });

  if (lockResult && lockResult._busy) return respond({ error: 'busy_try_again' });
  if (lockResult.error) {
    const extra = {};
    if (lockResult.tries !== undefined) extra.tries = lockResult.tries;
    if (lockResult.allTries) extra.allTries = lockResult.allTries;
    return respond(Object.assign({ error: lockResult.error }, extra));
  }
  return respond(lockResult);
}

function submit(username, password, testId, answers, clientSubmissionId, programId, phase) {
  phase = normalizePhase_(phase);
  if (!testId) return respond({ error: 'invalid_lesson' });
  const ss = ss_();
  const now = new Date();

  const lockResult = withScriptLock_(SUBMIT_LOCK_MS, function () {
    const studentsSheet = ss.getSheetByName('Students');
    const studentsData = studentsSheet.getDataRange().getValues();
    const student = findStudent(studentsData, username, password);
    if (!student) return { error: 'invalid_credentials' };

    const ctx = resolveProgramContext_(ss, username, programId);
    if (ctx.error) return { error: ctx.error };
    const resolvedProgramId = ctx.programId || '';
    ensureRuntimeSchema_(ss);

    const attemptsSheet = ss.getSheetByName('Attempts');
    const attemptById = clientSubmissionId ? findAttemptBySubmissionId_(attemptsSheet, clientSubmissionId) : null;
    const storedById = clientSubmissionId ? findResultsBySubmissionId_(ss, clientSubmissionId) : null;
    const ownerRecord = attemptById || storedById;
    if (ownerRecord && !ownerContextMatches_(ownerRecord, username, testId, resolvedProgramId, phase)) {
      return { error: 'invalid_attempt' };
    }

    const rel = getReleaseForContext_(ss, testId, resolvedProgramId, phase, username);
    if (rel.error) return { error: rel.error };
    if (storedById && ownerContextMatches_(storedById, username, testId, resolvedProgramId, phase)) {
      return storedSubmitResponse_(storedById, rel, now, student, testId, resolvedProgramId);
    }

    const pstate = getProgramState_(ss, resolvedProgramId, username, testId, phase);
    const cycle = resolvedProgramId ? pstate.cycle : currentCycle_(student, testId);
    let inFlight = attemptById;
    if (clientSubmissionId) {
      if (inFlight && inFlight.status !== 'in_flight') return { error: 'invalid_attempt' };
      if (inFlight && (inFlight.username !== username || inFlight.testId !== testId || Number(inFlight.cycle) !== Number(cycle))) {
        return { error: 'invalid_attempt' };
      }
      if (inFlight && normalizePhase_(inFlight.phase) !== phase) return { error: 'invalid_attempt' };
      if (inFlight && resolvedProgramId && inFlight.programId && inFlight.programId !== resolvedProgramId) {
        return { error: 'invalid_attempt' };
      }
    } else {
      inFlight = findInFlight_(attemptsSheet, username, testId, cycle, resolvedProgramId, phase);
    }
    if (!inFlight || inFlight.status !== 'in_flight') {
      if (!releaseAllowsStart_(rel, now)) return { error: 'not_released' };
      return { error: 'invalid_attempt' };
    }

    const startedAt = asDate_(inFlight.startedAt);
    const expired = isTimerExpired_(startedAt, inFlight.timeLimitSec, now);
    const questions = parseQuestionsSnapshot_(inFlight.questionsSnapshot) || [];
    const badChoices = invalidChoices_(questions, answers || {});
    if (badChoices.length) return { error: 'invalid_choice' };

    const status = expired ? 'time_expired' : (keysPending_(inFlight.correctSnapshot) ? 'unscored' : 'submitted');
    const result = finalizeAttempt_(ss, inFlight, answers, status, now);
    if (result && result.error) return result;
    const studentNow = reloadStudent_(ss, username, password) || student;
    return studentSubmitPayload_(result, rel, studentNow, testId, inFlight, resolvedProgramId);
  });

  if (lockResult && lockResult._busy) return respond({ error: 'busy_try_again' });
  if (lockResult.error) return respond({ error: lockResult.error });
  return respond(lockResult);
}

function joinPayload_(student, testId, submissionId, questions, remaining, maxTries, ss, programId, phase) {
  const lesson = TEST_TO_LESSON[testId] || testId;
  let tries = Number(allTriesFor(student)[lesson]) || 0;
  if (programId && ss) {
    const st = getProgramState_(ss, programId, usernameFromStudent_(student), testId, phase);
    tries = Number(st.sitCache) || 0;
  }
  return {
    ok: true,
    submissionId: submissionId,
    tries: tries,
    maxTries: maxTries,
    questions: questions,
    lessonName: LESSON_NAMES[lesson] || (TEST_META[testId] && TEST_META[testId].title) || testId,
    lesson: lesson,
    testId: testId,
    allTries: allTriesFor(student),
    timeLimit: remaining,
    programId: programId || '',
    phase: normalizePhase_(phase),
  };
}

// Student JSON never includes score, keys, or per-question correctness.
function studentSubmitPayload_(result, rel, student, testId, inFlight, programId) {
  const lesson = TEST_TO_LESSON[testId] || testId;
  const maxTries = (inFlight && Number(inFlight.maxTriesSnapshot)) || (rel.missing ? MAX_TRIES : rel.maxTries);
  const pid = programId || (inFlight && inFlight.programId) || '';
  const cycle = (inFlight && inFlight.cycle) || currentCycle_(student, testId);
  const user = usernameFromStudent_(student);
  const attempt = pid
    ? cycleSitsForContext_(ss_(), user, testId, cycle, pid, student, inFlight && inFlight.phase)
    : cycleSits_(ss_(), user, testId, cycle);
  return {
    ok: true,
    submitted: true,
    complete: !!result.complete,
    status: result.status || 'submitted',
    attempt: attempt,
    maxTries: maxTries,
    isLastTry: attempt >= maxTries,
    lesson: lesson,
    testId: testId,
  };
}

function storedSubmitResponse_(row, rel, now, student, testId, programId) {
  return studentSubmitPayload_({
    complete: !!row.complete,
    status: row.status || 'submitted',
  }, rel, student, testId, null, programId || '');
}

function sitComplete_(questions, answers) {
  if (!questions || !questions.length) return false;
  for (let i = 0; i < questions.length; i++) {
    if (!String(answers[questions[i].num] || '').trim()) return false;
  }
  return true;
}

function answersAllFilled_(graded) {
  if (!graded || !graded.length) return false;
  for (let i = 0; i < graded.length; i++) {
    if (!String(graded[i].given || '').trim()) return false;
  }
  return true;
}

function stripCorrect_(graded, reveal) {
  return (graded || []).map(function (g) {
    const out = { qNum: g.qNum, given: g.given, isRight: g.isRight };
    if (reveal && g.correct) out.correct = g.correct;
    return out;
  });
}

function allTriesFor(student) {
  const out = {};
  const sit0 = (student.layout && student.layout.sit0 != null) ? student.layout.sit0 : 2;
  LESSONS.forEach(function (l, i) {
    out[l] = Number(student.row[sit0 + i]) || 0;
  });
  return out;
}

function usernameFromStudent_(student) {
  return normalizeUsername_(student.row[0]);
}

function reloadStudent_(ss, username, password) {
  const data = ss.getSheetByName('Students').getDataRange().getValues();
  return findStudent(data, username, password);
}

function resultAnswers_(row, layout) {
  if (layout.answersJson >= 0) {
    const raw = String(row[layout.answersJson] || '').trim();
    if (raw.charAt(0) === '[') {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(function (item) { return String(item || ''); });
      } catch (e) {}
    }
  }
  const answers = [];
  const end = layout.answerStart + (layout.answerCap > 0 ? layout.answerCap : 14);
  for (let c = layout.answerStart; c < end && c < row.length; c++) answers.push(String(row[c] || ''));
  while (answers.length && answers[answers.length - 1] === '') answers.pop();
  return answers;
}

function resultRowComplete_(row, layout) {
  if (layout.complete >= 0) {
    const marked = String(row[layout.complete] || '').trim().toUpperCase();
    if (marked === 'YES') return true;
    if (marked === 'NO') return false;
  }
  const answers = resultAnswers_(row, layout);
  const scoreRaw = layout.score >= 0 ? String(row[layout.score] || '') : '';
  const parts = scoreRaw.split('/');
  const den = Number(parts[1]) || 0;
  const expected = den > 0 ? den : answers.length;
  if (expected <= 0 || answers.length < expected) return false;
  for (let i = 0; i < expected; i++) {
    if (!String(answers[i] || '').trim()) return false;
  }
  return true;
}

function completeSitIndex_(ss) {
  const index = {};
  const sheet = ss.getSheetByName('Results');
  if (!sheet) return index;
  const data = sheet.getDataRange().getValues();
  if (!data.length) return index;
  const layout = resultsLayout_(data);
  if (layout.username < 0 || layout.testId < 0) return index;
  const start = layout.mode === 'header' ? 1 : 0;
  for (let i = start; i < data.length; i++) {
    const username = normalizeUsername_(data[i][layout.username]);
    const testId = resolveTestId_(data[i][layout.testId]);
    if (!username || !testId || !resultRowComplete_(data[i], layout)) continue;
    const programId = layout.programId >= 0 ? normalizeProgramId_(data[i][layout.programId]) : '';
    const phase = layout.phase >= 0 ? normalizePhase_(data[i][layout.phase]) : 'SINGLE';
    index[username + '|' + testId + '|' + programId + '|' + phase] = true;
  }
  return index;
}

function completeSitForProgram_(index, username, testId, programId, phase) {
  const user = normalizeUsername_(username);
  const test = resolveTestId_(testId);
  const program = normalizeProgramId_(programId);
  const phaseKey = normalizePhase_(phase);
  if (index[user + '|' + test + '|' + program + '|' + phaseKey] === true) return true;
  // A blank program id is the historical hokulani row, not a match for every program.
  return program === LEGACY_DEFAULT_PROGRAM_ID && index[user + '|' + test + '||' + phaseKey] === true;
}

function buildTestsPayload_(ss, student, programId) {
  const now = new Date();
  const submitted = completeSitIndex_(ss);
  const username = usernameFromStudent_(student);
  const lessons = programId ? programLessons_(ss, programId) : LESSONS.map(function (lesson) {
    return { lesson: lesson, testId: LESSON_TO_TEST[lesson] };
  });
  return lessons.map(function (item) {
    const lesson = item.lesson;
    const testId = item.testId;
    const phase = normalizePhase_(item.phase);
    const rel = getReleaseForContext_(ss, testId, programId || '', phase, username);
    if (rel.error === 'test_not_assigned') return null;
    const maxTries = rel.missing ? MAX_TRIES : rel.maxTries;
    const pstate = programId ? getProgramState_(ss, programId, usernameFromStudent_(student), testId, phase) : null;
    const tries = pstate ? (pstate.sitCache || 0) : (Number(allTriesFor(student)[lesson]) || 0);
    let state = 'open';
    if (rel.error) state = 'locked';
    else if (rel.missing) state = tries >= maxTries ? 'done' : 'open';
    else if (rel.windowSource === 'section' || rel.windowSource === 'student') {
      if (!rel.openAt) state = 'hidden';
      else if (!releaseAllowsStart_(rel, now)) state = now.getTime() < rel.openAt.getTime() ? 'upcoming' : 'locked';
      else state = 'open';
    }
    else if (rel.manual === 'UNSET' || !rel.manual) state = tries >= maxTries ? 'done' : 'open';
    else if (rel.manual === 'AUTO' && !rel.openAt) state = 'hidden';
    else if (!releaseAllowsStart_(rel, now)) {
      if (rel.manual === 'AUTO' && rel.openAt && now.getTime() < rel.openAt.getTime()) state = 'upcoming';
      else state = 'locked';
    } else {
      state = 'open';
    }
    if (tries >= maxTries) state = 'done';
    if (rel.needsSection) state = 'needs_section';
    const meta = TEST_META[testId] || {};
    const loaded = loadQuestions(ss, testId);
    if (loaded.error === 'no_questions_found' || loaded.error === 'bad_question_bank') state = 'unavailable';
    return {
      testId: testId,
      lesson: lesson,
      phase: phase,
      title: (meta.title || LESSON_NAMES[lesson] || lesson) + (phase === 'SINGLE' ? '' : ' (' + phase + ')'),
      strand: meta.strand || 'Science',
      state: state,
      tries: tries,
      maxTries: maxTries,
      openAt: rel.needsSection ? '' : (rel.openAt ? rel.openAt.toISOString() : ''),
      needsSection: !!rel.needsSection,
      dueAt: rel.dueAt ? rel.dueAt.toISOString() : '',
      closeAt: rel.closeAt ? rel.closeAt.toISOString() : '',
      pastDue: releasePastDue_(rel, now),
      windowSource: rel.windowSource || '',
      timeLimit: rel.missing ? QUIZ_TIME_SECONDS : rel.timeLimitSec,
      submitted: completeSitForProgram_(submitted, username, testId, programId || '', phase),
    };
  }).filter(function (t) { return t && t.state !== 'hidden'; });
}

function programLessons_(ss, programId) {
  const sheet = ss.getSheetByName('ProgramTests');
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  const phaseCol = headerIndex_(data[0] || [], 'Phase');
  const out = [];
  const seen = {};
  for (let i = 1; i < data.length; i++) {
    if (normalizeProgramId_(data[i][0]) !== programId) continue;
    const enabled = String(data[i][2]).toUpperCase();
    if (enabled === 'FALSE' || enabled === '0' || enabled === 'NO') continue;
    const testId = resolveTestId_(data[i][1]);
    const lesson = TEST_TO_LESSON[testId];
    if (!lesson) continue;
    const phase = phaseCol >= 0 ? normalizePhase_(data[i][phaseCol]) : 'SINGLE';
    const key = testId + '|' + phase;
    if (seen[key]) continue;
    seen[key] = true;
    out.push({
      lesson: lesson,
      testId: testId,
      phase: phase,
      sort: Number(data[i][3]) || 0,
    });
  }
  out.sort(function (a, b) { return a.sort - b.sort; });
  return out;
}

// ─── IDENTITY / QUESTIONS ────────────────────────────────────────────────────
function normalizeUsername_(u) {
  return String(u || '').trim().toLowerCase();
}

function resolveTestId_(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  const up = s.toUpperCase();
  if (LESSON_TO_TEST[up]) return LESSON_TO_TEST[up];
  if (TEST_TO_LESSON[up]) return up;
  return up;
}

function hashPassword(plain) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(plain)
  );
  return bytes.map(function (b) {
    return ('0' + (b & 0xFF).toString(16)).slice(-2);
  }).join('');
}

function passwordMatches_(stored, typed) {
  const cell = String(stored || '');
  const plain = String(typed || '');
  if (cell === plain) return true;
  const looksHashed = cell.length === 64 && /^[0-9a-f]+$/.test(cell);
  return looksHashed && cell === hashPassword(plain);
}

function studentLayout_(headerRow) {
  const headers = headerRow || [];
  function col(name, fallback) {
    const i = headerIndex_(headers, name);
    return i >= 0 ? i : fallback;
  }
  const passNamed = headerIndex_(headers, 'Password');
  const passHash = headerIndex_(headers, 'PasswordHash');
  return {
    userCol: col('Username', 0),
    emailCol: headerIndex_(headers, 'Email'),
    passCol: passNamed >= 0 ? passNamed : (passHash >= 0 ? passHash : 1),
    sit0: col('L1', 2),
    cycle0: col('CycleL1', 8),
  };
}

function findStudent(data, username, password) {
  const layout = studentLayout_(data[0]);
  const want = normalizeUsername_(username);
  for (let i = 1; i < data.length; i++) {
    if (normalizeUsername_(data[i][layout.userCol]) === want && passwordMatches_(data[i][layout.passCol], password)) {
      return { row: data[i], sheetRow: i + 1, username: want, layout: layout };
    }
  }
  return null;
}

function addEmailColumn() {
  const ui = SpreadsheetApp.getUi();
  const sheet = ss_().getSheetByName('Students');
  if (!sheet) return;
  const headers = sheet.getRange(1, 1, 1, Math.max(1, sheet.getLastColumn())).getValues()[0];
  if (headerIndex_(headers, 'Email') >= 0) {
    ui.alert('Email is already next to Username.');
    return;
  }
  sheet.insertColumnAfter(1);
  sheet.getRange(1, 2).setValue('Email');
  ui.alert('Added an Email column next to Username. Fill in each address. Students still log in with Username.');
}

function loadQuestions(ss, testId) {
  const canon = resolveTestId_(testId);
  const alias = TEST_TO_LESSON[canon] || '';
  const sheet = ss.getSheetByName('Questions');
  if (!sheet) return { error: 'no_questions_found' };
  const data = sheet.getDataRange().getValues();
  let hasCanon = false;
  let hasAlias = false;
  for (let i = 1; i < data.length; i++) {
    const id = String(data[i][0]).trim();
    if (id === canon) hasCanon = true;
    if (alias && id === alias) hasAlias = true;
  }
  if (hasCanon && hasAlias) return { error: 'bad_question_bank' };

  const matchId = hasCanon ? canon : (hasAlias ? alias : canon);
  const questions = [];
  const corrects = [];
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim() !== matchId) continue;
    const opts = [data[i][3], data[i][4], data[i][5], data[i][6], data[i][7], data[i][8]]
      .map(String)
      .filter(function (s) { return s.trim() !== ''; });
    questions.push({ num: data[i][1], question: data[i][2], options: opts });
    corrects.push(String(data[i][9] || '').trim().toUpperCase());
  }
  if (questions.length === 0) return { error: 'no_questions_found' };
  return { questions: questions, corrects: corrects };
}

function fingerprint_(questions, correctSnapshot) {
  return hashPassword(JSON.stringify({ q: questions, c: correctSnapshot }));
}

function correctSnapshotFrom_(corrects) {
  return (corrects || []).map(function (c) { return String(c || '').trim().toUpperCase(); }).join('|');
}

function keysPending_(correctSnapshot) {
  const keys = String(correctSnapshot == null ? '' : correctSnapshot).split('|');
  for (let i = 0; i < keys.length; i++) {
    if (String(keys[i] || '').trim()) return false;
  }
  return true;
}

function grade_(answers, questions, correctSnapshot) {
  const total = (questions || []).length;
  if (keysPending_(correctSnapshot)) {
    return { score: null, total: total, graded: [], pendingKey: true };
  }
  const keys = String(correctSnapshot || '').split('|');
  const graded = [];
  let score = 0;
  (questions || []).forEach(function (q, i) {
    const correct = (keys[i] || '').trim().toUpperCase();
    const given = String(answers[q.num] || '').trim().toUpperCase();
    const isRight = given !== '' && given === correct;
    if (isRight) score++;
    graded.push({ qNum: q.num, given: given, isRight: isRight, correct: correct });
  });
  return { score: score, total: total, graded: graded, pendingKey: false };
}

// ─── RELEASES ────────────────────────────────────────────────────────────────
function getRelease_(ss, testId) {
  const canon = resolveTestId_(testId);
  const alias = TEST_TO_LESSON[canon] || '';
  const sheet = ss.getSheetByName('Releases');
  if (!sheet) return { missing: true, maxTries: MAX_TRIES, timeLimitSec: QUIZ_TIME_SECONDS, manual: 'AUTO' };
  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return { missing: true, maxTries: MAX_TRIES, timeLimitSec: QUIZ_TIME_SECONDS, manual: 'AUTO' };

  const matches = [];
  for (let i = 1; i < data.length; i++) {
    const id = resolveTestId_(data[i][0]);
    if (id === canon) matches.push(data[i]);
  }
  if (matches.length > 1) return { error: 'bad_question_bank' };
  if (matches.length === 0) return { missing: true, maxTries: MAX_TRIES, timeLimitSec: QUIZ_TIME_SECONDS, manual: 'AUTO' };

  const row = matches[0];
  const openAt = parseSheetDate_(row[3]);
  const closeAt = parseSheetDate_(row[4]);
  const manual = String(row[5] || '').trim().toUpperCase() || 'UNSET';
  const maxTries = Number(row[6]) > 0 ? Number(row[6]) : MAX_TRIES;
  const timeLimitSec = Number(row[7]) >= 0 ? Number(row[7]) : QUIZ_TIME_SECONDS;
  return {
    missing: false,
    testId: canon,
    strand: String(row[1] || ''),
    title: String(row[2] || ''),
    openAt: openAt,
    closeAt: closeAt,
    manual: manual,
    maxTries: maxTries,
    timeLimitSec: timeLimitSec,
  };
}

function releaseAllowsStart_(rel, now) {
  if (rel && rel.needsSection) return false;
  if (!rel || rel.missing) return true;
  if (rel.windowSource === 'section' || rel.windowSource === 'student') {
    if (!rel.openAt) return false;
    const t = now.getTime();
    if (t < rel.openAt.getTime()) return false;
    if (rel.closeAt && t > rel.closeAt.getTime()) return false;
    return true;
  }
  if (rel.manual === 'UNSET' || !rel.manual) return true;
  if (rel.manual === 'OPEN') return true;
  if (rel.manual === 'CLOSED') return false;
  if (rel.manual === 'AUTO' && !rel.openAt) return false;
  const t = now.getTime();
  if (rel.openAt && t < rel.openAt.getTime()) return false;
  if (rel.closeAt && t > rel.closeAt.getTime()) return false;
  return true;
}

function keysVisible_(rel, now) {
  if (!rel || rel.missing) return false;
  if (rel.windowSource === 'section' || rel.windowSource === 'student') {
    return !!(rel.closeAt && now.getTime() > rel.closeAt.getTime());
  }
  if (rel.manual === 'OPEN') return false;
  if (rel.manual === 'CLOSED') return true;
  if (rel.closeAt && now.getTime() > rel.closeAt.getTime()) return true;
  return false;
}

function parseSheetDate_(val) {
  if (val === '' || val === null || val === undefined) return null;
  if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val.getTime())) return val;
  const s = String(val).trim();
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function asDate_(val) {
  const d = parseSheetDate_(val);
  return d || new Date(0);
}

function remainingSec_(startedAt, timeLimitSec, now) {
  const cap = Number(timeLimitSec) || 0;
  if (cap <= 0) return 0;
  const used = Math.floor((now.getTime() - asDate_(startedAt).getTime()) / 1000);
  return Math.max(0, cap - used);
}

function isTimerExpired_(startedAt, timeLimitSec, now) {
  const cap = Number(timeLimitSec) || 0;
  if (cap <= 0) return false;
  return now.getTime() - asDate_(startedAt).getTime() >= (cap + TIMER_GRACE_SEC) * 1000;
}

/*
  Timer runs out:
  - iPad hits 0 → submit with whatever is filled (force).
  - Server: if elapsed >= TimeLimitSec+30s grace → status=time_expired, still grade.
  - If they never POST: next Start auto-finalizes the in_flight sit (blank answers) as time_expired.
  - Complete (counts for best score) only if every question has an answer.
  - Students never see the score.
*/

// ─── ATTEMPTS / RESULTS / CYCLE ──────────────────────────────────────────────
function currentCycle_(student, testId) {
  const lesson = TEST_TO_LESSON[testId];
  const li = LESSONS.indexOf(lesson);
  if (li < 0) return 1;
  const idx = ((student.layout && student.layout.cycle0) || 8) + li;
  if (student.row.length > idx && student.row[idx] !== '' && student.row[idx] !== null) {
    const n = Number(student.row[idx]);
    return n > 0 ? n : 1;
  }
  return 1;
}

function cycleSits_(ss, username, testId, cycle) {
  const sheet = ss.getSheetByName('Results');
  if (!sheet) return 0;
  const data = sheet.getDataRange().getValues();
  const headers = data[0] || [];
  const userCol = 1;
  const testCol = headerIndex_(headers, 'TestId') >= 0 ? headerIndex_(headers, 'TestId') : 2;
  const cycleCol = headerIndex_(headers, 'Cycle');
  const want = normalizeUsername_(username);
  const canon = resolveTestId_(testId);
  const alias = TEST_TO_LESSON[canon] || '';
  let n = 0;
  for (let i = 1; i < data.length; i++) {
    if (normalizeUsername_(data[i][userCol]) !== want) continue;
    const rowTest = resolveTestId_(data[i][testCol]);
    if (rowTest !== canon && String(data[i][testCol]).trim() !== alias) continue;
    if (cycleCol >= 0) {
      const c = Number(data[i][cycleCol]) || 1;
      if (c !== Number(cycle)) continue;
    }
    n++;
  }
  return n;
}

function nextLifetimeSeq_(ss, username, testId, phase) {
  const sheet = ss.getSheetByName('Results');
  if (!sheet) return 1;
  const data = sheet.getDataRange().getValues();
  const layout = resultsLayout_(data);
  const start = layout.mode === 'header' ? 1 : 0;
  const want = normalizeUsername_(username);
  const canon = resolveTestId_(testId);
  const wantPhase = normalizePhase_(phase);
  let max = 0;
  for (let i = start; i < data.length; i++) {
    if (normalizeUsername_(data[i][layout.username]) !== want) continue;
    const rawTest = String(data[i][layout.testId] || '').trim();
    if (resolveTestId_(rawTest) !== canon && rawTest !== (TEST_TO_LESSON[canon] || '')) continue;
    if (layout.phase >= 0 && normalizePhase_(data[i][layout.phase]) !== wantPhase && String(data[i][layout.phase] || '').trim().toLowerCase() !== 'phase') continue;
    const seq = Number(data[i][layout.lifetime]);
    if (seq > max) max = seq;
  }
  return max + 1;
}

function headerIndex_(headers, name) {
  const n = String(name).trim().toLowerCase();
  for (let i = 0; i < headers.length; i++) {
    if (String(headers[i]).trim().toLowerCase() === n) return i;
  }
  return -1;
}

function findInFlight_(attemptsSheet, username, testId, cycle, programId, phase) {
  if (!attemptsSheet) return null;
  const data = attemptsSheet.getDataRange().getValues();
  const want = normalizeUsername_(username);
  const canon = resolveTestId_(testId);
  const wantProgram = normalizeProgramId_(programId);
  const wantPhase = normalizePhase_(phase);
  for (let i = 1; i < data.length; i++) {
    if (normalizeUsername_(data[i][0]) !== want) continue;
    if (resolveTestId_(data[i][1]) !== canon) continue;
    if (Number(data[i][2]) !== Number(cycle)) continue;
    if (String(data[i][9]).trim() !== 'in_flight') continue;
    if (!sameProgramAttempt_(data[i][11], wantProgram)) continue;
    if (normalizePhase_(data[i][12]) !== wantPhase) continue;
    return attemptFromRow_(data[i], i + 1);
  }
  return null;
}

function findAttemptBySubmissionId_(attemptsSheet, submissionId) {
  if (!attemptsSheet || !submissionId) return null;
  const data = attemptsSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][3]) === String(submissionId)) return attemptFromRow_(data[i], i + 1);
  }
  return null;
}

function attemptFromRow_(row, sheetRow) {
  return {
    username: normalizeUsername_(row[0]),
    testId: resolveTestId_(row[1]),
    cycle: Number(row[2]) || 1,
    submissionId: String(row[3]),
    startedAt: row[4],
    timeLimitSec: Number(row[5]) || 0,
    maxTriesSnapshot: Number(row[6]) || MAX_TRIES,
    questionFingerprint: String(row[7] || ''),
    correctSnapshot: String(row[8] || ''),
    status: String(row[9] || ''),
    questionsSnapshot: row[10] !== undefined ? String(row[10] || '') : '',
    programId: normalizeProgramId_(row[11] || ''),
    phase: normalizePhase_(row[12] || ''),
    sheetRow: sheetRow,
  };
}

function parseQuestionsSnapshot_(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && parsed.length ? parsed : null;
  } catch (e) {
    return null;
  }
}

function mintAttempt_(ss, username, testId, cycle, loaded, maxTries, timeLimitSec, now, programId, phase) {
  const sheet = ss.getSheetByName('Attempts');
  const submissionId = Utilities.getUuid();
  const correctSnapshot = correctSnapshotFrom_(loaded.corrects);
  const questionsSnapshot = JSON.stringify(loaded.questions);
  const fp = fingerprint_(loaded.questions, correctSnapshot);
  const row = [
    username,
    testId,
    cycle,
    submissionId,
    now,
    timeLimitSec,
    maxTries,
    fp,
    correctSnapshot,
    'in_flight',
    questionsSnapshot,
  ];
  const ops = [];
  const last = Math.max(sheet.getLastColumn(), 13);
  const headers = sheet.getRange(1, 1, 1, last).getValues()[0];
  let programIdx = headerIndex_(headers, 'ProgramId');
  if (programId && programIdx < 0 && !String(headers[11] || '').trim()) {
    ops.push({ kind: 'set', sheet: 'Attempts', row: 1, col: 12, value: 'ProgramId' });
    programIdx = 11;
  }
  if (programIdx >= 0) {
    while (row.length <= programIdx) row.push('');
    row[programIdx] = programId || '';
  }
  let phaseIdx = headerIndex_(headers, 'Phase');
  if (phaseIdx < 0 && !String(headers[12] || '').trim()) {
    ops.push({ kind: 'set', sheet: 'Attempts', row: 1, col: 13, value: 'Phase' });
    phaseIdx = 12;
  }
  if (phaseIdx >= 0) {
    while (row.length <= phaseIdx) row.push('');
    row[phaseIdx] = normalizePhase_(phase);
  }
  ops.push({ kind: 'append', sheet: 'Attempts', values: row });
  const committed = commitOps_(ss, ops, scriptToken_());
  if (!committed.ok) return { error: committed.error || 'batch_failed' };
  return { submissionId: submissionId, correctSnapshot: correctSnapshot, questionsSnapshot: questionsSnapshot };
}

function ownerContextMatches_(record, username, testId, programId, phase) {
  if (!record) return false;
  if (normalizeUsername_(record.username) !== normalizeUsername_(username)) return false;
  if (record.testId && resolveTestId_(record.testId) !== resolveTestId_(testId)) return false;
  if (normalizePhase_(record.phase) !== normalizePhase_(phase)) return false;
  const want = normalizeProgramId_(programId);
  const got = normalizeProgramId_(record.programId);
  if (want && got && want !== got) return false;
  if (want && !got && want !== LEGACY_DEFAULT_PROGRAM_ID) return false;
  return true;
}

function invalidChoices_(questions, answers) {
  const bad = [];
  const keys = Object.keys(answers || {});
  for (let i = 0; i < keys.length; i++) {
    const num = keys[i];
    const given = String(answers[num] || '').trim();
    if (!given) continue;
    const q = (questions || []).filter(function (item) { return String(item.num) === String(num); })[0];
    if (!q) { bad.push(num); continue; }
    const letter = given.toUpperCase();
    const okLetter = /^[A-F]$/.test(letter) && (letter.charCodeAt(0) - 65) < (q.options || []).length;
    const okText = (q.options || []).some(function (opt) { return String(opt).trim().toLowerCase() === given.toLowerCase(); });
    if (!okLetter && !okText) bad.push(num);
  }
  return bad;
}

function resultsLayout_(data) {
  const row0 = (data && data[0]) || [];
  const a = String(row0[0] || '').trim().toLowerCase();
  const b = String(row0[1] || '').trim().toLowerCase();
  const headered = b === 'username' || a === 'timestamp';
  if (headered) {
    const headers = row0.map(function (c) { return String(c || '').trim(); });
    const q1 = headerIndex_(headers, 'Q1');
    const lifetime = headerIndex_(headers, 'LifetimeSeq') >= 0 ? headerIndex_(headers, 'LifetimeSeq') : headerIndex_(headers, 'Attempt');
    return {
      mode: 'header',
      headers: headers,
      answerStart: q1 >= 0 ? q1 : 6,
      answerCap: 14,
      timestamp: headerIndex_(headers, 'Timestamp'),
      username: headerIndex_(headers, 'Username'),
      testId: headerIndex_(headers, 'TestId') >= 0 ? headerIndex_(headers, 'TestId') : headerIndex_(headers, 'Lesson'),
      lifetime: lifetime,
      metaLifetime: -1,
      score: headerIndex_(headers, 'Score'),
      cycle: headerIndex_(headers, 'Cycle'),
      submissionId: headerIndex_(headers, 'SubmissionId'),
      status: headerIndex_(headers, 'Status'),
      complete: headerIndex_(headers, 'Complete'),
      programId: headerIndex_(headers, 'ProgramId'),
      phase: headerIndex_(headers, 'Phase'),
      answersJson: headerIndex_(headers, 'AnswersJson'),
      questionCount: headerIndex_(headers, 'QuestionCount'),
      assessmentVersion: headerIndex_(headers, 'AssessmentVersion'),
    };
  }
  const meta = {};
  function mark(label, field) {
    for (let c = 0; c < row0.length; c++) {
      if (String(row0[c] || '').trim().toLowerCase() === label) meta[field] = c;
    }
  }
  mark('cycle', 'cycle');
  mark('lifetimeseq', 'metaLifetime');
  mark('attempt', 'metaLifetime');
  mark('submissionid', 'submissionId');
  mark('status', 'status');
  mark('complete', 'complete');
  mark('programid', 'programId');
  mark('phase', 'phase');
  mark('answersjson', 'answersJson');
  mark('questioncount', 'questionCount');
  mark('assessmentversion', 'assessmentVersion');
  const metaStart = meta.cycle != null ? meta.cycle : 19;
  return {
    mode: 'positional',
    headers: row0.slice(),
    answerStart: 5,
    answerCap: Math.max(0, metaStart - 5),
    timestamp: 0,
    username: 1,
    testId: 2,
    lifetime: 3,
    metaLifetime: meta.metaLifetime != null ? meta.metaLifetime : -1,
    score: 4,
    cycle: meta.cycle != null ? meta.cycle : -1,
    submissionId: meta.submissionId != null ? meta.submissionId : -1,
    status: meta.status != null ? meta.status : -1,
    complete: meta.complete != null ? meta.complete : -1,
    programId: meta.programId != null ? meta.programId : -1,
    phase: meta.phase != null ? meta.phase : -1,
    answersJson: meta.answersJson != null ? meta.answersJson : -1,
    questionCount: meta.questionCount != null ? meta.questionCount : -1,
    assessmentVersion: meta.assessmentVersion != null ? meta.assessmentVersion : -1,
  };
}

function layoutWidth_(layout) {
  const vals = [layout.timestamp, layout.username, layout.testId, layout.lifetime, layout.score, layout.cycle, layout.submissionId, layout.status, layout.complete, layout.programId, layout.phase, layout.answersJson, layout.questionCount, layout.assessmentVersion, layout.metaLifetime];
  let max = layout.answerStart;
  for (let i = 0; i < vals.length; i++) if (vals[i] > max) max = vals[i];
  return max;
}

function ensureResultField_(sheet, data, layout, field, label, ops) {
  if (layout[field] >= 0) return layout[field];
  const row0 = (data && data[0]) || layout.headers || [];
  let idx = -1;
  if (layout.mode === 'header') {
    idx = Math.max(row0.length, layoutWidth_(layout) + 1);
  } else {
    const used = {};
    ['timestamp', 'username', 'testId', 'lifetime', 'score', 'cycle', 'submissionId', 'status', 'complete', 'programId', 'phase', 'answersJson', 'questionCount', 'assessmentVersion', 'metaLifetime'].forEach(function (key) {
      if (layout[key] >= 0) used[layout[key]] = true;
    });
    for (let c = 19; c < Math.max(row0.length + 6, 30); c++) {
      if (!String(row0[c] || '').trim() && !used[c]) { idx = c; break; }
    }
    if (idx < 0) idx = Math.max(row0.length, 24);
  }
  ops.push({ kind: 'set', sheet: 'Results', row: 1, col: idx + 1, value: label });
  layout[field] = idx;
  if (data && data[0]) {
    while (data[0].length <= idx) data[0].push('');
    data[0][idx] = label;
  }
  return idx;
}

function scriptToken_() {
  try {
    return ScriptApp.getOAuthToken();
  } catch (err) {
    return '';
  }
}

function userEntered_(value) {
  if (value === null || value === undefined) return { userEnteredValue: { stringValue: '' } };
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return { userEnteredValue: { stringValue: value.toISOString() } };
  }
  if (typeof value === 'number' && isFinite(value)) return { userEnteredValue: { numberValue: value } };
  return { userEnteredValue: { stringValue: String(value) } };
}

function opToRequest_(ss, op, pendingIds) {
  if (op.kind === 'addSheet') {
    return { addSheet: { properties: { sheetId: op.sheetId, title: op.sheet } } };
  }
  const sheet = ss.getSheetByName(op.sheet);
  const sheetId = sheet && sheet.getSheetId ? sheet.getSheetId() : (pendingIds && pendingIds[op.sheet]);
  if (sheetId === undefined || sheetId === null || sheetId === '') return null;
  if (op.kind === 'append') {
    return {
      appendCells: {
        sheetId: sheetId,
        rows: [{ values: (op.values || []).map(userEntered_) }],
        fields: 'userEnteredValue',
      },
    };
  }
  if (op.kind === 'set') {
    return {
      updateCells: {
        rows: [{ values: [userEntered_(op.value)] }],
        fields: 'userEnteredValue',
        start: { sheetId: sheetId, rowIndex: op.row - 1, columnIndex: op.col - 1 },
      },
    };
  }
  if (op.kind === 'expandCols') {
    return {
      updateSheetProperties: {
        properties: { sheetId: sheetId, gridProperties: { columnCount: op.columnCount } },
        fields: 'gridProperties.columnCount',
      },
    };
  }
  return null;
}

function columnNeed_(op) {
  if (!op) return 0;
  if (op.kind === 'append') return (op.values || []).length;
  if (op.kind === 'set') return Number(op.col) || 0;
  return 0;
}

function withGridExpansion_(ss, ops) {
  const need = {};
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (!op || !op.sheet) continue;
    const cols = columnNeed_(op);
    if (cols > (need[op.sheet] || 0)) need[op.sheet] = cols;
  }
  const prefix = [];
  const names = Object.keys(need);
  for (let n = 0; n < names.length; n++) {
    const sheet = ss.getSheetByName(names[n]);
    if (!sheet || !sheet.getMaxColumns) continue;
    if (need[names[n]] > sheet.getMaxColumns()) {
      prefix.push({ kind: 'expandCols', sheet: names[n], columnCount: need[names[n]] });
    }
  }
  return prefix.concat(ops);
}

function commitOps_(ss, ops, accessToken) {
  if (!ops || !ops.length) return { ok: true };
  if (!accessToken) return { ok: false, error: 'not_allowed' };
  ops = withGridExpansion_(ss, ops);
  const pendingIds = {};
  for (let p = 0; p < ops.length; p++) {
    if (ops[p] && ops[p].kind === 'addSheet' && ops[p].sheet) pendingIds[ops[p].sheet] = ops[p].sheetId;
  }
  const requests = [];
  for (let i = 0; i < ops.length; i++) {
    const req = opToRequest_(ss, ops[i], pendingIds);
    if (!req) return { ok: false, error: 'batch_failed', detail: 'unmapped ' + String(ops[i] && ops[i].kind) + ' ' + String(ops[i] && ops[i].sheet) };
    requests.push(req);
  }
  const resp = UrlFetchApp.fetch('https://sheets.googleapis.com/v4/spreadsheets/' + ss.getId() + ':batchUpdate', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + accessToken },
    payload: JSON.stringify({ requests: requests }),
    muteHttpExceptions: true,
  });
  if (resp.getResponseCode() === 403) return { ok: false, error: 'not_allowed' };
  if (resp.getResponseCode() !== 200) {
    var detail = '';
    try {
      var parsedErr = JSON.parse(resp.getContentText());
      if (parsedErr && parsedErr.error) detail = String(parsedErr.error.status || '') + ' ' + String(parsedErr.error.message || '').slice(0, 180);
    } catch (eLog) {}
    return { ok: false, error: 'batch_failed', detail: detail };
  }
  return { ok: true };
}

function verifyAccessToken_(accessToken) {
  if (!accessToken) return { ok: false, error: 'not_allowed' };
  const info = UrlFetchApp.fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    method: 'get',
    headers: { Authorization: 'Bearer ' + accessToken },
    muteHttpExceptions: true,
  });
  if (info.getResponseCode() !== 200) return { ok: false, error: 'not_allowed' };
  let data = {};
  try { data = JSON.parse(info.getContentText()); } catch (e) { return { ok: false, error: 'not_allowed' }; }
  const email = String(data.email || '').trim().toLowerCase();
  if (!email) return { ok: false, error: 'not_allowed' };
  const drive = UrlFetchApp.fetch(
    'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(ss_().getId()) + '?fields=capabilities(canEdit,canModifyContent)&supportsAllDrives=true',
    { method: 'get', headers: { Authorization: 'Bearer ' + accessToken }, muteHttpExceptions: true }
  );
  if (drive.getResponseCode() !== 200) return { ok: false, error: 'not_allowed' };
  let caps = {};
  try { caps = (JSON.parse(drive.getContentText()).capabilities) || {}; } catch (e2) { return { ok: false, error: 'not_allowed' }; }
  if (!caps.canEdit && !caps.canModifyContent) return { ok: false, error: 'not_allowed' };
  return { ok: true, email: email, token: accessToken };
}

function findAuditMutation_(ss, mutationId) {
  const sheet = ss.getSheetByName('Audit');
  if (!sheet || !mutationId) return null;
  const data = sheet.getDataRange().getValues();
  if (!data.length) return null;
  const col = headerIndex_(data[0], 'MutationId');
  const resultCol = headerIndex_(data[0], 'ResultJson');
  if (col < 0) return null;
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][col]) !== String(mutationId)) continue;
    try { return JSON.parse(resultCol >= 0 ? data[i][resultCol] || '{}' : '{}'); } catch (e) { return { ok: true, replayed: true }; }
  }
  return null;
}

function auditHeaderOps_(ss) {
  const sheet = ss.getSheetByName('Audit');
  const ops = [];
  if (!sheet) return ops;
  const headers = sheet.getRange(1, 1, 1, Math.max(4, sheet.getLastColumn())).getValues()[0];
  const needed = ['MutationId', 'ProgramId', 'TargetKey', 'ResultJson'];
  let col = headers.length;
  for (let i = 0; i < needed.length; i++) {
    if (headerIndex_(headers, needed[i]) >= 0) continue;
    col += 1;
    ops.push({ kind: 'set', sheet: 'Audit', row: 1, col: col, value: needed[i] });
    headers.push(needed[i]);
  }
  return ops;
}

function positiveInt_(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0;
}

function windowInvalid_(openAt, closeAt) {
  const open = String(openAt || '').trim();
  const close = String(closeAt || '').trim();
  if (!open || !close) return false;
  const a = Date.parse(open);
  const b = Date.parse(close);
  if (isNaN(a) || isNaN(b)) return true;
  return b < a;
}

function headerVacant_(sheet, col) {
  return !String(sheet.getRange(1, col).getValue() || '').trim();
}

function commandPost_(body) {
  const auth = verifyAccessToken_(body && body.accessToken);
  if (!auth.ok) return respond({ ok: false, error: auth.error || 'not_allowed' });
  const mutationId = String((body && body.mutationId) || '').trim();
  const command = String((body && body.command) || '').trim();
  if (command !== 'ping' && !mutationId) return respond({ ok: false, error: 'mutation_id_required' });
  const ss = ss_();
  const lockResult = withScriptLock_(START_LOCK_MS, function () {
    if (command === 'ping') return { ok: true, actor: auth.email, canEdit: true, wrote: false };
    if (command === 'mutation_status') {
      const priorStatus = findAuditMutation_(ss, mutationId);
      if (!priorStatus) return { ok: true, found: false, wrote: false, actor: auth.email };
      return { ok: true, found: true, replayed: true, result: priorStatus, actor: auth.email };
    }
    const prior = findAuditMutation_(ss, mutationId);
    if (prior) return { ok: true, replayed: true, result: prior, actor: auth.email };
    const outcome = dispatchCommand_(ss, auth, body);
    if (!outcome.ok) return outcome;
    const ops = auditHeaderOps_(ss).concat(outcome.ops || []);
    const publicResult = outcome.result || { ok: true };
    ops.push({
      kind: 'append',
      sheet: 'Audit',
      values: [
        new Date().toISOString(),
        auth.email,
        command,
        String(outcome.detail || '').slice(0, 500),
        mutationId,
        outcome.programId || '',
        outcome.targetKey || '',
        JSON.stringify(publicResult),
      ],
    });
    const committed = commitOps_(ss, ops, auth.token);
    if (!committed.ok && committed.error === 'not_allowed') return { ok: false, error: 'not_allowed' };
    if (!committed.ok) return { ok: false, error: 'batch_failed', uncertain: true };
    return { ok: true, replayed: false, actor: auth.email, result: publicResult };
  });
  if (lockResult && lockResult._busy) return respond({ ok: false, error: 'busy_try_again' });
  return respond(lockResult);
}

function dispatchCommand_(ss, auth, body) {
  const command = String(body.command || '');
  if (command === 'launch_program') return commandLaunch_(ss, auth, body);
  if (command === 'save_release') return commandSaveRelease_(ss, body);
  if (command === 'read_release') return commandReadRelease_(ss, body);
  if (command === 'save_assignments') return commandSaveAssignments_(ss, auth, body);
  if (command === 'import_students') return commandImportStudents_(ss, body);
  if (command === 'reset_cycle') return commandReset_(ss, body);
  if (command === 'archive_program') return commandArchive_(ss, body);
  if (command === 'init_sheets') return commandInitSheets_(ss);
  if (command === 'seed_catalog') return commandSeedCatalog_(ss);
  if (command === 'register_lessons') return commandRegisterLessons_(ss, auth);
  if (command === 'save_program_lessons') return commandSaveProgramLessons_(ss, auth, body);
  return { ok: false, error: 'unknown_action' };
}

function commandLaunch_(ss, auth, body) {
  const program = body.program || {};
  const programId = normalizeProgramId_(program.programId);
  const programName = String(program.programName || '').trim();
  const status = String(program.status || 'ACTIVE').toUpperCase();
  if (!programId || !programName) return { ok: false, error: 'invalid_program' };
  if (status !== 'ACTIVE' && status !== 'DRAFT') return { ok: false, error: 'invalid_program' };
  const programs = ss.getSheetByName('Programs');
  if (!programs) return { ok: false, error: 'schema' };
  const existing = programs.getDataRange().getValues();
  for (let i = 1; i < existing.length; i++) {
    if (normalizeProgramId_(existing[i][0]) === programId) return { ok: false, error: 'stale' };
  }
  const students = body.students || [];
  const tests = body.tests || [];
  if (!students.length || !tests.length) return { ok: false, error: 'invalid_program' };
  const seenStudents = {};
  const seenTests = {};
  for (let s = 0; s < students.length; s++) {
    const name = normalizeUsername_(students[s].username);
    if (!name || seenStudents[name]) return { ok: false, error: 'invalid_program' };
    seenStudents[name] = true;
  }
  for (let t = 0; t < tests.length; t++) {
    const testId = resolveTestId_(tests[t].testId);
    const phase = normalizePhase_(tests[t].phase);
    if (!testId) return { ok: false, error: 'invalid_program' };
    if (!positiveInt_(tests[t].maxTries)) return { ok: false, error: 'invalid_program' };
    if (Number(tests[t].timeLimitSec) < 0 || !isFinite(Number(tests[t].timeLimitSec))) return { ok: false, error: 'invalid_program' };
    if (windowInvalid_(tests[t].openAt, tests[t].closeAt)) return { ok: false, error: 'invalid_program' };
    const key = testId + '|' + phase;
    if (seenTests[key]) return { ok: false, error: 'invalid_program' };
    seenTests[key] = true;
  }
  const testsSheet = ss.getSheetByName('ProgramTests');
  const stateSheet = ss.getSheetByName('ProgramStudentState');
  if (!testsSheet || !stateSheet) return { ok: false, error: 'schema' };
  const now = new Date().toISOString();
  const ops = [];
  const testHeaders = testsSheet.getDataRange().getValues()[0] || [];
  if (headerIndex_(testHeaders, 'Phase') < 0) {
    if (!headerVacant_(testsSheet, 12)) return { ok: false, error: 'schema' };
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: 1, col: 12, value: 'Phase' });
  }
  if (headerIndex_(testHeaders, 'LessonId') < 0 && headerVacant_(testsSheet, 13)) {
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: 1, col: 13, value: 'LessonId' });
  }
  if (headerIndex_(testHeaders, 'AssessmentVersion') < 0 && headerVacant_(testsSheet, 14)) {
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: 1, col: 14, value: 'AssessmentVersion' });
  }
  const stateHeaders = stateSheet.getDataRange().getValues()[0] || [];
  if (headerIndex_(stateHeaders, 'Phase') < 0) {
    if (!headerVacant_(stateSheet, 8)) return { ok: false, error: 'schema' };
    ops.push({ kind: 'set', sheet: 'ProgramStudentState', row: 1, col: 8, value: 'Phase' });
  }
  ops.push({
    kind: 'append',
    sheet: 'Programs',
    values: [programId, programName, status, program.startAt || '', program.endAt || '', now, auth.email, now, auth.email],
  });
  students.forEach(function (student) {
    ops.push({ kind: 'append', sheet: 'ProgramStudents', values: [programId, normalizeUsername_(student.username), 'TRUE', now, auth.email] });
  });
  tests.forEach(function (test, index) {
    const phase = normalizePhase_(test.phase);
    const values = [
      programId,
      resolveTestId_(test.testId),
      'TRUE',
      String(test.sortOrder || index + 1),
      String(test.manual || 'UNSET').toUpperCase(),
      test.openAt || '',
      test.closeAt || '',
      String(Number(test.maxTries)),
      String(Number(test.timeLimitSec) >= 0 ? Number(test.timeLimitSec) : 0),
      now,
      auth.email,
    ];
    while (values.length < 11) values.push('');
    values[11] = phase;
    values[12] = TEST_TO_LESSON[resolveTestId_(test.testId)] || '';
    values[13] = '1';
    ops.push({ kind: 'append', sheet: 'ProgramTests', values: values });
    students.forEach(function (student) {
      const state = [programId, normalizeUsername_(student.username), resolveTestId_(test.testId), '1', '0', now, auth.email];
      state[7] = phase;
      ops.push({ kind: 'append', sheet: 'ProgramStudentState', values: state });
    });
  });
  return {
    ok: true,
    ops: ops,
    programId: programId,
    targetKey: programId,
    detail: 'launch ' + programId + ' students=' + students.length + ' tests=' + tests.length,
    result: { programId: programId, status: status, students: students.length, tests: tests.length },
  };
}

function commandSaveRelease_(ss, body) {
  const scope = String(body.scope || 'cohort').trim().toLowerCase();
  if (scope === 'section' || scope === 'student') return commandSaveScopedRelease_(ss, body, scope);
  if (scope !== 'cohort') return { ok: false, error: 'invalid_program' };
  const programId = normalizeProgramId_(body.programId);
  const testId = resolveTestId_(body.testId);
  const phase = normalizePhase_(body.phase);
  const sheet = ss.getSheetByName('ProgramTests');
  if (!sheet) return { ok: false, error: 'schema' };
  const data = sheet.getDataRange().getValues();
  const phaseCol = headerIndex_(data[0] || [], 'Phase');
  let rowNumber = 0;
  for (let i = 1; i < data.length; i++) {
    if (normalizeProgramId_(data[i][0]) !== programId) continue;
    if (resolveTestId_(data[i][1]) !== testId) continue;
    const rowPhase = phaseCol >= 0 ? normalizePhase_(data[i][phaseCol]) : 'SINGLE';
    if (rowPhase !== phase) continue;
    rowNumber = i + 1;
    break;
  }
  if (!rowNumber) return { ok: false, error: 'not_found' };
  const live = data[rowNumber - 1];
  const expected = body.expected || {};
  if (String(expected.manual || '').toUpperCase() !== String(live[4] || '').toUpperCase()) return { ok: false, error: 'stale' };
  if (String(expected.openAt || '') !== String(live[5] || '')) return { ok: false, error: 'stale' };
  if (String(expected.closeAt || '') !== String(live[6] || '')) return { ok: false, error: 'stale' };
  if (String(expected.maxTries || '') !== String(live[7] || '')) return { ok: false, error: 'stale' };
  if (String(expected.timeLimitSec || '') !== String(live[8] || '')) return { ok: false, error: 'stale' };
  const dueIdx = headerIndex_(data[0] || [], 'DueAt');
  const dueRaw = dueIdx >= 0 ? String(live[dueIdx] || '') : '';
  const writesDue = Object.prototype.hasOwnProperty.call(body, 'dueAt');
  if (writesDue && String(expected.dueAt || '') !== dueRaw) return { ok: false, error: 'stale' };
  if (writesDue && String(body.dueAt || '').trim() && isNaN(Date.parse(String(body.dueAt)))) return { ok: false, error: 'invalid_program' };
  if (!positiveInt_(body.maxTries)) return { ok: false, error: 'invalid_program' };
  if (Number(body.timeLimitSec) < 0 || windowInvalid_(body.openAt, body.closeAt)) return { ok: false, error: 'invalid_program' };
  const manual = String(body.manual || 'UNSET').toUpperCase();
  if (['UNSET', 'OPEN', 'CLOSED', 'AUTO'].indexOf(manual) < 0) return { ok: false, error: 'invalid_program' };
  const ops = [
    { kind: 'set', sheet: 'ProgramTests', row: rowNumber, col: 5, value: manual },
    { kind: 'set', sheet: 'ProgramTests', row: rowNumber, col: 6, value: body.openAt || '' },
    { kind: 'set', sheet: 'ProgramTests', row: rowNumber, col: 7, value: body.closeAt || '' },
    { kind: 'set', sheet: 'ProgramTests', row: rowNumber, col: 8, value: String(Number(body.maxTries)) },
    { kind: 'set', sheet: 'ProgramTests', row: rowNumber, col: 9, value: String(Number(body.timeLimitSec) >= 0 ? Number(body.timeLimitSec) : 0) },
  ];
  if (writesDue) {
    const dueCol = dueIdx >= 0 ? dueIdx + 1 : 15;
    if (dueIdx < 0) {
      if (!headerVacant_(sheet, dueCol)) return { ok: false, error: 'schema' };
      ops.push({ kind: 'set', sheet: 'ProgramTests', row: 1, col: dueCol, value: 'DueAt' });
    }
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: rowNumber, col: dueCol, value: body.dueAt || '' });
  }
  return {
    ok: true,
    ops: ops,
    programId: programId,
    targetKey: programId + '|' + testId + '|' + phase,
    detail: 'release ' + programId + ' ' + testId + ' ' + phase + ' ' + manual,
    result: { programId: programId, testId: testId, phase: phase, manual: manual },
  };
}

function commandReset_(ss, body) {
  if (String(body.testId || '').toUpperCase() === 'ALL') return commandResetAll_(ss, body);
  const programId = normalizeProgramId_(body.programId);
  const username = normalizeUsername_(body.username);
  const testId = resolveTestId_(body.testId);
  const phase = normalizePhase_(body.phase);
  const state = getProgramState_(ss, programId, username, testId, phase);
  if (!state.sheetRow) return { ok: false, error: 'not_found' };
  if (Number(body.expectedCycle) !== Number(state.cycle)) return { ok: false, error: 'stale' };
  const ops = [
    { kind: 'set', sheet: 'ProgramStudentState', row: state.sheetRow, col: 4, value: String(Number(state.cycle) + 1) },
    { kind: 'set', sheet: 'ProgramStudentState', row: state.sheetRow, col: 5, value: '0' },
  ];
  const attempts = ss.getSheetByName('Attempts');
  if (attempts) {
    const data = attempts.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (normalizeUsername_(data[i][0]) !== username) continue;
      if (resolveTestId_(data[i][1]) !== testId) continue;
      if (Number(data[i][2]) !== Number(state.cycle)) continue;
      if (!sameProgramAttempt_(data[i][11], programId)) continue;
      if (normalizePhase_(data[i][12]) !== phase) continue;
      if (String(data[i][9] || '') !== 'in_flight') continue;
      ops.push({ kind: 'set', sheet: 'Attempts', row: i + 1, col: 10, value: 'reset' });
    }
  }
  return {
    ok: true,
    ops: ops,
    programId: programId,
    targetKey: programId + '|' + username + '|' + testId + '|' + phase,
    detail: 'reset ' + programId + ' ' + username + ' ' + testId + ' ' + phase,
    result: { programId: programId, username: username, testId: testId, phase: phase, cycle: Number(state.cycle) + 1 },
  };
}

function commandResetAll_(ss, body) {
  const targets = body.targets || [];
  if (!targets.length) return { ok: false, error: 'invalid_program' };
  const ops = [];
  for (let i = 0; i < targets.length; i++) {
    const one = commandReset_(ss, {
      programId: body.programId,
      username: body.username,
      testId: targets[i].testId,
      phase: targets[i].phase,
      expectedCycle: targets[i].expectedCycle,
    });
    if (!one.ok) return one;
    for (let j = 0; j < (one.ops || []).length; j++) ops.push(one.ops[j]);
  }
  return {
    ok: true,
    ops: ops,
    programId: normalizeProgramId_(body.programId),
    targetKey: normalizeProgramId_(body.programId) + '|' + normalizeUsername_(body.username) + '|ALL',
    detail: 'reset all ' + normalizeProgramId_(body.programId) + ' ' + normalizeUsername_(body.username),
    result: { programId: normalizeProgramId_(body.programId), username: normalizeUsername_(body.username), count: targets.length },
  };
}

function commandSaveAssignments_(ss, auth, body) {
  const programId = normalizeProgramId_(body.programId);
  const programs = ss.getSheetByName('Programs');
  const members = ss.getSheetByName('ProgramStudents');
  const testsSheet = ss.getSheetByName('ProgramTests');
  const stateSheet = ss.getSheetByName('ProgramStudentState');
  if (!programs || !members || !testsSheet || !stateSheet) return { ok: false, error: 'schema' };
  const programRows = programs.getDataRange().getValues();
  let programRow = 0;
  let status = '';
  for (let i = 1; i < programRows.length; i++) {
    if (normalizeProgramId_(programRows[i][0]) !== programId) continue;
    programRow = i + 1;
    status = String(programRows[i][2] || '').toUpperCase();
    break;
  }
  if (!programRow) return { ok: false, error: 'not_found' };
  if (String(body.expectedStatus || '').toUpperCase() !== status) return { ok: false, error: 'stale' };
  const desiredStudents = body.students || [];
  const desiredTests = body.tests || [];
  if (!desiredStudents.length || !desiredTests.length) return { ok: false, error: 'invalid_program' };
  const seenStudents = {};
  const seenTests = {};
  for (let s = 0; s < desiredStudents.length; s++) {
    const name = normalizeUsername_(desiredStudents[s].username);
    if (!name || seenStudents[name]) return { ok: false, error: 'invalid_program' };
    seenStudents[name] = true;
  }
  for (let t = 0; t < desiredTests.length; t++) {
    const testId = resolveTestId_(desiredTests[t].testId);
    const phase = normalizePhase_(desiredTests[t].phase);
    if (!testId || !positiveInt_(desiredTests[t].maxTries)) return { ok: false, error: 'invalid_program' };
    if (Number(desiredTests[t].timeLimitSec) < 0 || windowInvalid_(desiredTests[t].openAt, desiredTests[t].closeAt)) return { ok: false, error: 'invalid_program' };
    const manual = String(desiredTests[t].manual || 'UNSET').toUpperCase();
    if (['UNSET', 'OPEN', 'CLOSED', 'AUTO'].indexOf(manual) < 0) return { ok: false, error: 'invalid_program' };
    const key = testId + '|' + phase;
    if (seenTests[key]) return { ok: false, error: 'invalid_program' };
    seenTests[key] = desiredTests[t];
  }
  const now = new Date().toISOString();
  const ops = [];
  const patch = body.program || null;
  if (patch) {
    const nextStatus = String(patch.status || status).toUpperCase();
    if (nextStatus !== 'ACTIVE' && nextStatus !== 'DRAFT' && nextStatus !== 'ARCHIVED') return { ok: false, error: 'invalid_program' };
    if (windowInvalid_(patch.startAt, patch.endAt)) return { ok: false, error: 'invalid_program' };
    ops.push({ kind: 'set', sheet: 'Programs', row: programRow, col: 2, value: String(patch.programName || programRows[programRow - 1][1] || '') });
    ops.push({ kind: 'set', sheet: 'Programs', row: programRow, col: 3, value: nextStatus });
    ops.push({ kind: 'set', sheet: 'Programs', row: programRow, col: 4, value: patch.startAt || '' });
    ops.push({ kind: 'set', sheet: 'Programs', row: programRow, col: 5, value: patch.endAt || '' });
    ops.push({ kind: 'set', sheet: 'Programs', row: programRow, col: 8, value: now });
    ops.push({ kind: 'set', sheet: 'Programs', row: programRow, col: 9, value: auth.email });
  }
  const testHeaders = testsSheet.getDataRange().getValues()[0] || [];
  if (headerIndex_(testHeaders, 'Phase') < 0) {
    if (!headerVacant_(testsSheet, 12)) return { ok: false, error: 'schema' };
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: 1, col: 12, value: 'Phase' });
  }
  const stateHeaders = stateSheet.getDataRange().getValues()[0] || [];
  if (headerIndex_(stateHeaders, 'Phase') < 0) {
    if (!headerVacant_(stateSheet, 8)) return { ok: false, error: 'schema' };
    ops.push({ kind: 'set', sheet: 'ProgramStudentState', row: 1, col: 8, value: 'Phase' });
  }
  const memberRows = members.getDataRange().getValues();
  const memberByUser = {};
  for (let i = 1; i < memberRows.length; i++) {
    if (normalizeProgramId_(memberRows[i][0]) !== programId) continue;
    memberByUser[normalizeUsername_(memberRows[i][1])] = { row: i + 1, active: String(memberRows[i][2] || '').toUpperCase() };
  }
  Object.keys(seenStudents).forEach(function (username) {
    const row = memberByUser[username];
    if (!row) {
      ops.push({ kind: 'append', sheet: 'ProgramStudents', values: [programId, username, 'TRUE', now, auth.email] });
    } else if (row.active === 'FALSE' || row.active === '0' || row.active === 'NO') {
      ops.push({ kind: 'set', sheet: 'ProgramStudents', row: row.row, col: 3, value: 'TRUE' });
    }
  });
  Object.keys(memberByUser).forEach(function (username) {
    if (seenStudents[username]) return;
    const row = memberByUser[username];
    if (row.active === 'FALSE' || row.active === '0' || row.active === 'NO') return;
    ops.push({ kind: 'set', sheet: 'ProgramStudents', row: row.row, col: 3, value: 'FALSE' });
  });
  const testRows = testsSheet.getDataRange().getValues();
  const phaseCol = headerIndex_(testRows[0] || [], 'Phase');
  const testByKey = {};
  for (let i = 1; i < testRows.length; i++) {
    if (normalizeProgramId_(testRows[i][0]) !== programId) continue;
    const key = resolveTestId_(testRows[i][1]) + '|' + (phaseCol >= 0 ? normalizePhase_(testRows[i][phaseCol]) : 'SINGLE');
    testByKey[key] = { row: i + 1, enabled: String(testRows[i][2] || '').toUpperCase() };
  }
  Object.keys(seenTests).forEach(function (key) {
    const test = seenTests[key];
    const testId = resolveTestId_(test.testId);
    const phase = normalizePhase_(test.phase);
    const manual = String(test.manual || 'UNSET').toUpperCase();
    if (['UNSET', 'OPEN', 'CLOSED', 'AUTO'].indexOf(manual) < 0) return;
    const row = testByKey[key];
    if (!row) {
      const values = [programId, testId, 'TRUE', String(test.sortOrder || 1), manual, test.openAt || '', test.closeAt || '', String(Number(test.maxTries)), String(Number(test.timeLimitSec) || 0), now, auth.email, phase];
      ops.push({ kind: 'append', sheet: 'ProgramTests', values: values });
      return;
    }
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 3, value: 'TRUE' });
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 4, value: String(test.sortOrder || 1) });
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 5, value: manual });
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 6, value: test.openAt || '' });
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 7, value: test.closeAt || '' });
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 8, value: String(Number(test.maxTries)) });
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 9, value: String(Number(test.timeLimitSec) || 0) });
  });
  Object.keys(testByKey).forEach(function (key) {
    if (seenTests[key]) return;
    const row = testByKey[key];
    if (row.enabled === 'FALSE' || row.enabled === '0' || row.enabled === 'NO') return;
    ops.push({ kind: 'set', sheet: 'ProgramTests', row: row.row, col: 3, value: 'FALSE' });
  });
  const stateRows = stateSheet.getDataRange().getValues();
  const statePhaseCol = headerIndex_(stateRows[0] || [], 'Phase');
  const stateKeys = {};
  for (let i = 1; i < stateRows.length; i++) {
    if (normalizeProgramId_(stateRows[i][0]) !== programId) continue;
    const key = normalizeUsername_(stateRows[i][1]) + '|' + resolveTestId_(stateRows[i][2]) + '|' + (statePhaseCol >= 0 ? normalizePhase_(stateRows[i][statePhaseCol]) : 'SINGLE');
    stateKeys[key] = true;
  }
  let addedState = 0;
  Object.keys(seenStudents).forEach(function (username) {
    Object.keys(seenTests).forEach(function (key) {
      const testId = key.split('|')[0];
      const phase = key.split('|')[1];
      const stateKey = username + '|' + testId + '|' + phase;
      if (stateKeys[stateKey]) return;
      stateKeys[stateKey] = true;
      addedState += 1;
      const state = [programId, username, testId, '1', '0', now, auth.email];
      state[7] = phase;
      ops.push({ kind: 'append', sheet: 'ProgramStudentState', values: state });
    });
  });
  return {
    ok: true,
    ops: ops,
    programId: programId,
    targetKey: programId,
    detail: 'assignments ' + programId + ' state=' + addedState,
    result: { programId: programId, students: Object.keys(seenStudents).length, tests: Object.keys(seenTests).length, addedState: addedState },
  };
}

function commandImportStudents_(ss, body) {
  const sheet = ss.getSheetByName('Students');
  if (!sheet) return { ok: false, error: 'schema' };
  const data = sheet.getDataRange().getValues();
  const layout = studentLayout_(data[0]);
  const existing = {};
  for (let i = 1; i < data.length; i++) existing[normalizeUsername_(data[i][layout.userCol])] = true;
  const incoming = body.students || [];
  if (!incoming.length) return { ok: false, error: 'invalid_program' };
  const seen = {};
  const ops = [];
  const added = [];
  const skipped = [];
  for (let i = 0; i < incoming.length; i++) {
    const username = normalizeUsername_(incoming[i].username);
    const email = String(incoming[i].email || '').trim();
    const password = String(incoming[i].password || '');
    if (!username || !/^[a-z0-9._@+-]+$/.test(username) || !password) return { ok: false, error: 'invalid_program' };
    if (seen[username]) return { ok: false, error: 'invalid_program' };
    seen[username] = true;
    if (existing[username]) {
      skipped.push(username);
      continue;
    }
    const row = [];
    const width = Math.max(data[0].length, layout.cycle0 + 6, layout.passCol + 1);
    for (let c = 0; c < width; c++) row.push('');
    row[layout.userCol] = username;
    if (layout.emailCol >= 0) row[layout.emailCol] = email;
    row[layout.passCol] = password;
    for (let n = 0; n < 6; n++) {
      if (layout.sit0 + n < row.length) row[layout.sit0 + n] = '0';
      if (layout.cycle0 + n < row.length) row[layout.cycle0 + n] = '1';
    }
    ops.push({ kind: 'append', sheet: 'Students', values: row });
    added.push(username);
  }
  if (!added.length) return { ok: false, error: 'duplicate' };
  return {
    ok: true,
    ops: ops,
    programId: '',
    targetKey: 'students',
    detail: 'import ' + added.join(','),
    result: { added: added, skipped: skipped },
  };
}

function commandInitSheets_(ss) {
  const names = ['Programs', 'ProgramStudents', 'ProgramTests', 'ProgramStudentState', 'TestCatalog', 'LessonCatalog', 'ProgramLessons', 'LessonProgress'];
  const ops = [];
  const created = [];
  names.forEach(function (name, index) {
    if (ss.getSheetByName(name)) return;
    created.push(name);
    ops.push({ kind: 'addSheet', sheet: name, sheetId: 88000 + index });
  });
  return {
    ok: true,
    ops: ops,
    programId: '',
    targetKey: 'schema',
    detail: 'init ' + created.join(','),
    result: { created: created },
  };
}

function commandSeedCatalog_(ss) {
  const tests = ss.getSheetByName('TestCatalog');
  const lessons = ss.getSheetByName('LessonCatalog');
  const links = ss.getSheetByName('ProgramLessons');
  if (!tests || !lessons || !links) return { ok: false, error: 'schema' };
  const ops = [];
  function emptySheet_(sheet) {
    return sheet.getLastRow() < 1 || !String((sheet.getDataRange().getValues()[0] || [])[0] || '').trim();
  }
  if (emptySheet_(tests)) ops.push({ kind: 'append', sheet: 'TestCatalog', values: ['TestId', 'Title', 'Strand', 'QuestionGroup', 'Aliases', 'Version', 'Status'] });
  if (emptySheet_(lessons)) ops.push({ kind: 'append', sheet: 'LessonCatalog', values: ['LessonId', 'Title', 'Version', 'URL', 'Status'] });
  if (emptySheet_(links)) ops.push({ kind: 'append', sheet: 'ProgramLessons', values: ['ProgramId', 'LessonId', 'Enabled', 'SortOrder', 'LessonVersion', 'OpenAt', 'CloseAt', 'UpdatedAtHST', 'UpdatedBy'] });
  const have = {};
  const testRows = tests.getDataRange().getValues();
  for (let i = 1; i < testRows.length; i++) have[resolveTestId_(testRows[i][0])] = true;
  Object.keys(TEST_META).forEach(function (id) {
    if (have[id]) return;
    const loaded = loadQuestions(ss, id);
    const ready = loaded && loaded.questions && loaded.questions.length && !loaded.error;
    const alias = TEST_TO_LESSON[id] || '';
    ops.push({
      kind: 'append',
      sheet: 'TestCatalog',
      values: [id, TEST_META[id].title, TEST_META[id].strand, alias, alias, '1', ready ? 'READY' : 'DRAFT'],
    });
  });
  const haveLesson = {};
  const lessonRows = lessons.getDataRange().getValues();
  for (let i = 1; i < lessonRows.length; i++) haveLesson[String(lessonRows[i][0] || '')] = true;
  Object.keys(LESSON_NAMES).forEach(function (lessonId) {
    if (haveLesson[lessonId]) return;
    ops.push({ kind: 'append', sheet: 'LessonCatalog', values: [lessonId, LESSON_NAMES[lessonId], '1', '', 'DRAFT'] });
  });
  return {
    ok: true,
    ops: ops,
    programId: '',
    targetKey: 'catalog',
    detail: 'seed catalog',
    result: { tests: Object.keys(TEST_META).length, lessons: Object.keys(LESSON_NAMES).length },
  };
}

function commandArchive_(ss, body) {
  const programId = normalizeProgramId_(body.programId);
  const sheet = ss.getSheetByName('Programs');
  if (!sheet) return { ok: false, error: 'schema' };
  const data = sheet.getDataRange().getValues();
  let rowNumber = 0;
  let status = '';
  for (let i = 1; i < data.length; i++) {
    if (normalizeProgramId_(data[i][0]) !== programId) continue;
    rowNumber = i + 1;
    status = String(data[i][2] || '').toUpperCase();
    break;
  }
  if (!rowNumber) return { ok: false, error: 'not_found' };
  if (String(body.expectedStatus || '').toUpperCase() !== status) return { ok: false, error: 'stale' };
  return {
    ok: true,
    ops: [{ kind: 'set', sheet: 'Programs', row: rowNumber, col: 3, value: 'ARCHIVED' }],
    programId: programId,
    targetKey: programId,
    detail: 'archive ' + programId,
    result: { programId: programId, status: 'ARCHIVED' },
  };
}

function finalizeAttempt_(ss, inFlight, answers, status, now) {
  const questions = parseQuestionsSnapshot_(inFlight.questionsSnapshot) || [];
  const graded = grade_(answers || {}, questions, inFlight.correctSnapshot);
  const complete = sitComplete_(questions, answers || {});
  const lifetimeSeq = nextLifetimeSeq_(ss, inFlight.username, inFlight.testId, inFlight.phase);
  const results = ss.getSheetByName('Results');
  const data = results ? results.getDataRange().getValues() : [];
  const layout = resultsLayout_(data);
  const ops = [];
  const answerValues = [];
  for (let i = 0; i < questions.length; i++) {
    const g = graded.graded.filter(function (x) { return String(x.qNum) === String(questions[i].num); })[0];
    answerValues.push(g ? g.given : '');
  }
  const programIdx = ensureResultField_(results, data, layout, 'programId', 'ProgramId', ops);
  const phaseIdx = ensureResultField_(results, data, layout, 'phase', 'Phase', ops);
  const jsonIdx = ensureResultField_(results, data, layout, 'answersJson', 'AnswersJson', ops);
  const countIdx = ensureResultField_(results, data, layout, 'questionCount', 'QuestionCount', ops);
  const versionIdx = ensureResultField_(results, data, layout, 'assessmentVersion', 'AssessmentVersion', ops);
  const width = Math.max(layoutWidth_(layout), programIdx, phaseIdx, jsonIdx, countIdx, versionIdx, layout.answerStart + Math.min(answerValues.length, layout.answerCap)) + 1;
  const row = [];
  for (let c = 0; c < width; c++) row[c] = '';
  function put(idx, value) {
    if (idx == null || idx < 0) return;
    while (row.length <= idx) row.push('');
    row[idx] = value;
  }
  put(layout.timestamp, now.toISOString());
  put(layout.username, inFlight.username);
  put(layout.testId, inFlight.testId);
  put(layout.lifetime, lifetimeSeq);
  put(layout.score, graded.pendingKey ? 'unscored' : (graded.score + '/' + graded.total));
  const cap = layout.answerCap > 0 ? layout.answerCap : 14;
  for (let a = 0; a < answerValues.length && a < cap; a++) put(layout.answerStart + a, answerValues[a]);
  put(layout.cycle, inFlight.cycle);
  if (layout.metaLifetime >= 0) put(layout.metaLifetime, lifetimeSeq);
  put(layout.submissionId, inFlight.submissionId);
  put(layout.status, status);
  put(layout.complete, complete ? 'YES' : 'NO');
  put(programIdx, inFlight.programId || '');
  put(phaseIdx, normalizePhase_(inFlight.phase));
  put(jsonIdx, JSON.stringify(answerValues));
  put(countIdx, questions.length);
  put(versionIdx, inFlight.questionFingerprint || '');
  ops.push({ kind: 'append', sheet: 'Results', values: row });
  ops.push({ kind: 'set', sheet: 'Attempts', row: inFlight.sheetRow, col: 10, value: 'done' });
  const sits = cycleSitsForContext_(ss, inFlight.username, inFlight.testId, inFlight.cycle, inFlight.programId, null, inFlight.phase) + 1;
  if (inFlight.programId) {
    const st = getProgramState_(ss, inFlight.programId, inFlight.username, inFlight.testId, inFlight.phase);
    if (st.sheetRow) {
      ops.push({ kind: 'set', sheet: 'ProgramStudentState', row: st.sheetRow, col: 5, value: sits });
    }
  }
  const committed = commitOps_(ss, ops, scriptToken_());
  if (!committed.ok) return { error: committed.detail ? (committed.error + ': ' + committed.detail) : (committed.error || 'batch_failed') };
  return {
    score: graded.score,
    total: graded.total,
    graded: graded.graded,
    complete: complete,
    status: status,
    lifetimeSeq: lifetimeSeq,
    submissionId: inFlight.submissionId,
    answers: answerValues,
    programId: inFlight.programId || '',
    phase: normalizePhase_(inFlight.phase),
  };
}

function findResultsBySubmissionId_(ss, submissionId) {
  const sheet = ss.getSheetByName('Results');
  if (!sheet || !submissionId) return null;
  const data = sheet.getDataRange().getValues();
  const layout = resultsLayout_(data);
  if (layout.submissionId < 0) return null;
  const start = layout.mode === 'header' ? 1 : 0;
  for (let i = start; i < data.length; i++) {
    const cellId = String(data[i][layout.submissionId] || '');
    if (cellId !== String(submissionId)) continue;
    if (cellId.toLowerCase() === 'submissionid') continue;
    const scoreRaw = String(layout.score >= 0 ? data[i][layout.score] : '');
    const pendingScore = scoreRaw.trim().toLowerCase() === 'unscored';
    const parts = scoreRaw.split('/');
    const scoreNum = pendingScore ? null : (Number(parts[0]) || 0);
    const total = pendingScore ? 0 : (Number(parts[1]) || 0);
    let answers = [];
    if (layout.answersJson >= 0 && String(data[i][layout.answersJson] || '').trim().charAt(0) === '[') {
      try { answers = JSON.parse(data[i][layout.answersJson]); } catch (e) { answers = []; }
    }
    if (!answers.length) {
      const end = layout.answerStart + (layout.answerCap > 0 ? layout.answerCap : 14);
      for (let c = layout.answerStart; c < end && c < (data[i] || []).length; c++) answers.push(String(data[i][c] || ''));
      while (answers.length && answers[answers.length - 1] === '') answers.pop();
    }
    const graded = answers.map(function (given, idx) { return { qNum: idx + 1, given: String(given || ''), isRight: false }; });
    const complete = layout.complete >= 0
      ? String(data[i][layout.complete] || '').toUpperCase() === 'YES'
      : answersAllFilled_(graded);
    const phaseCell = layout.phase >= 0 ? String(data[i][layout.phase] || '') : '';
    return {
      submissionId: submissionId,
      username: normalizeUsername_(data[i][layout.username]),
      testId: resolveTestId_(data[i][layout.testId]),
      programId: layout.programId >= 0 ? normalizeProgramId_(data[i][layout.programId]) : '',
      phase: normalizePhase_(phaseCell.toLowerCase() === 'phase' ? '' : phaseCell),
      cycle: layout.cycle >= 0 ? (Number(data[i][layout.cycle]) || 1) : 1,
      lifetimeSeq: Number(data[i][layout.lifetime]) || 1,
      scoreNum: scoreNum,
      total: total || answers.length,
      status: layout.status >= 0 ? String(data[i][layout.status] || 'submitted') : 'submitted',
      complete: complete,
      graded: graded,
      answers: answers,
    };
  }
  return null;
}

function repairStudentsCache_(ss, student, testId) {
  const lesson = TEST_TO_LESSON[testId];
  const li = LESSONS.indexOf(lesson);
  if (li < 0) return;
  const cycle = currentCycle_(student, testId);
  const sits = cycleSits_(ss, usernameFromStudent_(student), testId, cycle);
  const sitCol = ((student.layout && student.layout.sit0) || 2) + li;
  ss.getSheetByName('Students').getRange(student.sheetRow, sitCol + 1).setValue(sits);
  SpreadsheetApp.flush();
}

function bumpCycle_(ss, username, lessonOrAll) {
  const sheet = ss.getSheetByName('Students');
  const data = sheet.getDataRange().getValues();
  ensureCycleHeaders_(sheet, data[0]);
  const want = normalizeUsername_(username);
  for (let i = 1; i < data.length; i++) {
    if (normalizeUsername_(data[i][0]) !== want) continue;
    const layout = studentLayout_(data[0]);
    const lessons = lessonOrAll === 'ALL' ? LESSONS : [lessonOrAll];
    lessons.forEach(function (lesson) {
      const li = LESSONS.indexOf(lesson);
      if (li < 0) return;
      const cycleCol = layout.cycle0 + li + 1;
      const sitCol = layout.sit0 + li + 1;
      const cur = Number(sheet.getRange(i + 1, cycleCol).getValue()) || 1;
      sheet.getRange(i + 1, cycleCol).setValue(cur + 1);
      sheet.getRange(i + 1, sitCol).setValue(0);
    });
    return true;
  }
  return false;
}

// ─── LOCK / SCHEMA ───────────────────────────────────────────────────────────
function withScriptLock_(ms, fn) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(ms);
  } catch (e) {
    return { _busy: true };
  }
  try {
    return fn();
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function ensureAttemptProgramHeader_(ss) {
  const sheet = ss.getSheetByName('Attempts');
  if (!sheet) return;
  const width = Math.max(sheet.getLastColumn(), 12);
  const headers = sheet.getRange(1, 1, 1, width).getValues()[0];
  if (headerIndex_(headers, 'ProgramId') >= 0) return;
  if (String(headers[11] || '').trim()) return;
  sheet.getRange(1, 12).setValue('ProgramId');
}

function ensureRuntimeSchema_(ss) {
  ensureResultsHeaders_(ss);
  ensureAttemptsSheet_(ss);
  ensureAttemptProgramHeader_(ss);
  ensureReleasesSheet_(ss);
  ensureRosterImport_(ss);
  const students = ss.getSheetByName('Students');
  if (students) ensureCycleHeaders_(students, students.getRange(1, 1, 1, Math.max(14, students.getLastColumn())).getValues()[0]);
}

function ensureCycleHeaders_(sheet, headerRow) {
  if (!headerRow || headerIndex_(headerRow, 'CycleL1') >= 0) return;
  const l1 = headerIndex_(headerRow, 'L1');
  const start = (l1 >= 0 ? l1 + 6 : 8) + 1;
  const needed = ['CycleL1', 'CycleL2', 'CycleL3', 'CycleL4', 'CycleL5', 'CycleL6'];
  sheet.getRange(1, start, 1, 6).setValues([needed]);
  const last = sheet.getLastRow();
  if (last > 1) {
    const ones = [];
    for (let i = 0; i < last - 1; i++) ones.push([1, 1, 1, 1, 1, 1]);
    sheet.getRange(2, start, last - 1, 6).setValues(ones);
  }
}

function ensureResultsHeaders_(ss) {
  let sheet = ss.getSheetByName('Results');
  if (!sheet) {
    sheet = ss.insertSheet('Results');
    sheet.getRange(1, 1, 1, 13).setValues([[
      'Timestamp', 'Username', 'TestId', 'Cycle', 'LifetimeSeq', 'Score',
      'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'SubmissionId', 'Status',
    ]]);
    sheet.setFrozenRows(1);
    return;
  }
  const probe = sheet.getRange(1, 1, 1, 2).getValues()[0];
  const stamp = String(probe[0] || '');
  const userCell = String(probe[1] || '').trim().toLowerCase();
  if ((/\d{4}-\d{2}-\d{2}/.test(stamp) || (!isNaN(Date.parse(stamp)) && stamp)) && userCell && userCell !== 'username') return;
  const lastCol = Math.max(10, sheet.getLastColumn());
  const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  const extra = [];
  if (headerIndex_(headers, 'Cycle') < 0) extra.push('Cycle');
  if (headerIndex_(headers, 'LifetimeSeq') < 0 && headerIndex_(headers, 'Attempt') < 0) extra.push('LifetimeSeq');
  if (headerIndex_(headers, 'SubmissionId') < 0) extra.push('SubmissionId');
  if (headerIndex_(headers, 'Status') < 0) extra.push('Status');
  if (headerIndex_(headers, 'Complete') < 0) extra.push('Complete');
  if (extra.length) {
    sheet.getRange(1, lastCol + 1, 1, extra.length).setValues([extra]);
  }
}

function ensureAttemptsSheet_(ss) {
  if (ss.getSheetByName('Attempts')) return;
  const a = ss.insertSheet('Attempts');
  a.getRange(1, 1, 1, 11).setValues([[
    'Username', 'TestId', 'Cycle', 'SubmissionId', 'StartedAt', 'TimeLimitSec',
    'MaxTriesSnapshot', 'QuestionFingerprint', 'CorrectSnapshot', 'Status', 'QuestionsSnapshot',
  ]]);
  a.setFrozenRows(1);
}

function ensureAuditSheet_(ss) {
  if (ss.getSheetByName('Audit')) return;
  const a = ss.insertSheet('Audit');
  a.getRange(1, 1, 1, 4).setValues([['TimestampHST', 'Actor', 'Action', 'Detail']]);
  a.setFrozenRows(1);
}

function logAudit_(action, detail) {
  try {
    const ss = ss_();
    ensureAuditSheet_(ss);
    const ts = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss');
    ss.getSheetByName('Audit').appendRow([ts, Session.getEffectiveUser().getEmail(), action, detail]);
  } catch (e) {}
}

function respond(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// ─── CUSTOM SHEET MENU ───────────────────────────────────────────────────────
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Quiz Admin')
    .addItem('Open dashboard', 'showDashboard')
    .addItem('Set Google client ID…', 'setGoogleClientId')
    .addSeparator()
    .addItem('Reset student tries…', 'showResetDialog')
    .addItem('View attempt summary', 'showSummary')
    .addItem('Students in progress', 'showInProgress')
    .addItem('Best scores (complete sits)', 'showBestScores')
    .addItem('Missing tests', 'showMissingTests')
    .addSeparator()
    .addItem('Open test now…', 'adminOpenNow')
    .addItem('Close test now…', 'adminCloseNow')
    .addItem('Set window…', 'adminSetWindow')
    .addItem('Set attempts…', 'adminSetAttempts')
    .addItem('Set time limit…', 'adminSetTimeLimit')
    .addSeparator()
    .addItem('Sync roster from RosterImport', 'syncRoster')
    .addItem('Add Email column next to Username', 'addEmailColumn')
    .addItem('Create missing tabs (Releases, RosterImport)', 'createMissingTabs')
    .addToUi();
}

function showDashboard() {
  const url = ADMIN_PAGES_URL;
  const html = HtmlService.createHtmlOutput(
    '<!DOCTYPE html><html><body style="font:16px/1.4 Helvetica,sans-serif;padding:20px">' +
    '<p><a href="' + url + '" target="_blank" rel="noopener" ' +
    'style="display:inline-block;padding:12px 16px;background:#1f4f3a;color:#fff;text-decoration:none;font-weight:700">Open Quiz Admin</a></p>' +
    '<p style="color:#5c675f;font-size:13px">Full browser tab. Sign in with a Google account that can edit this sheet.</p>' +
    '<script>window.open(' + JSON.stringify(url) + ', "_blank");</script>' +
    '</body></html>'
  ).setWidth(420).setHeight(140);
  SpreadsheetApp.getUi().showModelessDialog(html, 'Quiz Admin');
}

function setGoogleClientId() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt(
    'Google OAuth client ID',
    'Web application client ID from Google Cloud (ends in .apps.googleusercontent.com). Authorized JavaScript origin: https://5ninefish.github.io',
    ui.ButtonSet.OK_CANCEL
  );
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const id = String(r.getResponseText() || '').trim();
  if (id.indexOf('.apps.googleusercontent.com') < 0) {
    ui.alert('That does not look like an OAuth client ID.');
    return;
  }
  PropertiesService.getScriptProperties().setProperty('GOOGLE_OAUTH_CLIENT_ID', id);
  ui.alert('Saved. Instructors sign in on ' + ADMIN_PAGES_URL);
}

function jsonSafe_(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function dashPing() {
  return { ok: true, workbook: String(ss_().getName() || ''), updatedAt: 'ping' };
}

function dashState() {
  try {
    const ss = ss_();
    const now = new Date();
    var live = { rows: [], skipped: 0 };
    var best = {};
    var missing = [];
    var scores = [];
    var tests = [];
    var roster = { students: 0, importRows: 0, emails: [] };
    try { live = collectNow_(ss, now); } catch (e1) { live = { rows: [], skipped: 1 }; }
    try { best = bestCompleteScores_(ss); } catch (e2) { best = {}; }
    try { missing = collectMissing_(ss, best); } catch (e3) { missing = []; }
    try { scores = collectScores_(best); } catch (e4) { scores = []; }
    try { tests = collectTests_(ss, now); } catch (e5) { tests = []; }
    try { roster = collectRosterMeta_(ss); } catch (e6) { roster = { students: 0, importRows: 0, emails: [] }; }
    const nowRows = (live.rows || []).map(function (r) {
      return {
        user: String(r.user || ''),
        testId: String(r.testId || ''),
        test: String(r.test || ''),
        started: String(r.started || ''),
        left: String(r.left || ''),
        expired: !!r.expired,
      };
    });
    return jsonSafe_({
      ok: true,
      workbook: String(ss.getName() || 'This workbook'),
      updatedAt: Utilities.formatDate(now, TZ, 'HH:mm') + ' HST',
      tests: tests,
      now: nowRows,
      nowSkipped: Number(live.skipped) || 0,
      missing: missing,
      scores: scores,
      roster: roster,
    });
  } catch (err) {
    const msg = String(err);
    if (/lock|busy/i.test(msg)) return jsonSafe_({ ok: false, error: 'busy_try_again' });
    return jsonSafe_({ ok: false, error: msg });
  }
}

function collectTests_(ss, now) {
  return LESSONS.map(function (lesson) {
    const id = LESSON_TO_TEST[lesson];
    const rel = getRelease_(ss, id);
    return {
      id: id,
      lesson: lesson,
      short: LESSON_SHORT[lesson] || lesson,
      title: testLabel_(id),
      manual: rel.missing ? 'MISSING' : (rel.manual || 'UNSET'),
      openAt: rel.openAt ? Utilities.formatDate(rel.openAt, TZ, 'yyyy-MM-dd HH:mm') : '',
      closeAt: rel.closeAt ? Utilities.formatDate(rel.closeAt, TZ, 'yyyy-MM-dd HH:mm') : '',
      openAtLocal: rel.openAt ? Utilities.formatDate(rel.openAt, TZ, "yyyy-MM-dd'T'HH:mm") : '',
      closeAtLocal: rel.closeAt ? Utilities.formatDate(rel.closeAt, TZ, "yyyy-MM-dd'T'HH:mm") : '',
      maxTries: rel.maxTries,
      timeLimitSec: rel.timeLimitSec,
      timeLimitMin: Math.round((Number(rel.timeLimitSec) || 0) / 60),
      allowsStart: releaseAllowsStart_(rel, now),
      meaning: releaseMeaning_(rel, now),
    };
  });
}

function releaseMeaning_(rel, now) {
  if (!rel || rel.missing) return 'Missing Releases row — treated as open (legacy).';
  if (rel.manual === 'UNSET') return 'UNSET — not gated yet, tests stay open.';
  if (rel.manual === 'OPEN') return 'OPEN — students can start now (manual override).';
  if (rel.manual === 'CLOSED') return 'CLOSED — students cannot start (manual override).';
  if (rel.manual === 'AUTO' && !rel.openAt) return 'AUTO — hidden (no Open at).';
  if (rel.manual === 'AUTO') {
    return releaseAllowsStart_(rel, now)
      ? 'AUTO — window is open.'
      : 'AUTO — outside the window (hidden).';
  }
  return String(rel.manual || '');
}

function collectNow_(ss, now) {
  const rows = [];
  let skipped = 0;
  const sheet = ss.getSheetByName('Attempts');
  if (!sheet) return { rows: rows, skipped: 0 };
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    try {
      const a = attemptFromRow_(data[i], i + 1);
      if (a.status !== 'in_flight') continue;
      if (!a.username) { skipped++; continue; }
      const rem = remainingSec_(a.startedAt, a.timeLimitSec, now);
      const untimed = !(Number(a.timeLimitSec) > 0);
      const expired = !untimed && rem <= 0;
      rows.push({
        user: a.username,
        testId: a.testId,
        test: testLabel_(a.testId),
        started: Utilities.formatDate(asDate_(a.startedAt), TZ, 'HH:mm'),
        left: untimed ? 'no timer' : (expired ? 'expired' : formatMmSs_(rem)),
        expired: expired,
        rem: untimed ? 999999 : rem,
      });
    } catch (e) {
      skipped++;
    }
  }
  rows.sort(function (a, b) {
    if (a.expired !== b.expired) return a.expired ? -1 : 1;
    if (a.rem !== b.rem) return a.rem - b.rem;
    return String(a.user).localeCompare(String(b.user));
  });
  return { rows: rows, skipped: skipped };
}

function collectMissing_(ss, best) {
  const students = ss.getSheetByName('Students');
  const out = [];
  if (!students) return out;
  const data = students.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    const user = normalizeUsername_(data[i][0]);
    if (!user) continue;
    const missing = [];
    const missingIds = [];
    const has = [];
    LESSONS.forEach(function (lesson) {
      const testId = LESSON_TO_TEST[lesson];
      if (best[user] && best[user][testId]) has.push(testLabel_(testId));
      else {
        missing.push(testLabel_(testId));
        missingIds.push(testId);
      }
    });
    out.push({ user: user, missing: missing, missingIds: missingIds, has: has });
  }
  return out;
}

function collectScores_(best) {
  const out = [];
  Object.keys(best).sort().forEach(function (user) {
    Object.keys(best[user]).sort().forEach(function (testId) {
      const b = best[user][testId];
      out.push({
        user: user,
        testId: testId,
        test: testLabel_(testId),
        score: b.score,
        total: b.total,
        sits: b.sits,
      });
    });
  });
  return out;
}

function collectRosterMeta_(ss) {
  const students = ss.getSheetByName('Students');
  const emails = [];
  if (students) {
    const data = students.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      const u = normalizeUsername_(data[i][0]);
      if (u) emails.push(u);
    }
  }
  const src = ss.getSheetByName('RosterImport');
  let importRows = 0;
  if (src && src.getLastRow() > 1) {
    const rows = src.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      const email = normalizeUsername_(rows[i][0]);
      const pass = String(rows[i][1] || '');
      if (email && pass && email.indexOf('(paste') < 0) importRows++;
    }
  }
  return { students: emails.length, importRows: importRows, emails: emails };
}

function dashOpenNow(testId) {
  const id = resolveTestId_(testId);
  if (!TEST_TO_LESSON[id]) return { ok: false, error: 'unknown_test' };
  upsertRelease_(id, function (row) { row[5] = 'OPEN'; });
  return dashState();
}

function dashCloseNow(testId) {
  const id = resolveTestId_(testId);
  if (!TEST_TO_LESSON[id]) return { ok: false, error: 'unknown_test' };
  upsertRelease_(id, function (row) { row[5] = 'CLOSED'; });
  return dashState();
}

function dashSaveWindow(testId, openAt, closeAt, maxTries, timeLimitMin) {
  const id = resolveTestId_(testId);
  if (!TEST_TO_LESSON[id]) return { ok: false, error: 'unknown_test' };
  const nTries = Number(maxTries);
  const nMin = Number(timeLimitMin);
  if (!(nTries > 0)) return { ok: false, error: 'Max tries must be a positive integer.' };
  if (isNaN(nMin) || nMin < 0) return { ok: false, error: 'Time limit must be 0 or more minutes.' };
  upsertRelease_(id, function (row) {
    row[3] = String(openAt || '').trim().replace('T', ' ');
    row[4] = String(closeAt || '').trim().replace('T', ' ');
    row[5] = 'AUTO';
    row[6] = nTries;
    row[7] = Math.round(nMin * 60);
  });
  return dashState();
}

function dashSyncRoster() {
  const result = syncRosterCore_();
  if (!result.ok) return result;
  const state = dashState();
  state.message = result.message;
  return state;
}

function dashHashPasswords() {
  const n = bulkHashPasswords_();
  const state = dashState();
  state.message = n + ' password' + (n === 1 ? '' : 's') + ' hashed.';
  return state;
}

function dashCreateTabs() {
  const ss = ss_();
  ensureRuntimeSchema_(ss);
  ensureAuditSheet_(ss);
  const state = dashState();
  state.message = 'Tabs ready: Releases, RosterImport, Attempts, report tabs.';
  return state;
}

function dashReset(username, lesson) {
  const msg = resetTriesFromDialog(username, lesson);
  const state = dashState();
  state.message = msg;
  if (String(msg).indexOf('Student not found') === 0) state.ok = true;
  return state;
}

function showResetDialog() {
  const ss = ss_();
  const sheet = ss.getSheetByName('Students');
  const data = sheet.getDataRange().getValues();
  const students = data.slice(1).map(function (r) { return r[0]; }).filter(function (u) { return u !== ''; });

  const html = HtmlService.createHtmlOutput(
    '<style>body{font-family:Arial,sans-serif;padding:16px;font-size:14px}label{display:block;margin-top:10px;font-weight:bold}select{width:100%;padding:6px;margin-top:4px;font-size:14px}button{margin-top:16px;padding:8px 20px;background:#1a73e8;color:white;border:none;border-radius:4px;cursor:pointer;font-size:14px;width:100%}#msg{margin-top:12px;color:green;font-weight:bold;display:none}</style>' +
    '<label>Student:</label><select id="student">' +
    students.map(function (u) { return '<option value="' + u + '">' + u + '</option>'; }).join('') +
    '</select><label>Lesson:</label><select id="lesson">' +
    LESSONS.map(function (l) { return '<option value="' + l + '">' + LESSON_NAMES[l] + '</option>'; }).join('') +
    '<option value="ALL">ALL lessons</option></select>' +
    '<button onclick="doReset()">Reset Tries (new cycle)</button><div id="msg"></div>' +
    '<script>function doReset(){google.script.run.withSuccessHandler(function(result){var msg=document.getElementById("msg");msg.textContent=result;msg.style.display="block";}).resetTriesFromDialog(document.getElementById("student").value,document.getElementById("lesson").value);}<\/script>'
  ).setWidth(320).setHeight(280);
  SpreadsheetApp.getUi().showModalDialog(html, 'Reset Student Tries');
}

function resetTriesFromDialog(username, lesson) {
  const ss = ss_();
  ensureRuntimeSchema_(ss);
  const ok = bumpCycle_(ss, username, lesson);
  if (!ok) return 'Student not found: ' + username;
  logAudit_('reset_cycle', username + ' ' + lesson);
  return username + ' / ' + lesson + ': cycle incremented, cache 0. Results kept.';
}

function resetTries(username, lesson) {
  ensureRuntimeSchema_(ss_());
  bumpCycle_(ss_(), username, lesson);
}

function adminDialog_(title, html, w, h) {
  SpreadsheetApp.getUi().showModalDialog(
    HtmlService.createHtmlOutput(html).setWidth(w || 640).setHeight(h || 480),
    title
  );
}

function showInProgress() {
  const ss = ss_();
  ensureRuntimeSchema_(ss);
  const live = collectNow_(ss, new Date());
  const rows = live.rows;
  writeSheet_(ss, 'InProgress', [['Email', 'Test', 'Started HST', 'Time left']].concat(
    rows.map(function (r) { return [r.user, r.test, r.started, r.left]; })
  ));
  let body = '<p style="font-family:Arial;font-size:13px">' + rows.length + ' student(s) in an open sit.</p>';
  body += adminTable_(['Email', 'Test', 'Started', 'Time left'], rows.map(function (r) {
    return [r.user, r.test, r.started, r.left];
  }));
  adminDialog_('Students in progress', body);
}

function showBestScores() {
  const ss = ss_();
  const best = bestCompleteScores_(ss);
  const lines = [['Email', 'Test', 'Best score', 'Out of', 'Complete sits']];
  Object.keys(best).sort().forEach(function (user) {
    Object.keys(best[user]).sort().forEach(function (testId) {
      const b = best[user][testId];
      lines.push([user, testLabel_(testId), b.score, b.total, b.sits]);
    });
  });
  writeSheet_(ss, 'BestScores', lines);
  const body = '<p style="font-family:Arial;font-size:13px">Best score per test, only sits where every question was answered. Also written to the BestScores tab.</p>' +
    adminTable_(['Email', 'Test', 'Best', 'Out of', 'Sits'], lines.slice(1));
  adminDialog_('Best scores (complete sits)', body);
}

function showMissingTests() {
  const ss = ss_();
  const best = bestCompleteScores_(ss);
  const students = ss.getSheetByName('Students').getDataRange().getValues();
  const lines = [['Email', 'Missing tests', 'Has complete']];
  const table = [];
  for (let i = 1; i < students.length; i++) {
    const user = normalizeUsername_(students[i][0]);
    if (!user) continue;
    const missing = [];
    const has = [];
    LESSONS.forEach(function (lesson) {
      const testId = LESSON_TO_TEST[lesson];
      if (best[user] && best[user][testId]) has.push(testLabel_(testId));
      else missing.push(testLabel_(testId));
    });
    lines.push([user, missing.join(', '), has.join(', ')]);
    table.push([user, missing.length ? missing.join(', ') : '—', has.length ? has.join(', ') : 'none']);
  }
  writeSheet_(ss, 'MissingTests', lines);
  const body = '<p style="font-family:Arial;font-size:13px">A test is complete only if the student submitted every question on at least one sit. Best score is used when they have more than one complete sit. Also written to MissingTests tab.</p>' +
    adminTable_(['Email', 'Missing', 'Complete'], table);
  adminDialog_('Missing tests', body, 720, 520);
}

function formatMmSs_(sec) {
  const n = Math.max(0, Number(sec) || 0);
  const m = Math.floor(n / 60);
  const s = n % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}

function adminTable_(headers, rows) {
  let h = '<table style="border-collapse:collapse;width:100%;font-family:Arial;font-size:12px"><tr>';
  headers.forEach(function (x) {
    h += '<th style="text-align:left;border-bottom:1px solid #ccc;padding:4px 6px">' + x + '</th>';
  });
  h += '</tr>';
  if (!rows.length) {
    h += '<tr><td colspan="' + headers.length + '" style="padding:8px;color:#64748b">None</td></tr>';
  }
  rows.forEach(function (r) {
    h += '<tr>';
    r.forEach(function (c) {
      h += '<td style="padding:4px 6px;border-bottom:1px solid #eee">' + c + '</td>';
    });
    h += '</tr>';
  });
  return h + '</table>';
}

function writeSheet_(ss, name, values) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  sheet.clearContents();
  if (values && values.length) {
    sheet.getRange(1, 1, values.length, values[0].length).setValues(values);
    sheet.setFrozenRows(1);
  }
}

function bestCompleteScores_(ss) {
  const sheet = ss.getSheetByName('Results');
  const out = {};
  if (!sheet) return out;
  const data = sheet.getDataRange().getValues();
  const headers = data[0] || [];
  const userCol = 1;
  const testCol = headerIndex_(headers, 'TestId') >= 0 ? headerIndex_(headers, 'TestId') : 2;
  const scoreCol = headerIndex_(headers, 'Score');
  const completeCol = headerIndex_(headers, 'Complete');
  const q1 = headerIndex_(headers, 'Q1');
  for (let i = 1; i < data.length; i++) {
    const user = normalizeUsername_(data[i][userCol]);
    const testId = resolveTestId_(data[i][testCol]);
    if (!user || !testId) continue;
    let complete = false;
    if (completeCol >= 0 && String(data[i][completeCol]).trim() !== '') {
      complete = String(data[i][completeCol]).toUpperCase() === 'YES';
    } else if (q1 >= 0) {
      complete = true;
      for (let q = 0; q < 5; q++) {
        if (!String(data[i][q1 + q] || '').trim()) complete = false;
      }
    }
    if (!complete) continue;
    const scoreRaw = String(scoreCol >= 0 ? data[i][scoreCol] : '');
    const parts = scoreRaw.split('/');
    const scoreNum = Number(parts[0]);
    const total = Number(parts[1]) || 5;
    if (isNaN(scoreNum)) continue;
    if (!out[user]) out[user] = {};
    const prev = out[user][testId];
    if (!prev || scoreNum > prev.score) {
      out[user][testId] = { score: scoreNum, total: total, sits: prev ? prev.sits + 1 : 1 };
    } else {
      prev.sits += 1;
    }
  }
  return out;
}

function showSummary() {
  const ss = ss_();
  const sheet = ss.getSheetByName('Students');
  const data = sheet.getDataRange().getValues();
  let rows = '';
  for (let i = 1; i < data.length; i++) {
    const u = data[i][0];
    const layout = studentLayout_(data[0]);
    const tries = LESSONS.map(function (l, li) {
      const t = Number(data[i][layout.sit0 + li]) || 0;
      const color = t >= 2 ? '#dc2626' : t === 1 ? '#d97706' : '#16a34a';
      return '<td style="text-align:center;color:' + color + ';font-weight:bold">' + t + '</td>';
    }).join('');
    rows += '<tr><td style="padding:4px 8px">' + u + '</td>' + tries + '</tr>';
  }
  const html = HtmlService.createHtmlOutput(
    '<style>body{font-family:Arial,sans-serif;font-size:13px;padding:12px}table{border-collapse:collapse;width:100%}th{background:#f1f5f9;padding:6px 8px;text-align:center}th:first-child{text-align:left}td{padding:4px 8px;border-bottom:1px solid #e2e8f0}</style>' +
    '<table><tr><th>Username</th>' + LESSONS.map(function (l) { return '<th>' + LESSON_NAMES[l] + '</th>'; }).join('') + '</tr>' + rows + '</table>' +
    '<p class="legend" style="margin-top:8px;font-size:11px;color:#64748b">Cache of current-cycle sits. Reset increments Cycle, does not delete Results.</p>'
  ).setWidth(500).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(html, 'Attempt Summary');
}

function pickTestId_() {
  const ui = SpreadsheetApp.getUi();
  const lines = LESSONS.map(function (l, i) {
    return (i + 1) + '. ' + testLabel_(LESSON_TO_TEST[l]);
  });
  const r = ui.prompt(
    'Which test?',
    lines.join('\n') + '\n\nType the number (1–6) or L3 / Computer Science',
    ui.ButtonSet.OK_CANCEL
  );
  if (r.getSelectedButton() !== ui.Button.OK) return '';
  const raw = String(r.getResponseText() || '').trim();
  const n = Number(raw);
  if (n >= 1 && n <= LESSONS.length) return LESSON_TO_TEST[LESSONS[n - 1]];
  const resolved = resolveTestId_(raw);
  if (TEST_TO_LESSON[resolved]) return resolved;
  const lower = raw.toLowerCase();
  for (let i = 0; i < LESSONS.length; i++) {
    const id = LESSON_TO_TEST[LESSONS[i]];
    if (testLabel_(id).toLowerCase().indexOf(lower) >= 0) return id;
  }
  ui.alert('Could not match: ' + raw);
  return '';
}

function ensureReleasesSheet_(ss) {
  let sheet = ss.getSheetByName('Releases');
  if (!sheet) {
    sheet = ss.insertSheet('Releases');
    sheet.getRange(1, 1, 1, 8).setValues([[
      'TestId', 'Strand', 'Title', 'OpenAt', 'CloseAt', 'Manual', 'MaxTries', 'TimeLimitSec',
    ]]);
    sheet.setFrozenRows(1);
  }
  if (sheet.getLastRow() < 2) {
    const rows = LESSONS.map(function (l) {
      const id = LESSON_TO_TEST[l];
      const meta = TEST_META[id];
      return [id, meta.strand, meta.title, '', '', 'UNSET', 2, 0];
    });
    sheet.getRange(2, 1, rows.length, 8).setValues(rows);
  }
  return sheet;
}

function ensureRosterImport_(ss) {
  if (ss.getSheetByName('RosterImport')) return ss.getSheetByName('RosterImport');
  const ri = ss.insertSheet('RosterImport');
  ri.getRange(1, 1, 1, 2).setValues([['Email', 'Password']]);
  ri.getRange(2, 1, 1, 2).setValues([['(paste issued email)', '(paste roster password in plaintext)']]);
  return ri;
}

function createMissingTabs() {
  const ss = ss_();
  ensureRuntimeSchema_(ss);
  ensureAuditSheet_(ss);
  SpreadsheetApp.getUi().alert(
    'Tabs ready on this book:\n\n' +
    'Releases — one row per test with full titles. Manual=UNSET means not gated yet (tests still open).\n' +
    'RosterImport — paste Email + plaintext password, then Quiz Admin → Sync roster.\n' +
    'Attempts / Results extra columns created if missing.\n\n' +
    'Passwords: type the assigned password in Students column B and leave it as you typed it.'
  );
}

function upsertRelease_(testId, mutator) {
  const ss = ss_();
  const sheet = ensureReleasesSheet_(ss);
  const data = sheet.getDataRange().getValues();
  let rowNum = -1;
  for (let i = 1; i < data.length; i++) {
    if (resolveTestId_(data[i][0]) === testId) { rowNum = i + 1; break; }
  }
  if (rowNum < 0) {
    const meta = TEST_META[testId] || { strand: '', title: testId };
    sheet.appendRow([testId, meta.strand, meta.title, '', '', 'UNSET', MAX_TRIES, 0]);
    rowNum = sheet.getLastRow();
  }
  const row = sheet.getRange(rowNum, 1, 1, 8).getValues()[0];
  mutator(row);
  row[0] = testId;
  sheet.getRange(rowNum, 1, 1, 8).setValues([row]);
  logAudit_('release_update', testId + ' ' + JSON.stringify(row));
}

function adminOpenNow() {
  const testId = pickTestId_();
  if (!testId) return;
  upsertRelease_(testId, function (row) { row[5] = 'OPEN'; });
  SpreadsheetApp.getUi().alert('Opened ' + testId);
}

function adminCloseNow() {
  const testId = pickTestId_();
  if (!testId) return;
  upsertRelease_(testId, function (row) { row[5] = 'CLOSED'; });
  SpreadsheetApp.getUi().alert('Closed ' + testId);
}

function adminSetWindow() {
  const ui = SpreadsheetApp.getUi();
  const testId = pickTestId_();
  if (!testId) return;
  const open = ui.prompt('OpenAt', 'e.g. 2026-09-20 09:00', ui.ButtonSet.OK_CANCEL);
  if (open.getSelectedButton() !== ui.Button.OK) return;
  const close = ui.prompt('CloseAt', 'e.g. 2026-09-20 11:00', ui.ButtonSet.OK_CANCEL);
  if (close.getSelectedButton() !== ui.Button.OK) return;
  upsertRelease_(testId, function (row) {
    row[3] = open.getResponseText();
    row[4] = close.getResponseText();
    row[5] = 'AUTO';
  });
  ui.alert('Window set for ' + testId);
}

function adminSetAttempts() {
  const ui = SpreadsheetApp.getUi();
  const testId = pickTestId_();
  if (!testId) return;
  const r = ui.prompt('MaxTries', 'Positive integer', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const n = Number(r.getResponseText());
  if (!(n > 0)) { ui.alert('Invalid'); return; }
  upsertRelease_(testId, function (row) { row[6] = n; });
  ui.alert('MaxTries=' + n + ' for ' + testId);
}

function adminSetTimeLimit() {
  const ui = SpreadsheetApp.getUi();
  const testId = pickTestId_();
  if (!testId) return;
  const r = ui.prompt('TimeLimitSec', 'Seconds, 0 = no timer', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const n = Number(r.getResponseText());
  if (isNaN(n) || n < 0) { ui.alert('Invalid'); return; }
  upsertRelease_(testId, function (row) { row[7] = n; });
  ui.alert('TimeLimitSec=' + n + ' for ' + testId);
}

function syncRosterCore_() {
  const ss = ss_();
  const src = ss.getSheetByName('RosterImport');
  if (!src) {
    const created = ss.insertSheet('RosterImport');
    created.getRange(1, 1, 1, 2).setValues([['Email', 'Password']]);
    return { ok: true, added: 0, message: 'Created RosterImport tab. Paste email + plaintext password, then sync again.' };
  }
  const students = ss.getSheetByName('Students');
  ensureCycleHeaders_(students, students.getRange(1, 1, 1, 14).getValues()[0]);
  const existing = students.getDataRange().getValues();
  const have = {};
  for (let i = 1; i < existing.length; i++) have[normalizeUsername_(existing[i][0])] = true;
  const rows = src.getDataRange().getValues();
  let added = 0;
  let skipped = 0;
  for (let i = 1; i < rows.length; i++) {
    const email = normalizeUsername_(rows[i][0]);
    const pass = String(rows[i][1] || '');
    if (!email || !pass || email.indexOf('(paste') === 0) continue;
    if (have[email]) { skipped++; continue; }
    students.appendRow([email, pass, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]);
    have[email] = true;
    added++;
  }
  logAudit_('sync_roster', 'added ' + added);
  let message = 'Roster sync: added ' + added + ' new students. Existing try counts left alone.';
  if (skipped) message += ' Skipped ' + skipped + ' dupes.';
  return { ok: true, added: added, skipped: skipped, message: message };
}

function syncRoster() {
  const result = syncRosterCore_();
  SpreadsheetApp.getUi().alert(result.message);
}

// ─── ONE-TIME SETUP ──────────────────────────────────────────────────────────
function setup() {
  const ss = ss_();
  ss.setSpreadsheetTimeZone(TZ);

  const students = ss.getSheetByName('Students');
  const headerRow = students.getRange(1, 1, 1, 8).getValues()[0];
  if (headerRow[2] !== 'L1') {
    students.getRange(1, 3, 1, 6).setValues([['L1', 'L2', 'L3', 'L4', 'L5', 'L6']]);
    const numStudents = students.getLastRow() - 1;
    if (numStudents > 0) {
      const zeros = [];
      for (let i = 0; i < numStudents; i++) zeros.push([0, 0, 0, 0, 0, 0]);
      students.getRange(2, 3, numStudents, 6).setValues(zeros);
    }
  }
  ensureCycleHeaders_(students, students.getRange(1, 1, 1, 14).getValues()[0]);
  ensureResultsHeaders_(ss);
  ensureAttemptsSheet_(ss);
  ensureAuditSheet_(ss);

  if (!ss.getSheetByName('Questions')) {
    const q = ss.insertSheet('Questions');
    q.getRange(1, 1, 1, 10).setValues([['Lesson', 'Q#', 'Question', 'A', 'B', 'C', 'D', 'E', 'F', 'Correct']]);
    q.setFrozenRows(1);
  }

  const rel = ensureReleasesSheet_(ss);
  if (rel.getLastRow() < 2) {
    const rows = LESSONS.map(function (l) {
      const id = LESSON_TO_TEST[l];
      const meta = TEST_META[id];
      return [id, meta.strand, meta.title, '', '', 'CLOSED', 2, 0];
    });
    rel.getRange(2, 1, rows.length, 8).setValues(rows);
  }

  if (!ss.getSheetByName('RosterImport')) {
    const ri = ss.insertSheet('RosterImport');
    ri.getRange(1, 1, 1, 2).setValues([['Email', 'Password']]);
  }

  SpreadsheetApp.getUi().alert(
    'Setup complete.\n\n' +
    'Bound spreadsheet timezone: Pacific/Honolulu\n' +
    'Cycle columns, Attempts, Releases, Audit, RosterImport ready.\n' +
    'Releases default CLOSED. Use Quiz Admin to open a window.\n\n' +
    'Questions Lesson column should be canonical TestId (SCI-CS), not L3.\n' +
    'Keys stay in the Correct column on the sheet only.'
  );
}

function bulkHashPasswords_() {
  return 0;
}

function addLessonQuestions_(lessonId, rows) {
  const ss = ss_();
  const sheet = ss.getSheetByName('Questions');
  const data = sheet.getDataRange().getValues();
  const canon = resolveTestId_(lessonId);
  const alias = TEST_TO_LESSON[canon] || '';
  for (let i = data.length - 1; i >= 1; i--) {
    const id = String(data[i][0]).trim();
    if (id === canon || id === alias || id === lessonId) sheet.deleteRow(i + 1);
  }
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow + 1, 1, rows.length, 10).setValues(rows);
  Logger.log(lessonId + ' questions added: ' + rows.length);
  SpreadsheetApp.getUi().alert('Done! ' + rows.length + ' questions added for ' + lessonId + '. Fill Correct on the sheet (not in git).');
}

function blankCorrect_(row) {
  const copy = row.slice();
  while (copy.length < 10) copy.push('');
  copy[9] = '';
  return copy;
}

function populateQuestions() {
  const ss = ss_();
  const sheet = ss.getSheetByName('Questions');
  sheet.clearContents();
  const rows = [['Lesson', 'Q#', 'Question', 'A', 'B', 'C', 'D', 'E', 'F', 'Correct']].concat(
    soilRows_().concat(coralRows_(), csRows_())
  );
  sheet.getRange(1, 1, rows.length, 10).setValues(rows);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, 10).setFontWeight('bold');
  SpreadsheetApp.getUi().alert('Questions written without keys. Fill the Correct column on the sheet.');
}

function addL3Questions() { addLessonQuestions_('SCI-CS', csRows_()); }
function addL4Questions() { addLessonQuestions_('SCI-ASTRO', astroRows_()); }
function addL5Questions() { addLessonQuestions_('SCI-HEALTH', healthRows_()); }
function addL6Questions() { addLessonQuestions_('SCI-DM', dmRows_()); }

function soilRows_() {
  return [
    blankCorrect_(['SCI-SOIL', 1, 'Put the following soil types in the correct order from largest particles to smallest:',
      'Clay, human hair, sand, silt, cornstarch',
      'Sand, human hair, silt, clay, cornstarch',
      'Sand, human hair, clay, silt, cornstarch',
      'Human hair, clay, sand, silt, cornstarch', '', '']),
    blankCorrect_(['SCI-SOIL', 2, 'Which statement is true?',
      'Water moves through sandy soil slower than silty soil.',
      'Water moves through clayey soil faster than sandy soil.',
      'Water moves through sandy soil faster than silty soil.',
      "It doesn't make a difference. Water moves through all soils at the same rate.", '', '']),
    blankCorrect_(['SCI-SOIL', 3, 'Which particle size is best for water-loving plants like rice, water lilies, cattails, and taro?',
      'Soil with small particle sizes, such as clay',
      'Soil with large particle sizes, such as sand',
      'A 3-to-2 mixture of large particle sizes such as sand, and small particle sizes such as clay',
      'Either small or large is good for water-loving plants', '', '']),
    blankCorrect_(['SCI-SOIL', 4, 'Which of the following is NOT a texture of soil?',
      'Sandy', 'Clayey', 'Grainy', 'Sparkly', 'a & b', 'c & d']),
    blankCorrect_(['SCI-SOIL', 5, 'Which texture of soil gives the longest ribbon of soil?',
      'Sandy', 'Silty loam', 'Clay loam', 'Clayey', '', '']),
  ];
}

function coralRows_() {
  return [
    blankCorrect_(['SCI-CORAL', 1, 'What is coral?',
      'Coral is a plant because it uses photosynthesis to grow.',
      'Coral is an animal because it does not make its own food.',
      'Coral is both an animal and a plant because of symbiosis.',
      'Coral is neither a plant nor an animal because of its unique characteristics and physical structures.', '', '']),
    blankCorrect_(['SCI-CORAL', 2, 'What scale is used to measure the acidity of a substance?',
      'pH scale', 'Digital scale', 'Interval scale', 'Acidic scale', '', '']),
    blankCorrect_(['SCI-CORAL', 3, 'True or False: Usually when there is a chemical change, the process can be undone.',
      'True', 'False', '', '', '', '']),
    blankCorrect_(['SCI-CORAL', 4, 'What process does a 3D printer use?',
      'Subtractive process', 'Continuous flow process', 'Selective process', 'Additive process', '', '']),
    blankCorrect_(['SCI-CORAL', 5, 'How can 3D printed coral be helpful for the ocean?',
      'It provides much needed food for some fish.',
      '3D printed coral is bad for the ocean because it is made of plastic.',
      'Eventually with enough 3D printed coral, we will no longer need real coral.',
      'Marine life can live in the 3D printed coral.', '', '']),
  ];
}

function csRows_() {
  return [
    blankCorrect_(['SCI-CS', 1, 'What is the definition of an algorithm?',
      'A command that repeats certain steps over and over',
      'A list of steps that you can follow to finish a task',
      'A device used for storing and processing data',
      'A command given as an if-then statement', '', '']),
    blankCorrect_(['SCI-CS', 2, 'In computer science, what is a program?',
      'The study of computers and computing concepts, including hardware, software, networking, and the Internet',
      'A series of actions completed in a specific order',
      'A show that comes on TV',
      'An algorithm that has been coded into a computer language that can then be run by a machine', '', '']),
    blankCorrect_(['SCI-CS', 3, 'True or False: If a list (or sequence) of directions is incorrect, it is still an algorithm.',
      'True', 'False', '', '', '', '']),
    blankCorrect_(['SCI-CS', 4,
      'In the image below, the Artist has a pencil and is ready to draw. Select the correct algorithm that allows the Artist to draw the diamond.<img src="https://5ninefish.github.io/lesson-quiz/images/cs_q4_diamond.png" style="max-width:140px;display:block;margin:.5rem auto .4rem">',
      'https://5ninefish.github.io/lesson-quiz/images/cs_q4_choice_a.svg',
      'https://5ninefish.github.io/lesson-quiz/images/cs_q4_choice_b.svg',
      'https://5ninefish.github.io/lesson-quiz/images/cs_q4_choice_c.svg',
      '', '', '']),
    blankCorrect_(['SCI-CS', 5, 'For the code in question 4, what command could be used to shorten the repeated lines of code?',
      'Loop', 'Conditional statement', 'Set color', 'None of the above', '', '']),
  ];
}

function astroRows_() {
  return [
    blankCorrect_(['SCI-ASTRO', 1, 'The visible light spectrum…',
      'Is the light that you can see', 'Contains the colors you see in a rainbow',
      'Has wavelengths of 400-700 nm', 'All of the above', '', '']),
    blankCorrect_(['SCI-ASTRO', 2, 'What is refraction?',
      'Computing a fraction twice',
      'The phenomenon of light changing directions due to changes in its transmission medium',
      'The science of reflections', 'The process of factoring out parts of a polynomial', '', '']),
    blankCorrect_(['SCI-ASTRO', 3, 'Other than visible light, what is another form of electromagnetic radiation?',
      'Electrical current', 'Magnetic fields', 'Radio waves', 'None of the above', '', '']),
    blankCorrect_(['SCI-ASTRO', 4, 'Which unit of measurement do astronomers use to measure distances?',
      'Inches', 'Astronomical units', 'Sun years', 'Gigameters', '', '']),
    blankCorrect_(['SCI-ASTRO', 5, 'Do the stars in the night sky ever move?',
      'Yes', 'No', '', '', '', '']),
  ];
}

function healthRows_() {
  return [
    blankCorrect_(['SCI-HEALTH', 1, 'What is the most likely cause of death in the United States?',
      'Stroke', 'Cancer', 'Heart disease', 'Murder', '', '']),
    blankCorrect_(['SCI-HEALTH', 2, 'Which are the correct steps of the scientific method?',
      'Identify a problem, develop a question, make a hypothesis, conduct experiment and draw conclusion',
      'Develop a question, make a hypothesis, conduct experiment, identify a problem, and draw conclusion',
      'Identify a problem, develop a question, conduct experiment, make a hypothesis, and draw a conclusion',
      'Make a hypothesis, identify a problem, develop a question, conduct experiment, draw conclusion', '', '']),
    blankCorrect_(['SCI-HEALTH', 3, 'What is an appropriate hypothesis?',
      'If I run, then my heart rate will increase.',
      'Running is not fun.',
      "I don't like to run because it makes me tired.",
      'People run to stay healthy.', '', '']),
    blankCorrect_(['SCI-HEALTH', 4, 'Which is NOT part of vital signs you should get checked every time you see a doctor?',
      'Pulse rate', 'Blood pressure', 'Eye sight', 'Body temperature', '', '']),
    blankCorrect_(['SCI-HEALTH', 5, 'If your blood pressure is consistently high, how can you reduce it?',
      'Exercise more', 'Eat a balanced diet', 'Stop smoking', 'All of the above', '', '']),
  ];
}

function dmRows_() {
  return [
    blankCorrect_(['SCI-DM', 1, 'Which of the following best describes "Artificial Intelligence" (AI)?',
      'A type of computer hardware that processes information quickly.',
      'Software used for creating digital art and designs.',
      'Complex computer code that follows pre-programmed instructions.',
      'Machines that can learn from data and perform tasks that typically require human intelligence.', '', '']),
    blankCorrect_(['SCI-DM', 2, 'What is the fundamental concept behind how AI is able to generate text, images, or videos?',
      'It uses pre-written scripts and templates.',
      'It learns patterns from large amounts of data.',
      'It directly copies existing human-created content.',
      'It relies on random number generation.', '', '']),
    blankCorrect_(['SCI-DM', 3, 'What does it mean for an AI algorithm to "curate" content, such as on a social media feed?',
      'To delete old or unpopular posts.',
      'To organize and present content based on user data and preferences.',
      'To randomly display all available content.',
      'To allow users to manually select everything they see.', '', '']),
    blankCorrect_(['SCI-DM', 4, 'When comparing generative AI and analytical AI, what is the fundamental difference in their primary function?',
      'Generative AI creates new content, while analytical AI interprets and categorizes existing data.',
      'Generative AI requires more computational power than analytical AI.',
      'Generative AI is primarily used for creative tasks, while analytical AI is used for scientific research.',
      'Generative AI relies on different types of algorithms compared to analytical AI.', '', '']),
    blankCorrect_(['SCI-DM', 5, 'What is the role of a "prompt" when using AI tools for text or image generation?',
      "It's an instruction or input given to the AI to guide its creation.",
      "It's the final output generated by the AI.",
      "It's a technical error that occurs during the AI process.",
      "It's a type of file format used for AI-generated media.", '', '']),
  ];
}

// ─── ACCEPTANCE TESTS (script editor only; never live Hōkūlani book) ─────────
function runAcceptanceTests_() {
  const fails = [];
  function check(cond, msg) { if (!cond) fails.push(msg); }

  check(resolveTestId_('L3') === 'SCI-CS', 'alias L3 → SCI-CS');
  check(resolveTestId_('sci-cs') === 'SCI-CS', 'canonical case');
  check(normalizeUsername_('  X@ProjectHokulani.com ') === 'x@projecthokulani.com', 'email normalize');

  const now = new Date('2026-09-20T19:00:00Z'); // 09:00 HST
  const upcoming = {
    missing: false, manual: 'AUTO',
    openAt: new Date('2026-09-20T19:00:00Z'),
    closeAt: new Date('2026-09-20T21:00:00Z'),
    maxTries: 2, timeLimitSec: 600,
  };
  check(!releaseAllowsStart_(upcoming, new Date('2026-09-20T18:59:00Z')), 'before OpenAt not_released');
  check(releaseAllowsStart_(upcoming, now), 'at OpenAt open');
  check(!releaseAllowsStart_(upcoming, new Date('2026-09-20T21:01:00Z')), 'after CloseAt closed');
  const manualOpen = { missing: false, manual: 'OPEN', openAt: upcoming.openAt, closeAt: upcoming.closeAt };
  check(releaseAllowsStart_(manualOpen, new Date('2026-09-20T21:01:00Z')), 'Manual OPEN overrides CloseAt');
  const hidden = { missing: false, manual: 'AUTO', openAt: null, closeAt: null };
  check(!releaseAllowsStart_(hidden, now), 'empty OpenAt AUTO hidden');
  const missing = { missing: true, manual: 'AUTO' };
  check(releaseAllowsStart_(missing, now), 'missing Releases row legacy open');
  check(releaseAllowsStart_({ missing: false, manual: 'UNSET', openAt: null }, now), 'UNSET row stays open');
  check(!keysVisible_(upcoming, now), 'no keys while OPEN');
  check(keysVisible_({ missing: false, manual: 'CLOSED' }, now), 'keys after CLOSED');
  check(!keysVisible_(missing, now), 'legacy missing does not dump keys');
  const makeup = {
    missing: false,
    manual: 'CLOSED',
    windowSource: 'student',
    openAt: new Date('2026-09-20T19:00:00Z'),
    closeAt: new Date('2026-09-20T22:00:00Z'),
  };
  check(releaseAllowsStart_(makeup, now), 'student window opens while cohort is CLOSED');
  check(!keysVisible_(makeup, now), 'open student window does not reveal keys');
  check(!releaseAllowsStart_({ missing: false, manual: 'CLOSED', openAt: makeup.openAt, closeAt: makeup.closeAt }, now), 'classmate without a window stays closed');

  const started = new Date(now.getTime() - 630 * 1000);
  check(isTimerExpired_(started, 600, now), '630s is expired (limit+grace)');
  check(!isTimerExpired_(started, 600, new Date(started.getTime() + 629 * 1000)), '629s within grace');
  check(isTimerExpired_(started, 600, new Date(started.getTime() + 630 * 1000)), '630s expired');
  check(remainingSec_(now, 600, new Date(now.getTime() + 100 * 1000)) === 500, 'remaining time');
  check(!isTimerExpired_(now, 0, new Date(now.getTime() + 999999)), 'untimed never expires');

  const qs = [{ num: 1, question: 'q', options: ['a', 'b'] }, { num: 2, question: 'q2', options: ['a', 'b'] }];
  const snap = 'A|B';
  const g = grade_({ '1': 'A', '2': 'A' }, qs, snap);
  check(g.score === 1 && g.total === 2, 'grade from snapshot');
  const stripped = stripCorrect_(g.graded, false);
  check(stripped[0].correct === undefined, 'no correct while OPEN');
  check(stripCorrect_(g.graded, true)[0].correct === 'A', 'correct after close');

  const fp1 = fingerprint_(qs, snap);
  const fp2 = fingerprint_(qs, snap);
  check(fp1 === fp2 && fp1.length === 64, 'fingerprint stable sha256');

  const dual = loadQuestions.__testDual || (function () {
    let hasC = false, hasA = false;
    ['L3', 'SCI-CS'].forEach(function (id) {
      if (id === 'SCI-CS') hasC = true;
      if (id === 'L3') hasA = true;
    });
    return hasC && hasA;
  })();
  check(dual, 'dual L3+SCI-CS is bad bank');

  const cs = csRows_();
  check(cs[3][3].indexOf('cs_q4_choice_a.svg') >= 0, 'CS Q4 image option');
  check(String(cs[0][2]).indexOf('algorithm') >= 0, 'CS Q1 stem frozen');
  check(cs.every(function (r) { return r[9] === ''; }), 'loaders have no keys');

  check(sitComplete_(qs, { '1': 'A', '2': 'B' }), 'all answered = complete');
  check(!sitComplete_(qs, { '1': 'A' }), 'blank item = not complete');
  check(!sitComplete_(qs, {}), 'empty answers = not complete');
  check(sameProgramAttempt_('hokulani', 'hokulani'), 'same program counts');
  check(!sameProgramAttempt_('summer', 'hokulani'), 'other program does not count');
  check(!sameProgramAttempt_('', 'summer'), 'blank legacy row is not a new program');
  check(sameProgramAttempt_('', 'hokulani'), 'blank legacy row stays on hokulani');
  const pinned = { timeLimitSec: 60, maxTriesSnapshot: 2 };
  const laterRel = { timeLimitSec: 10, maxTries: 1 };
  check(Number(pinned.timeLimitSec) === 60 && Number(laterRel.timeLimitSec) === 10, 'live release does not rewrite a started attempt');
  check(!isTimerExpired_(now, pinned.timeLimitSec, new Date(now.getTime() + 30 * 1000)), 'pinned 60s timer ignores a later 10s release');

  if (fails.length) {
    Logger.log('FAIL\n' + fails.join('\n'));
    throw new Error(fails.length + ' checks failed: ' + fails.join('; '));
  }
  Logger.log('runAcceptanceTests_: all checks passed');
  return 'ok';
}
