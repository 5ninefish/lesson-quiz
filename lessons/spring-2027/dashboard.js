(function () {
  function spring() { return window.HokuSpring; }

  function walkthroughDemoNow() {
    try {
      if (window.__hokuWalkthrough === true) return true;
      if (sessionStorage.getItem("hokulani-walkthrough-origin") === location.origin) return true;
      const host = location.hostname;
      if (host === "localhost" || host === "127.0.0.1" || location.protocol === "file:") return true;
    } catch (e) {}
    return false;
  }

  function afterDemoKnown(run) {
    const ready = window.__hokuDemoReady;
    if (ready && typeof ready.then === "function") ready.then(run, run);
    else run();
  }

  function activityHref(url, preview) {
    const demo = walkthroughDemoNow();
    if (window.HokuSpring && window.HokuSpring.lessonHrefForOrigin) {
      return window.HokuSpring.lessonHrefForOrigin(url, preview, demo);
    }
    let href = url || "";
    if (demo) {
      const i = href.indexOf("/lessons/");
      if (i >= 0) href = href.slice(i + 1);
    }
    if (preview && demo && href) href += (href.indexOf("?") >= 0 ? "&" : "?") + "staffPreview=1";
    return href;
  }

  function skillsHref(preview) {
    return activityHref("https://5ninefish.github.io/lesson-quiz/lessons/ment-interviews/skills.html", preview);
  }

  function demoCohort() {
    return !!(state.localWalkthrough || state.programId === "spring-2027-walkthrough");
  }

  function releaseWord(row) {
    if (row.availability === "instructor-led") return "Instructor-led";
    if (row.availability === "upcoming") return "Upcoming";
    if (row.availability === "unbuilt" || row.availability === "not_assigned") return "Not in this release";
    if (row.availability === "locked") return "Closed";
    return "Open";
  }

  function statusText(row) {
    if (demoCohort()) {
      const word = releaseWord(row);
      const draft = row.draft ? " Draft." : "";
      if (word === "Instructor-led") return "Instructor-led. No self-paced activity and no assessment.";
      if (word === "Open" && row.lesson) {
        const progress = window.demonstrated ? demonstrated(row.lesson) : { done: 0, total: 0 };
        return "Open." + draft + " " + progress.done + " of " + progress.total + " saved topics. Earlier work stays on this activity.";
      }
      return word + "." + draft;
    }
    if (row.availability === "instructor-led") return "With your instructor. No self-paced activity and no assessment.";
    if (row.availability === "unbuilt") return "Activity is not in this student release.";
    if (row.availability === "not_assigned") return "Not assigned in this cohort.";
    if (row.availability === "upcoming") return "Not open yet.";
    if (row.availability === "locked") return "Closed for this cohort.";
    if (row.lesson) {
      const progress = window.demonstrated ? demonstrated(row.lesson) : { done: 0, total: 0 };
      return progress.done + " of " + progress.total + " saved topics. Earlier work stays on this activity.";
    }
    return "Open.";
  }

  function button(label, onClick, disabled) {
    const node = document.createElement("button");
    node.type = "button";
    node.className = "hk-button";
    node.textContent = label;
    node.disabled = !!disabled;
    if (!disabled) node.onclick = onClick;
    return node;
  }

  function phaseLabel(card) {
    const text = (window.phaseText ? phaseText(card) : "");
    const num = Number(card && card.scoreNum);
    const den = Number(card && card.scoreDen);
    if (state.localWalkthrough && card && card.submitted === true && Number.isFinite(num) && den > 0) {
      return text + " (" + num + " of " + den + ")";
    }
    return text;
  }

  function demoPhaseWord(card) {
    if (!demoCohort()) return phaseLabel(card);
    if (card && card.submitted === true) return phaseLabel(card);
    if (!card || card.state === "no_assessment") return "No assessment";
    if (card.state === "upcoming" || card.state === "scheduled") return "Upcoming";
    if (card.state === "not_assigned" || card.state === "hidden") return "Not in this release";
    if (card.state === "open") return "Open";
    return phaseLabel(card);
  }

  function renderOutline(grid, mode) {
    const api = spring();
    if (!api) return;
    const scheduled = api.withSpringSchedule ? api.withSpringSchedule(state.lessons, state.tests) : { lessons: state.lessons, tests: state.tests };
    const merged = api.mergeCourse(api.SPRING_OUTLINE, scheduled.lessons, scheduled.tests);
    const list = document.createElement("div");
    list.className = "hk-outline";
    if (mode === "home") {
      const note = document.createElement("p");
      note.className = "hk-muted";
      note.textContent = state.staffPractice
        ? "All published lessons are available in staff practice."
        : "The course list is in one order for every signed-in student. A row opens only when this cohort has released it.";
      list.appendChild(note);
    }
    merged.forEach(function (row) {
      const card = document.createElement("article");
      card.className = "hk-row";
      const title = document.createElement("h2");
      title.textContent = row.number + "  " + row.title;
      const meta = document.createElement("p");
      meta.textContent = statusText(row);
      const assess = document.createElement("p");
      if (!row.assessmentId) assess.textContent = "No assessment.";
      else assess.textContent = "PRE: " + demoPhaseWord(row.pre) + ". POST: " + demoPhaseWord(row.post) + ". Same staff form for both. The form and key are not on this page.";
      const actions = document.createElement("div");
      actions.className = "hk-actions";
      const staff = !!state.staffPreview && !state.localWalkthrough;
      const lessonUrl = row.lesson && row.lesson.url;
      if (staff && row.delivery === "instructor-led") {
        meta.textContent = "Instructor-led. No digital lesson and no assessment.";
      } else if (staff && !lessonUrl) {
        meta.textContent = "No published digital lesson.";
      }
      const open = staff
        ? !!lessonUrl
        : api.activityCanOpen(row) && lessonUrl && !(row.lesson && window.preGateClosed && preGateClosed(row.lesson));
      if ((staff && lessonUrl) || (row.availability === "open" && row.lesson)) {
        actions.appendChild(button(row.skills ? "Open existing activity" : "Open activity", function () {
          afterDemoKnown(function () { openTeachingLesson(row.lesson); });
        }, !open));
      }
      if (row.skills && ((staff && lessonUrl) || (row.availability === "open" && row.lesson))) {
        actions.appendChild(button("Interview Skills (45–60 min)", function () {
          if (!staff && preGateClosed(row.lesson)) {
            setError("lesson-select-error", "Complete the PRE for this lesson before the activities.");
            return;
          }
          afterDemoKnown(function () { location.href = skillsHref(!!state.staffPreview); });
        }, !open));
      }
      card.append(title, meta, assess, actions);
      list.appendChild(card);
    });
    const extra = api.assignedOutsideOutline(state.lessons, api.SPRING_OUTLINE);
    if (extra.length) {
      const caption = document.createElement("h2");
      caption.className = "hk-section-title";
      caption.textContent = "Other assigned lessons";
      const cards = document.createElement("div");
      cards.className = "hk-cards";
      extra.forEach(function (lesson, index) { cards.appendChild(teachingCard(lesson, index, "Assigned")); });
      list.append(caption, cards);
    }
    grid.appendChild(list);
  }


  function pairedStaffDelta(number) {
    try {
      const pre = JSON.parse(sessionStorage.getItem("hokulani-staff-score-" + number + "-PRE") || "null");
      const post = JSON.parse(sessionStorage.getItem("hokulani-staff-score-" + number + "-POST") || "null");
      if (!pre || !post || pre.formId !== post.formId || !pre.scored || !post.scored) return null;
      if (pre.total !== post.total) return null;
      return { pre: pre.correct, post: post.correct, delta: post.correct - pre.correct };
    } catch (e) {
      return null;
    }
  }

  function renderTests(grid) {
    const api = spring();
    if (!api) return;
    const scheduled = api.withSpringSchedule ? api.withSpringSchedule(state.lessons, state.tests) : { lessons: state.lessons, tests: state.tests };
    const merged = api.mergeCourse(api.SPRING_OUTLINE, scheduled.lessons, scheduled.tests);
    const intro = document.createElement("p");
    intro.textContent = state.localWalkthrough
      ? "Tests lists PRE and POST only for lessons with a staff assessment. Both use the same form. A submitted walkthrough shows Submitted and the score count. The items and the key are not on this page."
      : "Tests lists PRE and POST only for lessons with a staff assessment. Both use the same form. Lessons without an assessment are omitted. This page does not show scores or keys.";
    const list = document.createElement("div");
    list.className = "hk-outline";
    list.appendChild(intro);
    api.springAssessmentRows(merged).forEach(function (row) {
      const card = document.createElement("article");
      card.className = "hk-row";
      const title = document.createElement("h2");
      title.textContent = row.number + "  " + row.title + "  " + row.phase;
      const meta = document.createElement("p");
      meta.textContent = demoPhaseWord(row.card) + (row.phase === "POST" ? ". Same form as PRE." : ".");
      if (window.HokuStaffPreview && window.HokuStaffPreview.unscoredTest && window.HokuStaffPreview.unscoredTest(row.card && row.card.testId)) {
        meta.textContent += " Unscored until staff mark the key.";
      }
      const actions = document.createElement("div");
      actions.className = "hk-actions";
      const staffExam = !!(state.staffPractice || state.staffPreview) && !state.localWalkthrough;
      const localCopy = !!state.localWalkthrough;
      const can = staffExam || localCopy || (window.phaseActionable && phaseActionable(row.card));
      actions.appendChild(button(localCopy ? "Open staff copy" : "Start " + row.phase, function () {
        if (localCopy) {
          afterDemoKnown(function () {
            location.href = "lessons/spring-2027/staff-test.html?lesson=" + encodeURIComponent(row.number) + "&phase=" + encodeURIComponent(row.phase);
          });
          return;
        }
        startLesson(row.card.testId, row.card.testId, row.phase, row.card.programId || state.programId);
      }, !can));
      const delta = pairedStaffDelta(row.number);
      if (delta) {
        const note = document.createElement("p");
        note.textContent = "Staff walkthrough change: POST " + delta.post + " minus PRE " + delta.pre + " = " + delta.delta + " on the same form. Not a live score.";
        actions.appendChild(note);
      }
      card.append(title, meta, actions);
      list.appendChild(card);
    });
    const others = api.otherAssignedTests(state.tests, api.SPRING_OUTLINE);
    if (others.length) {
      const caption = document.createElement("h2");
      caption.className = "hk-section-title";
      caption.textContent = "Other assigned assessments";
      const cards = document.createElement("div");
      cards.className = "hk-cards";
      others.forEach(function (test, index) { cards.appendChild(assessmentCard(test, index, "Assigned")); });
      list.append(caption, cards);
    }
    grid.appendChild(list);
  }

  function showPreviewBanner(payload) {
    let banner = document.getElementById("staff-preview-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "staff-preview-banner";
      banner.className = "preview-banner";
      const portal = document.getElementById("portal");
      portal.insertBefore(banner, portal.firstChild);
    }
    banner.replaceChildren();
    banner.appendChild(document.createTextNode("Staff practice for " + (payload.programName || payload.programId) + ". Lesson progress and test submissions stay on this staff session. Student accounts are not changed."));
    const leave = document.createElement("button");
    leave.type = "button";
    leave.textContent = "Leave preview";
    leave.onclick = function () {
      try {
        sessionStorage.removeItem("hokulani-staff-preview");
        sessionStorage.removeItem("hokulani-staff-preview-token");
        sessionStorage.removeItem("hokulani-staff-practice-active");
      } catch (e) {}
      location.href = location.pathname;
    };
    banner.appendChild(leave);
  }

  function showStaffExam(row) {
    const grid = document.getElementById("lesson-grid");
    if (!grid || !window.HokuStaffPreview) return;
    const token = window.HokuStaffPreview.readToken();
    grid.replaceChildren();
    const back = button("Back", function () {
      state.section = "tests";
      showLessons();
    });
    grid.appendChild(back);
    if (!token) {
      const refusal = document.createElement("p");
      refusal.textContent = "The instructor sign-in is missing. A staffPreview link on its own does not open the exam.";
      grid.appendChild(refusal);
      return;
    }
    const hold = document.createElement("p");
    hold.textContent = "Loading " + row.phase + ".";
    grid.appendChild(hold);
    Promise.all([
      window.HokuStaffPreview.fetchExam(token, row.assessmentId),
      window.HokuStaffPreview.fetchStaffKey(token, row.assessmentId),
    ]).then(function (pair) {
      const result = pair[0];
      const key = pair[1];
      hold.remove();
      if (!result.ok) {
        const refusal = document.createElement("p");
        refusal.textContent = "The instructor sign-in could not read this exam.";
        grid.appendChild(refusal);
        return;
      }
      window.HokuStaffPreview.renderExam(grid, row.phase, row.title, result.questions, key);
    });
  }

  async function startStaffPreviewIfNeeded() {
    if (!wantsStaffPractice()) return;
    const preview = window.HokuStaffPreview;
    const token = preview && preview.readToken();
    let contract;
    try {
      contract = token ? await preview.loadContract(token) : null;
    } catch (e) {
      contract = null;
    }
    if (!contract || !contract.ok) {
      document.getElementById("staff-practice-message").textContent =
        "Staff practice could not open. Sign in on the instructor dashboard and choose Preview student site again.";
      document.getElementById("staff-practice-return").classList.remove("hidden");
      return;
    }
    try { sessionStorage.setItem("hokulani-staff-practice-active", "1"); } catch (e) {}
    state.staffPractice = true;
    state.staffPreview = true;
    state.localWalkthrough = false;
    state.username = "Staff practice";
    state.password = "";
    state.programId = contract.programId;
    state.assignment = "one";
    state.programs = [contract.programId];
    state.programNames = {};
    state.programNames[contract.programId] = contract.programName;
    state.lessons = contract.lessons;
    state.tests = contract.tests;
    state.testsLoaded = true;
    state.section = requestedDashboardSection() || "home";
    showLessons();
    showPreviewBanner({ programName: contract.programName });
    document.documentElement.classList.remove("staff-practice-loading");
  }

  window.HokuDash = {
    activityHref: activityHref,
    skillsHref: skillsHref,
    renderOutline: renderOutline,
    renderTests: renderTests,
    showPreviewBanner: showPreviewBanner,
    startStaffPreviewIfNeeded: startStaffPreviewIfNeeded,
  };
})();
