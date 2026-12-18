import { PACKS, packPresentation } from "./packs.mjs?v=goal-video";
import { PLAYS } from "./plays.mjs?v=activities";

const params = new URLSearchParams(location.search);
const id = params.get("id") || "";
const pack = PACKS[id];
const rootEl = document.getElementById("pack");
const key = "hokulani-spring-pack-" + id;

function load() {
  try { return JSON.parse(localStorage.getItem(key) || "{}"); }
  catch (e) { return {}; }
}

const LESSON_ID = {
  "01": "spring-goal-setting@2027",
  "03": "spring-college-app@2027",
  "04": "spring-personal-statement@2027",
  "06": "spring-internship-intro@2027",
  "07": "spring-ways-to-pay@2027",
  "09": "spring-needs-team@2027",
  "10": "spring-presentation@2027",
  "11": "spring-required-forms@2027",
  "13": "spring-stem-culture@2027",
  "14": "spring-stem-prereq@2027",
  "15": "spring-stem-career@2027",
  "16": "spring-student-services@2027",
  "17": "spring-early-college@2027",
};

function save(state) {
  localStorage.setItem(key, JSON.stringify(state));
}

function readSession() {
  try { return JSON.parse(sessionStorage.getItem("hokulani-lesson-session") || "null"); }
  catch (e) { return null; }
}

function recordTopic(topicId, value) {
  const session = readSession();
  const lessonId = LESSON_ID[id] || "";
  if (session && session.staff && lessonId) {
    return import("./staff-preview.mjs").then(function (mod) {
      const token = mod.readToken();
      if (!token) return { ok: false, error: "sign_in" };
      return mod.savePractice(token, "topic", "topic|" + lessonId + "|" + topicId, "met", "").then(function (saved) {
        return saved && saved.ok ? { ok: true, where: "staff" } : { ok: false, error: "not_allowed" };
      });
    });
  }
  if (session && session.api && session.username && lessonId && !session.staff) {
    return fetch(session.api, {
      method: "POST",
      body: JSON.stringify({
        action: "lesson_progress",
        username: session.username,
        password: session.password,
        programId: session.programId,
        lessonId: lessonId,
        topicId: topicId,
        mode: "attempt",
        evidence: { text: value },
      }),
      redirect: "follow",
    }).then(function (res) { return res.json(); }).then(function (body) {
      if (body && body.ok && body.status === "met") return { ok: true, where: "service" };
      return { ok: false, error: (body && (body.reason || body.error)) || "not_saved" };
    }).catch(function () { return { ok: false, error: "connection" }; });
  }
  return Promise.resolve({ ok: false, error: "browser" });
}

function el(tag, attrs, text) {
  const node = document.createElement(tag);
  if (attrs) Object.keys(attrs).forEach(function (name) { node.setAttribute(name, attrs[name]); });
  if (text) node.textContent = text;
  return node;
}

