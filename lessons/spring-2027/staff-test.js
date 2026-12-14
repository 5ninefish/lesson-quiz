const params = new URLSearchParams(location.search);
const lesson = params.get("lesson") || "";
const phase = (params.get("phase") || "PRE").toUpperCase() === "POST" ? "POST" : "PRE";
const root = document.getElementById("test");

function el(tag, attrs, text) {
  const node = document.createElement(tag);
  if (attrs) Object.keys(attrs).forEach(function (name) { node.setAttribute(name, attrs[name]); });
  if (text) node.textContent = text;
  return node;
}

function showMessage(text) {
  root.replaceChildren(el("p", {}, text));
}

fetch("/staff-private/instrument?lesson=" + encodeURIComponent(lesson))
  .then(function (res) {
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  })
  .then(render)
  .catch(function () {
    showMessage("This staff copy loads only from the local walkthrough server. The public site does not include the items.");
  });

function render(data) {
  root.replaceChildren();
  root.appendChild(el("p", { class: "kicker" }, phase + " · same form as the other phase"));
  root.appendChild(el("h1", {}, data.title || ("Lesson " + lesson)));
  const banner = el("p", { class: "banner" });
  banner.textContent = data.liveScoring === "ready"
    ? "Walkthrough scoring is on. A submitted count is saved for the signed-in synthetic account on this computer. It is not written to the live roster."
    : "Live scoring is not cleared. " + (data.liveReason || "See the gap list.");
  root.appendChild(banner);
  if (data.source) {
    const link = el("a", { href: "/staff-private/source/" + data.source }, "Open the unchanged source file");
    root.appendChild(el("p", {}, ""));
    root.lastChild.appendChild(link);
  }
  const form = el("form", {});
  (data.questions || []).forEach(function (question) {
    const box = el("fieldset", {});
    const legend = el("legend", {}, (question.struck ? "Struck in the source. Not scored. " : "Item " + question.id + ". ") + question.prompt);
    if (question.struck) legend.className = "struck";
    box.appendChild(legend);
    if (!question.struck) {
      (question.choices || []).forEach(function (choice, index) {
        const label = el("label", {});
        const input = el("input", { type: "radio", name: "q" + question.id, value: String(index) });
        label.append(input, document.createTextNode(" " + choice));
        box.appendChild(label);
      });
    }
    form.appendChild(box);
  });
  const button = el("button", { type: "submit" }, "Score on this computer");
  const result = el("div", {});
  form.appendChild(button);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const answers = {};
    (data.questions || []).forEach(function (question) {
      if (question.struck) return;
      const picked = form.querySelector('input[name="q' + question.id + '"]:checked');
      if (picked) answers[question.id] = Number(picked.value);
    });
    var username = "";
    try { username = sessionStorage.getItem("hokulani-walkthrough-user") || ""; } catch (e) { username = ""; }
    fetch("/staff-private/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lesson: lesson, phase: phase, username: username, answers: answers }),
    }).then(function (res) { return res.json(); }).then(function (score) {
      result.replaceChildren();
      if (!score.scored) {
        result.appendChild(el("p", {}, score.reason || "This form is not scored on this page."));
        return;
      }
      result.appendChild(el("p", {}, phase + " " + score.correct + " of " + score.total + ". " + (score.recorded ? "Saved for this walkthrough account." : "Not saved.")));
      if (score.liveReason) result.appendChild(el("p", {}, score.liveReason));
      try {
        sessionStorage.setItem("hokulani-staff-score-" + lesson + "-" + phase, JSON.stringify({
          scored: true,
          correct: score.correct,
          total: score.total,
          formId: score.formId,
        }));
      } catch (e) {}
    }).catch(function () {
      result.replaceChildren(el("p", {}, "Scoring did not run. The walkthrough server has to stay open."));
    });
  });
  root.append(form, result);
}

var back = document.getElementById("back-course");
if (back) {
  var signedIn = "";
  var onDemo = false;
  try { signedIn = sessionStorage.getItem("hokulani-walkthrough-user") || ""; } catch (e) { signedIn = ""; }
  try { onDemo = sessionStorage.getItem("hokulani-walkthrough-origin") === location.origin; } catch (e) { onDemo = false; }
  back.href = (signedIn || onDemo) ? "../../index.html" : "../../index.html?staffPreview=1";
}
