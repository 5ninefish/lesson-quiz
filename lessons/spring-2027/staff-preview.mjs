/** Instructor exam preview. The query string never authorizes this read. */

export const TOKEN_KEY = "hokulani-staff-preview-token";
const SHEET_ID = "1wFjzB6PgjhZjHWBcgLLVOa1TtBvaEDqoV8PGFYoX3EI";
const RANGE = "ExamPreview!A:G";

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
    questions.push({ prompt: String(row[promptCol] || "").trim(), options });
  }
  return questions;
}

export async function fetchExam(token, testId) {
  if (!token) return { ok: false, error: "sign_in", questions: [] };
  const url = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID + "/values/" + encodeURIComponent(RANGE);
  const res = await fetch(url, { headers: { Authorization: "Bearer " + token } });
  if (!res.ok) return { ok: false, error: "not_allowed", questions: [] };
  const data = await res.json();
  return { ok: true, questions: questionsFromValues(data.values || [], testId) };
}

export function renderExam(parent, phase, title, questions) {
  const heading = document.createElement("h1");
  heading.textContent = phase + " · " + title;
  parent.appendChild(heading);
  const note = document.createElement("p");
  note.textContent = "Read-only staff preview. This does not start an attempt or submit answers. The answer key is not on this page.";
  parent.appendChild(note);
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
    (question.options || []).forEach(function (option) {
      const line = document.createElement("p");
      line.textContent = option;
      block.appendChild(line);
    });
    parent.appendChild(block);
  });
}