if (!pack) {
  rootEl.appendChild(el("p", {}, "This lesson id is not in the spring pack."));
} else {
  const state = load();
  const presented = packPresentation(pack);
  rootEl.appendChild(el("a", { href: "../../index.html?view=lessons" }, "Back to lessons"));
  rootEl.appendChild(el("p", { class: "kicker" }, presented.kicker));

  rootEl.appendChild(el("h1", {}, pack.title));
  rootEl.appendChild(el("p", {}, "This is practice. It is not the official test. If you are signed in, Save sends your answer to your instructor. If you are not signed in, Save keeps it only in this browser."));
  if (pack.visual) {
    const figure = el("figure", { class: "media" });
    figure.appendChild(el("img", { src: pack.visual.src, alt: pack.visual.alt }));
    if (pack.visual.caption) figure.appendChild(el("figcaption", {}, pack.visual.caption));
    rootEl.appendChild(figure);
  }
  if (pack.media) {
    const media = el("section", { class: "media" });
    media.appendChild(el("h2", {}, pack.media.label));
    const video = el("video", { controls: "controls", preload: "metadata" });
    video.appendChild(el("source", { src: pack.media.mp4, type: "video/mp4" }));
    const track = el("track", { kind: "captions", src: pack.media.vtt, srclang: "en", label: "English" });
    track.default = true;
    video.appendChild(track);
    media.appendChild(video);
    media.appendChild(el("p", {}, "Captions are on the video. The tasks below do not need the video."));
    rootEl.appendChild(media);
  }
  const sidebar = el("aside", { class: "lesson-sidebar", "aria-labelledby": "steps-heading" });
  const progress = el("progress", { class: "lesson-progress", max: pack.topics.length, "aria-label": "Steps with saved work" });
  const progressLabel = el("p", { id: "progress", role: "status" });
  const steps = el("nav", { class: "lesson-steps", "aria-label": "Lesson steps" });
  sidebar.append(el("h2", { id: "steps-heading" }, "Lesson steps"), progress, progressLabel, steps);
  const tasks = el("div", {});
  const layout = el("div", { class: "lesson-layout" });
  layout.append(sidebar, tasks);
  rootEl.appendChild(layout);

  const stepButtons = [];
  const stepCards = [];
  const stepLabels = [];
  const hasSavedWork = (topic) => Boolean(String(state[topic.id] || "").trim());

  function updateProgress() {
    const savedCount = pack.topics.filter(hasSavedWork).length;
    progress.value = savedCount;
    progressLabel.textContent = savedCount + " of " + pack.topics.length + " steps with saved work";
    pack.topics.forEach((topic, index) => {
      stepLabels[index].textContent = hasSavedWork(topic) ? "Work saved" : "Step " + (index + 1);
    });
  }

  function showStep(selected, focusTitle) {
    stepCards.forEach((card, index) => {
      const current = selected === index;
      card.hidden = !current;
      if (current) stepButtons[index].setAttribute("aria-current", "step");
      else stepButtons[index].removeAttribute("aria-current");
    });
    if (focusTitle) stepCards[selected].querySelector("h2").focus();
  }

  pack.topics.forEach(function (topic, index) {
    const headingId = "lesson-step-" + topic.id;
    const boxId = "lesson-response-" + topic.id;
    const stepButton = el("button", { type: "button", class: "lesson-step", "aria-controls": headingId + "-panel" }, topic.title);
    const stepLabel = el("small", {});
    stepButton.appendChild(stepLabel);
    stepButton.addEventListener("click", () => showStep(index, true));
    stepButtons.push(stepButton);
    stepLabels.push(stepLabel);
    steps.appendChild(stepButton);

    const card = el("article", { id: headingId + "-panel", "aria-labelledby": headingId, hidden: "" });
    card.appendChild(el("h2", { id: headingId, tabindex: "-1" }, topic.title));
    topic.body.forEach(function (paragraph) { card.appendChild(el("p", {}, paragraph)); });
    const play = (PLAYS[id] || {})[topic.id];
    if (play) {
      (play.more || []).forEach(function (paragraph) { card.appendChild(el("p", {}, paragraph)); });
      const group = el("div", { class: "play" });
      group.appendChild(el("p", { class: "lesson-prompt" }, play.ask));
      const reply = el("p", { class: "note", role: "status" });
      play.options.forEach(function (option) {
        const choice = el("button", { type: "button", class: "lesson-step" }, option.label);
        choice.addEventListener("click", function () {
          reply.textContent = option.reply;
        });
        group.appendChild(choice);
      });
      group.appendChild(reply);
      card.appendChild(group);
    }
    card.appendChild(el("label", { class: "lesson-prompt", for: boxId }, topic.prompt || "Your response"));
    const box = el("textarea", { id: boxId, rows: "5" });
    box.value = state[topic.id] || "";
    card.appendChild(box);
    const button = el("button", { type: "button", class: "primary" }, topic.save);
    const note = el("p", { class: "note", role: "status" }, state[topic.id] ? "Saved on this browser." : "");
    button.addEventListener("click", function () {
      const value = box.value.trim();
      if (!value) {
        note.textContent = "Write an answer before you save.";
        return;
      }
      state[topic.id] = value;
      save(state);
      updateProgress();
      note.textContent = "Saving…";
      recordTopic(topic.id, value).then(function (saved) {
        if (saved.ok && saved.where === "service") note.textContent = "Saved.";
        else if (saved.ok && saved.where === "staff") note.textContent = "Saved for staff practice.";
        else if (saved.error === "not_released") note.textContent = "This lesson is not open yet. The draft stays on this browser.";
        else if (saved.error === "text") note.textContent = "Write a full answer, then save.";
        else if (saved.error === "browser") note.textContent = "Saved on this browser. Sign in to record it for your instructor.";
        else note.textContent = "Not recorded yet. The draft stays on this browser.";
      });
    });
    const actions = el("div", { class: "lesson-actions" });
    actions.appendChild(button);
    if (index < pack.topics.length - 1) {
      const next = el("button", { type: "button", class: "quiet" }, "Next step");
      next.addEventListener("click", () => showStep(index + 1, true));
      actions.appendChild(next);
    }
    card.append(actions, note);
    stepCards.push(card);
    tasks.appendChild(card);
  });
  updateProgress();
  const firstUnfinished = pack.topics.findIndex((topic) => !hasSavedWork(topic));
  showStep(Math.max(0, firstUnfinished), false);
}
