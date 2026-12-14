import {
  ANSWER_A, ANSWER_B, CHECKS, DEFAULT_LIMIT, FEEDBACK, FOLLOWUPS, LIMIT_MINUTES, ROLES, STAGES,
  SUPPLIED_CASE, TRANSCRIPT, blankLab, handoff, labComplete, remainingMs, revisionHighlight,
  roleArt, startClock, tick, transcriptVtt,
} from "./skills-model.mjs";

const STORAGE_PREFIX = "hokulani-interview-skills-v1";

function el(tag, attrs, text) {
  const node = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (key) {
    if (key === "class") node.className = attrs[key];
    else node.setAttribute(key, attrs[key]);
  });
  if (text != null) node.textContent = text;
  return node;
}

function field(label, node) {
  const wrap = el("label", { class: "field" }, label);
  wrap.appendChild(node);
  return wrap;
}

function textArea(name, value) {
  const area = el("textarea", { name: name, rows: "4" });
  area.value = value || "";
  return area;
}

function storageKey() {
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem("hokulani-lesson-session") || "null"); } catch (e) { session = null; }
  const who = session && session.username ? session.username : "device";
  const program = session && session.programId ? session.programId : "none";
  return STORAGE_PREFIX + ":" + who + ":" + program;
}

function loadState(store) {
  try {
    const saved = JSON.parse(store.getItem(storageKey()) || "null");
    if (saved && saved.stages) return saved;
  } catch (e) {}
  return blankLab(DEFAULT_LIMIT);
}

function persist(store, state) {
  try { store.setItem(storageKey(), JSON.stringify(state)); } catch (e) {}
}

function previewMode() {
  return new URLSearchParams(location.search).get("staffPreview") === "1";
}

