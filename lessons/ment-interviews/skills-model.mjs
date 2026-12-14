// Interview Skills practice. Fictional crews only. No staff assessment items or keys.
// Stage ids line up with the existing Interviews topic ids so earlier work stays addressable.

export const LIMIT_MINUTES = [45, 50, 60];
export const DEFAULT_LIMIT = 50;

export const TOPIC_IDS = {
  attempt: "impression",
  compare: "questions",
  storyboard: "star",
  revise: "practice",
  followup: "feedback",
  close: "wrap",
};

export const ROLES = [
  {
    id: "garden",
    title: "School garden crew",
    body: "The team checks weather and materials before outdoor work. Interns share tools, tell teammates when plans change, and record what got done.",
    skill: "Staying useful when the day changes.",
    caption: "Garden crew: weather, shared tools, and a record of what got done.",
  },
  {
    id: "library",
    title: "Library volunteer team",
    body: "The team sets up a reading event, directs visitors and keeps the supply cart stocked.",
    skill: "Noticing what needs attention and communicating it.",
    caption: "Library team: visitors, a reading event, and a stocked supply cart.",
  },
  {
    id: "event",
    title: "Student event crew",
    body: "The team checks signs, supplies and room assignments before visitors arrive.",
    skill: "Stepping in when a teammate is busy.",
    caption: "Event crew: signs, supplies, and room assignments before visitors arrive.",
  },
];

export const ANSWER_A = {
  id: "a",
  lines: [
    { id: "a1", text: "Our garden activity got rained out." },
    { id: "a2", text: "We all helped, found something else to do, and it went well." },
  ],
};

export const ANSWER_B = {
  id: "b",
  lines: [
    { id: "b1", text: "Rain closed the garden before our volunteer shift." },
    { id: "b2", text: "I needed to help the group set up indoors." },
    { id: "b3", text: "I checked the supply cart, found 12 seed trays and asked a teammate to put labels on them while I set up the tables." },
    { id: "b4", text: "We had 12 kits ready before the group arrived." },
  ],
};

export const ACTION_LINE_ID = "b3";
export const RESULT_LINE_ID = "b4";

export const FEEDBACK = "In Answer B, “I checked the supply cart … asked a teammate … set up the tables” shows the speaker's action. “12 kits ready before the group arrived” gives a concrete result. A result can be an observation, a product, or what someone confirmed. Students should use numbers only if they know them.";

export const CHECKS = [
  { id: "situation", prompt: "Could a listener picture the situation?" },
  { id: "task", prompt: "Can they tell what needed to happen?" },
  { id: "action", prompt: "Can they name an action you personally took?" },
  { id: "result", prompt: "Can they tell what changed afterward?" },
];

export const SUPPLIED_CASE = {
  situation: "Rain closed the school garden before the volunteer shift.",
  task: "The group still needed an indoor setup before visitors arrived.",
  action: "I checked the supply cart, found 12 seed trays and asked a teammate to put labels on them while I set up the tables.",
  result: "We had 12 kits ready before the group arrived.",
};

export const FOLLOWUPS = [
  {
    id: "first-change",
    prompt: "What did you do when the plan first changed?",
    guide: "Guide the answer toward a specific example.",
    approaches: [
      { id: "specific", label: "Name the first thing you did when the plan changed." },
      { id: "whole-day", label: "Describe the whole day without a first action." },
    ],
    fit: "specific",
  },
  {
    id: "teammate",
    prompt: "What did your teammate contribute?",
    guide: "Guide the answer toward credit to teammates.",
    approaches: [
      { id: "credit", label: "Name what your teammate did." },
      { id: "solo", label: "Say you did the work alone." },
    ],
    fit: "credit",
  },
  {
    id: "next-time",
    prompt: "What would you do differently next time?",
    guide: "Guide the answer toward a concrete next step.",
    approaches: [
      { id: "step", label: "Name one concrete next step, such as checking a backup location." },
      { id: "harder", label: "Say you would try harder, without a step." },
    ],
    fit: "step",
  },
];

