import { PACKS, packPresentation } from "./packs.mjs";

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
  rootEl.appendChild(el("p", { class: "kicker" }, presented.kicker));
  if (presented.draftLabel) rootEl.appendChild(el("p", { class: "draft-label" }, presented.draftLabel));
  rootEl.appendChild(el("h1", {}, pack.title));
  rootEl.appendChild(el("p", {}, pack.source + " Nothing you type here is sent to a roster."));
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
    media.appendChild(el("p", {}, "If the video does not play, read the captions and the transcript. The tasks below do not need the video."));
    const transcript = el("pre", { class: "transcript" });
    transcript.textContent = "Loading transcript…";
    media.appendChild(transcript);
    fetch(pack.media.transcript).then(function (res) { return res.ok ? res.text() : Promise.reject(); }).then(function (text) {
      transcript.textContent = text;
    }).catch(function () {
      transcript.textContent = "Transcript file is not available from this page.";
    });
    rootEl.appendChild(media);
  }
  const savedCount = pack.topics.filter(function (topic) { return state[topic.id] && String(state[topic.id]).trim().length > 0; }).length;
  rootEl.appendChild(el("p", { id: "progress" }, savedCount + " of " + pack.topics.length + " saved on this browser."));
  pack.topics.forEach(function (topic) {
    const card = el("article", {});
    card.appendChild(el("h2", {}, topic.title));
    topic.body.forEach(function (paragraph) { card.appendChild(el("p", {}, paragraph)); });
    const box = el("textarea", { rows: "5" });
    box.value = state[topic.id] || "";
    card.appendChild(box);
    const button = el("button", { type: "button" }, topic.save);
    const note = el("p", { class: "note" }, state[topic.id] ? "Saved on this browser." : "");
    button.addEventListener("click", function () {
      const value = box.value.trim();
      if (!value) {
        note.textContent = "Write an answer before you save.";
        return;
      }
      state[topic.id] = value;
      save(state);
      note.textContent = "Saving…";
      recordTopic(topic.id, value).then(function (saved) {
        if (saved.ok && saved.where === "service") note.textContent = "Saved.";
        else if (saved.ok && saved.where === "staff") note.textContent = "Saved for staff practice.";
        else if (saved.error === "not_released") note.textContent = "This lesson is not open yet. The draft stays on this browser.";
        else if (saved.error === "text") note.textContent = "Write a full answer, then save.";
        else if (saved.error === "browser") note.textContent = "Saved on this browser. Sign in to record it for your instructor.";
        else note.textContent = "Not recorded yet. The draft stays on this browser.";
        const done = pack.topics.filter(function (item) { return state[item.id] && String(state[item.id]).trim(); }).length;
        const progress = document.getElementById("progress");
        progress.textContent = saved.where === "service"
          ? done + " of " + pack.topics.length + " saved."
          : done + " of " + pack.topics.length + " on this browser.";
      });
    });
    card.append(button, note);
    rootEl.appendChild(card);
  });
}