export function mount(root, opts) {
  const options = opts || {};
  const clock = options.now || function () { return Date.now(); };
  const store = options.storage || localStorage;
  let state = options.state || loadState(store);
  let error = "";

  function draw() {
    state = tick(state, clock());
    root.replaceChildren();
    const main = el("main", { class: "skills" });
    main.appendChild(el("p", { class: "kicker" }, "Interviews · practice"));
    main.appendChild(el("h1", {}, "Interview Skills"));
    const intro = el("p", {}, "Plan for 45–60 minutes. You can write every speaking step. The examples are fictional. This practice is not the staff assessment.");
    main.appendChild(intro);
    if (previewMode()) main.appendChild(el("p", { class: "banner" }, "Instructor preview. This sitting stays in the browser and does not start an official attempt."));
    main.appendChild(timerBlock());
    main.appendChild(stageNav());
    main.appendChild(renderStage());
    if (error) main.appendChild(el("p", { class: "error", role: "alert" }, error));
    if (labComplete(state)) main.appendChild(el("p", { class: "done" }, "All six parts are saved on this device. Your earlier Interviews topic checks are unchanged."));
    root.appendChild(main);
  }

  function timerBlock() {
    const box = el("section", { class: "timer", "aria-label": "Sitting timer" });
    if (!state.startedAt) {
      box.appendChild(el("p", {}, "Choose a sitting length, then start. The design estimate is 50 minutes."));
      const pick = el("select", { "data-limit": "1" });
      LIMIT_MINUTES.forEach(function (min) {
        const option = el("option", { value: String(min) }, min + " minutes");
        if (min === state.limitMin) option.setAttribute("selected", "selected");
        pick.appendChild(option);
      });
      const start = el("button", { type: "button", "data-start": "1" }, "Start timer");
      start.addEventListener("click", function () {
        state.limitMin = Number(pick.value);
        state = startClock(Object.assign({}, state, { limitMin: state.limitMin }), clock());
        persist(store, state);
        error = "";
        draw();
      });
      box.append(pick, start);
      return box;
    }
    const left = Math.max(0, remainingMs(state, clock()));
    const min = Math.floor(left / 60000);
    const sec = Math.floor((left % 60000) / 1000);
    box.appendChild(el("p", { "data-remaining": "1" }, (state.locked ? "Time is up. Saved work is still here. " : "Time left: ") + min + ":" + String(sec).padStart(2, "0") + " of " + state.limitMin + " minutes."));
    return box;
  }

  function stageNav() {
    const nav = el("nav", { "aria-label": "Interview Skills parts" });
    STAGES.forEach(function (stage) {
      const button = el("button", { type: "button" }, stage.title);
      if (state.active === stage.id) button.setAttribute("aria-current", "true");
      if (state.stages[stage.id]) button.appendChild(document.createTextNode(" · saved"));
      button.addEventListener("click", function () {
        state.active = stage.id;
        error = "";
        draw();
      });
      nav.appendChild(button);
    });
    return nav;
  }

  function renderStage() {
    const stage = STAGES.find(function (item) { return item.id === state.active; }) || STAGES[0];
    const saved = state.stages[stage.id] || {};
    const section = el("section", { class: "stage", "data-stage": stage.id });
    section.appendChild(el("h2", {}, stage.title));
    section.appendChild(el("p", { class: "note" }, "About " + stage.minutes + " minutes. Saved with the existing topic “" + stage.topicId + "”."));
    if (stage.id === "attempt") section.appendChild(attemptView(saved));
    if (stage.id === "compare") section.appendChild(compareView(saved));
    if (stage.id === "storyboard") section.appendChild(storyView(saved));
    if (stage.id === "revise") section.appendChild(reviseView(saved));
    if (stage.id === "followup") section.appendChild(followView(saved));
    if (stage.id === "close") section.appendChild(closeView(saved));
    const save = el("button", { type: "button", "data-save": stage.id }, "Save this part");
    save.disabled = state.locked || !state.startedAt;
    save.addEventListener("click", function () { commit(stage.id, section); });
    section.appendChild(save);
    return section;
  }

  function commit(stageId, section) {
    const patch = readPatch(stageId, section);
    const result = handoff(state, stageId, patch, clock());
    state = result.state;
    if (!result.ok) error = result.error;
    else {
      error = "";
      persist(store, state);
    }
    draw();
  }

  function attemptView(saved) {
    const wrap = el("div");
    const cards = el("div", { class: "roles" });
    ROLES.forEach(function (role) {
      const card = el("figure", { class: "role" });
      card.innerHTML = roleArt(role.id);
      const caption = el("figcaption", {}, role.caption);
      card.appendChild(caption);
      const pick = el("label", {}, role.title);
      const input = el("input", { type: "radio", name: "roleId", value: role.id });
      if (saved.roleId === role.id) input.checked = true;
      pick.prepend(input);
      card.append(el("p", {}, role.body), el("p", {}, "Suggested skill: " + role.skill), pick);
      cards.appendChild(card);
    });
    wrap.appendChild(cards);
    wrap.appendChild(el("p", {}, "Tell me about a time a plan changed. Speak for up to 90 seconds, or write a few sentences."));
    wrap.appendChild(field("What you said or wrote", textArea("response", saved.response)));
    const confidence = el("select", { name: "confidence" });
    confidence.appendChild(el("option", { value: "" }, "Confidence"));
    for (let n = 1; n <= 5; n++) confidence.appendChild(el("option", { value: String(n) }, String(n)));
    if (saved.confidence) confidence.value = String(saved.confidence);
    wrap.appendChild(field("Confidence from 1 to 5", confidence));
    return wrap;
  }

  function compareView(saved) {
    const wrap = el("div");
    wrap.appendChild(linesBlock("Answer A", ANSWER_A, saved));
    wrap.appendChild(linesBlock("Answer B", ANSWER_B, saved));
    wrap.appendChild(field("Why these answers feel different", textArea("reason", saved.reason)));
    if (saved.savedAt) wrap.appendChild(el("p", { class: "reveal" }, FEEDBACK));
    wrap.appendChild(transcriptBlock());
    return wrap;
  }

  function linesBlock(title, answer, saved) {
    const box = el("fieldset", { class: "answer" });
    box.appendChild(el("legend", {}, title));
    answer.lines.forEach(function (line) {
      const row = el("div", { class: "line" });
      const action = el("input", { type: "radio", name: "actionLineId", value: line.id });
      const result = el("input", { type: "radio", name: "resultLineId", value: line.id });
      if (saved.actionLineId === line.id) action.checked = true;
      if (saved.resultLineId === line.id) result.checked = true;
      row.append(el("span", {}, line.text), el("label", {}, "Action"), action, el("label", {}, "Result"), result);
      box.appendChild(row);
    });
    return box;
  }

  function transcriptBlock() {
    const box = el("section", { class: "transcript" });
    box.appendChild(el("h3", {}, "Video transcript"));
    box.appendChild(el("p", { "data-video-note": "1" }, "The interview video is not in this student release. The comparison and the tasks work from this transcript."));
    attachDirectorVideo(box);
    const table = el("table");
    TRANSCRIPT.forEach(function (cue) {
      const row = el("tr");
      row.append(el("td", {}, cue.start + "–" + cue.end), el("td", {}, cue.spoken), el("td", {}, cue.caption));
      table.appendChild(row);
    });
    const vtt = el("pre", { class: "vtt" });
    vtt.textContent = transcriptVtt(TRANSCRIPT);
    box.append(table, vtt);
    return box;
  }

  function attachDirectorVideo(box) {
    if (typeof fetch !== "function") return;
    const src = "/director-media/03-interview-skills-show-what-you-did.mp4";
    const vttUrl = "/director-media/03-interview-skills-show-what-you-did.vtt";
    fetch(vttUrl).then(function (res) {
      if (!res.ok) return null;
      return res.text();
    }).then(function (captionText) {
      if (!captionText || captionText.indexOf("WEBVTT") !== 0) return;
      const note = box.querySelector("[data-video-note]");
      if (note) note.textContent = "Captions are on the video. The transcript below is the same spoken words, and the tasks work without the video.";
      const video = el("video", { controls: "controls", preload: "metadata" });
      video.appendChild(el("source", { src: src, type: "video/mp4" }));
      const track = el("track", { kind: "captions", src: vttUrl, srclang: "en", label: "English" });
      track.default = true;
      video.appendChild(track);
      const heading = box.querySelector("h3");
      if (heading && heading.nextSibling) box.insertBefore(video, heading.nextSibling);
      else box.appendChild(video);
    }).catch(function () {});
  }

  function storyView(saved) {
    const wrap = el("div");
    wrap.appendChild(el("p", {}, "Use your own experience, or start from the fictional garden case and revise the action panel."));
    const use = el("button", { type: "button", "data-supply": "1" }, "Start from the fictional garden case");
    use.addEventListener("click", function () {
      ["situation", "task", "action", "result"].forEach(function (key) {
        const node = wrap.querySelector('[name="' + key + '"]');
        if (node && !node.value) node.value = SUPPLIED_CASE[key];
      });
      wrap.querySelector('[name="usedSupplied"]').checked = true;
    });
    wrap.appendChild(use);
    const flag = el("input", { type: "checkbox", name: "usedSupplied" });
    flag.checked = !!saved.usedSupplied;
    flag.hidden = true;
    wrap.appendChild(flag);
    ["situation", "task", "action", "result"].forEach(function (key) {
      wrap.appendChild(field(key.charAt(0).toUpperCase() + key.slice(1), textArea(key, saved[key])));
    });
    wrap.appendChild(field("One piece of evidence", textArea("evidence", saved.evidence)));
    return wrap;
  }

  function checkGroup(name, savedBag) {
    const box = el("fieldset");
    box.appendChild(el("legend", {}, name));
    CHECKS.forEach(function (check) {
      const yes = el("input", { type: "radio", name: name + "-" + check.id, value: "yes" });
      const no = el("input", { type: "radio", name: name + "-" + check.id, value: "no" });
      if (savedBag && savedBag[check.id] === true) yes.checked = true;
      if (savedBag && savedBag[check.id] === false) no.checked = true;
      const row = el("div", {}, check.prompt + " ");
      row.append(el("label", {}, "Yes"), yes, el("label", {}, "No"), no);
      box.appendChild(row);
    });
    return box;
  }

  function reviseView(saved) {
    const wrap = el("div");
    wrap.appendChild(el("p", {}, "Practice once in writing or aloud, mark both versions, then revise the weakest part and practice that revision."));
    wrap.appendChild(field("First practice answer", textArea("original", saved.original)));
    wrap.appendChild(checkGroup("self", saved.selfChecks));
    wrap.appendChild(el("p", {}, "Answer B is the second version. Mark the same four checks."));
    wrap.appendChild(checkGroup("sample", saved.sampleChecks));
    const weakest = el("select", { name: "weakest" });
    weakest.appendChild(el("option", { value: "" }, "Weakest part of your answer"));
    CHECKS.forEach(function (check) { weakest.appendChild(el("option", { value: check.id }, check.prompt)); });
    if (saved.weakest) weakest.value = saved.weakest;
    wrap.appendChild(field("Weakest part", weakest));
    wrap.appendChild(field("Revised answer", textArea("revised", saved.revised)));
    wrap.appendChild(field("Second practice of the revision", textArea("second", saved.second)));
    if (saved.savedAt) wrap.appendChild(el("p", { class: "reveal" }, FEEDBACK));
    return wrap;
  }

  function followView(saved) {
    const wrap = el("div");
    const select = el("select", { name: "followupId" });
    select.appendChild(el("option", { value: "" }, "Choose a follow-up"));
    FOLLOWUPS.forEach(function (item) { select.appendChild(el("option", { value: item.id }, item.prompt)); });
    if (saved.followupId) select.value = saved.followupId;
    const approaches = el("div", { "data-approaches": "1" });
    function paintApproaches() {
      approaches.replaceChildren();
      const item = FOLLOWUPS.find(function (row) { return row.id === select.value; });
      if (!item) return;
      approaches.appendChild(el("p", {}, item.guide));
      item.approaches.forEach(function (approach) {
        const input = el("input", { type: "radio", name: "approachId", value: approach.id });
        if (saved.approachId === approach.id) input.checked = true;
        const label = el("label", {}, approach.label);
        label.prepend(input);
        approaches.appendChild(label);
      });
    }
    select.addEventListener("change", paintApproaches);
    wrap.append(field("Follow-up", select), approaches);
    paintApproaches();
    wrap.appendChild(field("Your response, spoken or written", textArea("response", saved.response)));
    wrap.appendChild(field("Why that approach fits your example", textArea("reason", saved.reason)));
    wrap.appendChild(transcriptBlock());
    return wrap;
  }

  function closeView(saved) {
    const wrap = el("div");
    const first = (state.stages.attempt && state.stages.attempt.response) || "";
    const revised = (state.stages.revise && state.stages.revise.revised) || "";
    wrap.appendChild(el("h3", {}, "First answer"));
    wrap.appendChild(el("p", {}, first || "Your first answer is not saved yet."));
    wrap.appendChild(el("h3", {}, "Final answer"));
    const finalBox = el("p", { "data-final-preview": "1" });
    const highlight = revisionHighlight(revised, saved.finalResponse || revised);
    if (highlight.changed) {
      finalBox.appendChild(document.createTextNode("Selected revision: "));
      finalBox.appendChild(el("mark", {}, highlight.highlight));
    } else finalBox.textContent = saved.finalResponse || "Save a final response to compare.";
    wrap.appendChild(finalBox);
    const final = textArea("finalResponse", saved.finalResponse || revised);
    wrap.appendChild(field("Final response", final));
    wrap.appendChild(field("A sentence you can reuse", textArea("reusable", saved.reusable)));
    wrap.appendChild(field("A skill to practice before a real interview", textArea("nextSkill", saved.nextSkill)));
    const hidden = el("input", { type: "hidden", name: "firstResponse", value: first });
    wrap.appendChild(hidden);
    return wrap;
  }

  function readChecks(section, prefix) {
    const bag = {};
    let complete = true;
    CHECKS.forEach(function (check) {
      const picked = section.querySelector('input[name="' + prefix + "-" + check.id + '"]:checked');
      if (!picked) complete = false;
      else bag[check.id] = picked.value === "yes";
    });
    return complete ? bag : null;
  }

  function value(section, name) {
    const node = section.querySelector('[name="' + name + '"]');
    return node ? node.value : "";
  }

  function readPatch(stageId, section) {
    if (stageId === "attempt") {
      const role = section.querySelector('input[name="roleId"]:checked');
      return { roleId: role ? role.value : "", response: value(section, "response"), confidence: Number(value(section, "confidence")) };
    }
    if (stageId === "compare") {
      const action = section.querySelector('input[name="actionLineId"]:checked');
      const result = section.querySelector('input[name="resultLineId"]:checked');
      return { actionLineId: action ? action.value : "", resultLineId: result ? result.value : "", reason: value(section, "reason") };
    }
    if (stageId === "storyboard") {
      return {
        situation: value(section, "situation"),
        task: value(section, "task"),
        action: value(section, "action"),
        result: value(section, "result"),
        evidence: value(section, "evidence"),
        usedSupplied: !!(section.querySelector('[name="usedSupplied"]') || {}).checked,
      };
    }
    if (stageId === "revise") {
      return {
        original: value(section, "original"),
        selfChecks: readChecks(section, "self"),
        sampleChecks: readChecks(section, "sample"),
        weakest: value(section, "weakest"),
        revised: value(section, "revised"),
        second: value(section, "second"),
      };
    }
    if (stageId === "followup") {
      const approach = section.querySelector('input[name="approachId"]:checked');
      return { followupId: value(section, "followupId"), approachId: approach ? approach.value : "", response: value(section, "response"), reason: value(section, "reason") };
    }
    return {
      finalResponse: value(section, "finalResponse"),
      reusable: value(section, "reusable"),
      nextSkill: value(section, "nextSkill"),
      firstResponse: value(section, "firstResponse"),
    };
  }

  draw();
  if (options.autotick) {
    const timer = setInterval(function () {
      const next = tick(state, clock());
      if (next.locked !== state.locked) { state = next; persist(store, state); draw(); }
    }, 1000);
    return function () { clearInterval(timer); };
  }
  return function () {};
}
