import { staffShells } from "./course.mjs";

/** Instructor exam preview. The query string never authorizes this read. */

export const TOKEN_KEY = "hokulani-staff-preview-token";
export const ACTOR_KEY = "hokulani-staff-actor";
const PROGRAM_ID = "tier-2-spring-2027";
const SHEET_ID = "1wFjzB6PgjhZjHWBcgLLVOa1TtBvaEDqoV8PGFYoX3EI";
const RANGE = "ExamPreview!A:I";
const KEY_RANGE = "ExamKeys!A:C";
const UNSCORED = {
  "COL-PAY": "Ways to Pay has no verified staff key.",
  "COL-CAREER": "STEM Careers has no verified staff key.",
};

export function unscoredTest(testId) {
  return !!UNSCORED[String(testId || "").trim().toUpperCase()];
}

export function unscoredReason(testId) {
  return UNSCORED[String(testId || "").trim().toUpperCase()] || "";
}

export function readToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || "";
  } catch (e) {
    return "";
  }
}

export function writeToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch (e) {}
}

export function questionsFromValues(values, testId) {
  const want = String(testId || "").trim().toUpperCase();
  const rows = values || [];
  if (!want || !rows.length) return [];
  const header = (rows[0] || []).map((cell) => String(cell || "").trim().toLowerCase());
  const headered = header.indexOf("lesson") >= 0 && header.indexOf("question") >= 0;
  const start = headered ? 1 : 0;
  const lessonCol = headered ? header.indexOf("lesson") : 0;
  const numCol = headered && header.indexOf("q#") >= 0 ? header.indexOf("q#") : 1;
  const promptCol = headered ? header.indexOf("question") : 2;
  const optionCols = ["a", "b", "c", "d", "e", "f"].map((letter) => header.indexOf(letter)).filter((index) => index >= 0);
  const questions = [];
  for (let i = start; i < rows.length; i++) {
    const row = rows[i] || [];
    if (String(row[lessonCol] || "").trim().toUpperCase() !== want) continue;
    const options = [];
    const cols = optionCols.length ? optionCols : [3, 4, 5, 6, 7, 8];
    for (const index of cols) {
      const choice = String(row[index] || "").trim();
      if (choice) options.push(choice);
    }
    questions.push({
      number: String(row[numCol] || questions.length + 1).trim(),
      prompt: String(row[promptCol] || "").trim(),
      options,
    });
  }
  return questions;
}

export function lettersFromKeyRows(values, testId) {
  const want = String(testId || "").trim().toUpperCase();
  const rows = values || [];
  const letters = {};
  if (!want || !rows.length) return { verified: false, letters };
  const header = (rows[0] || []).map((cell) => String(cell || "").trim().toLowerCase());
  const headered = header.indexOf("testid") >= 0 && header.indexOf("letter") >= 0;
  const start = headered ? 1 : 0;
  const testCol = headered ? header.indexOf("testid") : 0;
  const numCol = headered ? header.indexOf("q") : 1;
  const letterCol = headered ? header.indexOf("letter") : 2;
  for (let i = start; i < rows.length; i++) {
    const row = rows[i] || [];
    if (String(row[testCol] || "").trim().toUpperCase() !== want) continue;
    const letter = String(row[letterCol] || "").trim().toUpperCase();
    const number = String(row[numCol] || "").trim();
    if (!number || !/^[A-F]$/.test(letter)) continue;
    letters[number] = letter;
  }
  return { verified: Object.keys(letters).length > 0, letters };
}

export async function fetchExam(token, testId) {
  if (!token) return { ok: false, error: "sign_in", questions: [] };
  const url = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + "/values/" + encodeURIComponent(RANGE);
  const res = await fetch(url, { headers: { Authorization: "Bearer " + token } });
  if (!res.ok) return { ok: false, error: "not_allowed", questions: [] };
  const data = await res.json();
  return { ok: true, questions: questionsFromValues(data.values || [], testId) };
}

export async function fetchStaffKey(token, testId) {
  const reason = unscoredReason(testId);
  if (reason) return { ok: true, verified: false, letters: {}, reason };
  if (!token) return { ok: false, error: "sign_in", verified: false, letters: {}, reason: "" };
  const url = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + "/values/" + encodeURIComponent(KEY_RANGE);
  const res = await fetch(url, { headers: { Authorization: "Bearer " + token } });
  if (!res.ok) return { ok: false, error: "not_allowed", verified: false, letters: {}, reason: "The staff key could not be read. Correct answers are not marked." };
  const data = await res.json();
  const parsed = lettersFromKeyRows(data.values || [], testId);
  return {
    ok: true,
    verified: parsed.verified,
    letters: parsed.letters,
    reason: parsed.verified ? "" : "No verified staff key for this form. Correct answers are not marked.",
  };
}

