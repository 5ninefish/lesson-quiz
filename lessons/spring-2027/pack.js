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

function save(state) {
  localStorage.setItem(key, JSON.stringify(state));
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
      note.textContent = "Saved on this browser.";
      const done = pack.topics.filter(function (item) { return state[item.id] && String(state[item.id]).trim(); }).length;
      document.getElementById("progress").textContent = done + " of " + pack.topics.length + " saved on this browser.";
    });
    card.append(button, note);
    rootEl.appendChild(card);
  });
}