export const TRANSCRIPT = [
  { start: "0:00", end: "0:15", spoken: "A fictional interviewer asks about a time a plan changed. Answer A is on screen. What can you tell the person actually did?", caption: "Interviewer asks about a changed plan. Answer A is on screen." },
  { start: "0:15", end: "0:45", spoken: "Answer B plays with a fictional school garden, indoors and outdoors. The picture shows the inventory and labeling jobs. No real student is shown.", caption: "Answer B. Fictional garden, indoors and outdoors, with inventory and labels." },
  { start: "0:45", end: "1:20", spoken: "Four frames are labeled Situation, Task, Action and Result. The action and the result each have a label and a visual mark.", caption: "Situation, Task, Action, Result. Action and result are marked." },
  { start: "1:20", end: "1:45", spoken: "One follow-up: What would you do differently next time? A short response is about checking for a backup location before the shift.", caption: "Follow-up: check for a backup location before the shift." },
  { start: "1:45", end: "2:00", spoken: "Pick a time your plan changed. What did you do? What evidence tells you it helped? Go to the storyboard.", caption: "Prompt: what did you do, and what evidence says it helped?" },
];

export const STAGES = [
  { id: "attempt", minutes: 5, title: "First answer", topicId: "impression" },
  { id: "compare", minutes: 8, title: "Two versions", topicId: "questions" },
  { id: "storyboard", minutes: 10, title: "Storyboard", topicId: "star" },
  { id: "revise", minutes: 12, title: "Practice and revise", topicId: "practice" },
  { id: "followup", minutes: 10, title: "Follow-up", topicId: "feedback" },
  { id: "close", minutes: 5, title: "Compare and keep", topicId: "wrap" },
];

export function roleArt(id) {
  const role = ROLES.find(function (item) { return item.id === id; });
  if (!role) return "";
  const scenes = {
    garden: '<path d="M20 70c20-30 50-30 70 0" fill="none" stroke="#3d6b8a" stroke-width="4"/><circle cx="40" cy="40" r="8" fill="#d7e6f2"/><rect x="70" y="62" width="28" height="10" fill="#c4a574"/><rect x="100" y="58" width="18" height="14" fill="#6e8b4f"/>',
    library: '<rect x="24" y="30" width="14" height="40" fill="#1d4e89"/><rect x="42" y="24" width="14" height="46" fill="#0e6b6b"/><rect x="60" y="34" width="14" height="36" fill="#8a5a12"/><rect x="90" y="58" width="36" height="16" rx="3" fill="#c4a574"/>',
    event: '<rect x="30" y="28" width="40" height="28" fill="#f4e1b5" stroke="#14343a"/><path d="M50 28v-10" stroke="#14343a" stroke-width="3"/><rect x="88" y="40" width="30" height="24" fill="#d7efef" stroke="#0e6b6b"/>',
  };
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" role="img" aria-labelledby="cap-' + role.id + '"><title>' + escapeXml(role.title) + '</title><rect width="160" height="100" fill="#f7f3ea"/>' + scenes[role.id] + '<text id="cap-' + role.id + '" x="8" y="94" font-size="8" fill="#14343a">' + escapeXml(role.caption) + '</text></svg>';
}

export function transcriptVtt(cues) {
  const lines = ["WEBVTT", ""];
  (cues || TRANSCRIPT).forEach(function (cue, index) {
    lines.push(String(index + 1));
    lines.push(cue.start + ".000 --> " + cue.end + ".000");
    lines.push(cue.caption);
    lines.push("");
  });
  return lines.join("\n");
}

export function blankLab(limitMin) {
  const limit = LIMIT_MINUTES.indexOf(limitMin) >= 0 ? limitMin : DEFAULT_LIMIT;
  return { limitMin: limit, startedAt: null, locked: false, active: "attempt", stages: {} };
}

export function startClock(state, nowMs) {
  if (state.startedAt) return state;
  return Object.assign({}, state, { startedAt: nowMs, locked: false });
}

export function remainingMs(state, nowMs) {
  if (!state.startedAt) return state.limitMin * 60 * 1000;
  return state.startedAt + state.limitMin * 60 * 1000 - nowMs;
}

export function tick(state, nowMs) {
  if (!state.startedAt || state.locked) return state;
  if (remainingMs(state, nowMs) <= 0) return Object.assign({}, state, { locked: true });
  return state;
}

function sentence(value) {
  const text = String(value || "").trim().replace(/\s+/g, " ");
  if (text.length < 12) return "";
  return text;
}

function checksComplete(bag) {
  if (!bag) return false;
  return CHECKS.every(function (check) { return typeof bag[check.id] === "boolean"; });
}