export function actorId() {
  try {
    let id = sessionStorage.getItem(ACTOR_KEY) || "";
    if (!id) {
      id = "staff-" + Math.random().toString(36).slice(2, 10);
      sessionStorage.setItem(ACTOR_KEY, id);
    }
    return id;
  } catch (e) {
    return "staff";
  }
}

async function sheetValues(token, range) {
  const url = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + "/values/" + encodeURIComponent(range);
  const res = await fetch(url, { headers: { Authorization: "Bearer " + token } });
  if (res.status === 400) return [];
  if (!res.ok) throw new Error(String(res.status));
  const data = await res.json();
  return data.values || [];
}

function phaseCard(testId, phase, submitted) {
  if (!testId) return { linked: false, testId: "", phase: phase, state: "no_assessment", tries: 0, maxTries: 0, submitted: false };
  return {
    linked: true,
    testId: testId,
    phase: phase,
    state: submitted ? "done" : "open",
    tries: submitted ? 1 : 0,
    maxTries: 2,
    submitted: submitted,
    programId: PROGRAM_ID,
  };
}

export async function loadContract(token) {
  if (!token) return { ok: false, error: "sign_in" };
  let practiceRows;
  try {
    practiceRows = await sheetValues(token, "StaffPractice!A:G");
  } catch (e) {
    return { ok: false, error: "not_allowed" };
  }
  const actor = actorId();
  const practice = {};
  const practiceTopics = [];
  practiceRows.slice(1).forEach(function (row) {
    if (row[0] !== actor || row[1] !== PROGRAM_ID) return;
    practice[row[2] + "|" + row[3]] = row[4] || "";
    if (row[2] === "topic") {
      const parts = String(row[3] || "").split("|");
      const status = row[4] || "";
      const rank = { met: 3, support: 2, place: 1 };
      const previous = practiceTopics.filter(function (item) {
        return item.lessonId === (parts[1] || "") && item.topicId === (parts[2] || "");
      })[0];
      if (previous && (rank[previous.status] || 0) >= (rank[status] || 0)) return;
      if (previous) previous.status = status;
      else practiceTopics.push({ lessonId: parts[1] || "", topicId: parts[2] || "", status: status });
    }
  });
  const lessons = staffShells().filter(function (item) { return item.lessonId; }).map(function (item) {
    const topics = [];
    let done = 0;
    for (let n = 0; n < item.topicCount; n++) {
      const id = "topic-" + (n + 1);
      const status = practice["topic|" + item.lessonId + "|" + id] || "";
      if (status === "met") done += 1;
      topics.push({ id: id, title: "Topic " + (n + 1), status: status });
    }
    const preDone = practice["exam|" + item.assessmentId + "|PRE"] === "submitted";
    const postDone = practice["exam|" + item.assessmentId + "|POST"] === "submitted";
    return {
      lessonId: item.lessonId,
      title: item.title,
      url: item.url,
      availability: item.url ? "open" : "unbuilt",
      requirePre: false,
      pre: phaseCard(item.assessmentId, "PRE", preDone),
      post: phaseCard(item.assessmentId, "POST", postDone),
      progress: { done: done, total: item.topicCount },
      topics: topics,
      programId: PROGRAM_ID,
    };
  });
  const tests = [];
  staffShells().forEach(function (item) {
    if (!item.assessmentId) return;
    ["PRE", "POST"].forEach(function (phase) {
      const submitted = practice["exam|" + item.assessmentId + "|" + phase] === "submitted";
      tests.push({
        testId: item.assessmentId,
        lesson: item.assessmentId,
        phase: phase,
        title: item.title,
        state: submitted ? "done" : "open",
        tries: submitted ? 1 : 0,
        maxTries: 2,
        submitted: submitted,
        programId: PROGRAM_ID,
        openAt: "",
        closeAt: "",
      });
    });
  });
  return { ok: true, programId: PROGRAM_ID, programName: "Tier 2 Spring 2027", lessons: lessons, tests: tests, practiceTopics: practiceTopics };
}

export async function lessonState(token, lessonId, topicIds) {
  const contract = await loadContract(token);
  if (!contract.ok) return { ok: false };
  const saved = {};
  (contract.practiceTopics || []).forEach(function (row) {
    if (row.lessonId === lessonId) saved[row.topicId] = row.status;
  });
  const topics = (topicIds || []).map(function (id) {
    return { id: id, status: saved[id] || "" };
  });
  const done = topics.filter(function (topic) { return topic.status === "met"; }).length;
  return {
    ok: true,
    lessons: [{
      lessonId: lessonId,
      topics: topics,
      progress: { done: done, total: topics.length, resumeTopic: topics[0] ? topics[0].id : "" },
    }],
  };
}

export async function saveExam(token, testId, phase, answers) {
  if (!token) return { ok: false };
  const submission = actorId() + "-" + testId + "-" + phase + "-" + Date.now();
  const rows = Object.keys(answers || {}).map(function (num) {
    return [actorId(), testId, phase, String(num), String(answers[num] || "")];
  });
  if (!rows.length) return { ok: false };
  // Columns A–E only. Column F is the sheet formula that scores against ExamKeys.
  // Writing F from the browser would erase that formula and would pull the key onto the page.
  const url = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + "/values/" + encodeURIComponent("StaffInbox!A:E") + ":append?valueInputOption=RAW";
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ values: rows }),
  });
  if (!res.ok) return { ok: false };
  const body = await res.json();
  const range = (body.updates && body.updates.updatedRange) || "";
  const match = String(range).match(/!A(\d+):E(\d+)/);
  if (!match) return { ok: false };
  const start = Number(match[1]);
  const end = Number(match[2]);
  const marks = [];
  for (let row = start; row <= end; row++) marks.push([submission]);
  const write = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + "/values/" + encodeURIComponent("StaffInbox!G" + start + ":G" + end) + "?valueInputOption=RAW";
  const tagged = await fetch(write, {
    method: "PUT",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ values: marks }),
  });
  if (!tagged.ok) return { ok: false };
  const marked = await savePractice(token, "exam", "exam|" + testId + "|" + phase, "submitted", submission);
  return { ok: marked.ok, submission: submission };
}

export async function savePractice(token, kind, key, status, payload) {
  if (!token) return { ok: false };
  const row = [actorId(), PROGRAM_ID, kind, key, status, payload || "", new Date().toISOString()];
  const url = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + "/values/" + encodeURIComponent("StaffPractice!A:G") + ":append?valueInputOption=RAW";
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [row] }),
  });
  if (res.status === 400) {
    const created = await fetch("https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + ":batchUpdate", {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({ requests: [{ addSheet: { properties: { title: "StaffPractice" } } }] }),
    });
    if (!created.ok && created.status !== 400) return { ok: false };
    const again = await fetch(url, {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({ values: [["Actor", "ProgramId", "Kind", "Key", "Status", "Payload", "UpdatedAt"], row] }),
    });
    return { ok: again.ok };
  }
  return { ok: res.ok };
}

export function renderExam(parent, phase, title, questions, key) {
  const verified = !!(key && key.verified);
  const letters = (key && key.letters) || {};
  const heading = document.createElement("h1");
  heading.textContent = phase + " · " + title;
  parent.appendChild(heading);
  const note = document.createElement("p");
  note.textContent = "Staff preview. This does not start an attempt or submit answers.";
  parent.appendChild(note);
  const keyNote = document.createElement("p");
  if (verified) keyNote.textContent = "The correct choice is marked from the staff key.";
  else keyNote.textContent = (key && key.reason) || "No verified staff key for this form. Correct answers are not marked.";
  parent.appendChild(keyNote);
  if (!questions.length) {
    const empty = document.createElement("p");
    empty.textContent = "No items were returned for this assessment.";
    parent.appendChild(empty);
    return;
  }
  questions.forEach(function (question, index) {
    const block = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = (index + 1) + ". " + question.prompt;
    block.appendChild(legend);
    const marked = verified ? letters[String(question.number || index + 1)] : "";
    (question.options || []).forEach(function (option, choiceIndex) {
      const line = document.createElement("p");
      const letter = "ABCDEF"[choiceIndex] || "";
      if (marked && letter === marked) {
        const strong = document.createElement("strong");
        strong.textContent = option;
        line.appendChild(strong);
        line.appendChild(document.createTextNode(" Correct answer"));
      } else {
        line.textContent = option;
      }
      block.appendChild(line);
    });
    parent.appendChild(block);
  });
}