export function validate(stageId, patch) {
  const data = patch || {};
  if (stageId === "attempt") {
    if (!ROLES.some(function (role) { return role.id === data.roleId; })) return { ok: false, error: "Choose a crew." };
    if (!sentence(data.response)) return { ok: false, error: "Write a few sentences, or write what you said aloud." };
    const confidence = Number(data.confidence);
    if (!(confidence >= 1 && confidence <= 5)) return { ok: false, error: "Add a confidence rating from 1 to 5." };
    return { ok: true };
  }
  if (stageId === "compare") {
    if (data.actionLineId !== ACTION_LINE_ID) return { ok: false, error: "Mark the line that shows the speaker's own action." };
    if (data.resultLineId !== RESULT_LINE_ID) return { ok: false, error: "Mark the line that proves the result." };
    if (!sentence(data.reason)) return { ok: false, error: "Say why the two answers feel different." };
    return { ok: true };
  }
  if (stageId === "storyboard") {
    if (!sentence(data.situation) || !sentence(data.task) || !sentence(data.action) || !sentence(data.result)) {
      return { ok: false, error: "Fill all four panels." };
    }
    if (!sentence(data.evidence)) return { ok: false, error: "Add one piece of evidence." };
    if (data.usedSupplied && data.action.trim() === SUPPLIED_CASE.action) {
      return { ok: false, error: "Revise the action panel so it says what you did or contributed." };
    }
    if (!data.usedSupplied && !/\bI\b/.test(data.action)) {
      return { ok: false, error: "Name an action you personally took." };
    }
    return { ok: true };
  }
  if (stageId === "revise") {
    if (!sentence(data.original)) return { ok: false, error: "Save the first practice answer." };
    if (!checksComplete(data.selfChecks) || !checksComplete(data.sampleChecks)) {
      return { ok: false, error: "Mark the four checks on your answer and on Answer B." };
    }
    if (!CHECKS.some(function (check) { return check.id === data.weakest; })) {
      return { ok: false, error: "Choose the weakest part." };
    }
    if (!sentence(data.revised) || data.revised.trim() === String(data.original || "").trim()) {
      return { ok: false, error: "Revise the weakest part so the answer changes." };
    }
    if (!sentence(data.second)) return { ok: false, error: "Practice the revision once more, in writing if you are not speaking." };
    return { ok: true };
  }
  if (stageId === "followup") {
    const item = FOLLOWUPS.find(function (row) { return row.id === data.followupId; });
    if (!item) return { ok: false, error: "Choose a follow-up." };
    if (!sentence(data.response)) return { ok: false, error: "Draft the follow-up response." };
    if (!item.approaches.some(function (row) { return row.id === data.approachId; })) {
      return { ok: false, error: "Choose which approach fits your example." };
    }
    if (!sentence(data.reason)) return { ok: false, error: "Explain why that approach fits." };
    return { ok: true };
  }
  if (stageId === "close") {
    if (!sentence(data.finalResponse)) return { ok: false, error: "Save the final response." };
    const reusable = String(data.reusable || "").trim();
    const finalText = String(data.finalResponse || "");
    const firstText = String(data.firstResponse || "");
    if (reusable.length < 8 || (finalText.indexOf(reusable) < 0 && firstText.indexOf(reusable) < 0)) {
      return { ok: false, error: "Choose a sentence from your first or final answer that you can reuse." };
    }
    if (!sentence(data.nextSkill)) return { ok: false, error: "Name a skill to practice before a real interview." };
    return { ok: true };
  }
  return { ok: false, error: "Unknown stage." };
}

export function handoff(state, stageId, patch, nowMs) {
  const current = tick(state, nowMs);
  if (!current.startedAt) return { ok: false, error: "Start the timer first.", state: current };
  if (current.locked) return { ok: false, error: "Time is up. Your saved work stays.", state: current };
  const check = validate(stageId, patch);
  if (!check.ok) return { ok: false, error: check.error, state: current };
  const stages = Object.assign({}, current.stages);
  stages[stageId] = Object.assign({}, patch, { savedAt: nowMs, topicId: TOPIC_IDS[stageId] });
  const order = STAGES.map(function (stage) { return stage.id; });
  const index = order.indexOf(stageId);
  const active = order[index + 1] || stageId;
  return { ok: true, state: Object.assign({}, current, { stages: stages, active: active }) };
}

export function revisionHighlight(revised, finalResponse) {
  const change = String(revised || "").trim();
  const finalText = String(finalResponse || "");
  if (!change || finalText.indexOf(change) < 0) return { changed: false, highlight: "" };
  return { changed: true, highlight: change };
}

export function labComplete(state) {
  return STAGES.every(function (stage) { return state.stages && state.stages[stage.id]; });
}

function escapeXml(value) {
  return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
