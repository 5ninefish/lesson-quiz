import { el } from "../ui/dom";
import {
  BACKEND_GAP,
  COURSE_NAME,
  COHORT_NAME,
  ESSAY_ID,
  EVERYONE,
  FIXTURE_PROMPTS,
  INSTRUCTOR_CLOCK,
  MODULES,
  PROGRESS_RECORDS,
  RELEASE_SAMPLE_USERNAMES,
  SECTIONS,
  assignmentById,
  availability,
  availabilityLabel,
  effectiveRelease,
  hasStoredOverride,
  filteredProgress,
  findAttempt,
  formatHstLabel,
  fromLocalInput,
  missingSubmissions,
  moduleItems,
  nextTask,
  peopleCounts,
  peoplePreviewRows,
  preIds,
  type PeopleKind,
  sectionLabel,
  testList,
  toLocalInput,
  type Action,
  type AppScreen,
  type Assignment,
  type InstructorScreen,
  type KickoffState,
  type ReleaseAudience,
  type ReleaseDates,
  type SectionId,
  type StudentScreen,
} from "./model";

const INSTRUCTOR_NAV: Array<[InstructorScreen, string]> = [
  ["home", "Home"],
  ["modules", "Modules"],
  ["people", "People"],
  ["progress", "Progress"],
  ["settings", "Settings"],
];

const STUDENT_NAV: Array<[StudentScreen, string]> = [
  ["student-home", "Home"],
  ["student-modules", "Modules"],
  ["student-tests", "Tests"],
];

function button(label: string, attrs: Record<string, string>, onClick: () => void): HTMLButtonElement {
  const node = el("button", { type: "button", ...attrs }, label) as HTMLButtonElement;
  node.onclick = onClick;
  return node;
}

function dated(iso: string): string {
  return `${formatHstLabel(iso)}`;
}

function kindLabel(item: Assignment): string {
  if (item.kind === "pre") return "PRE placeholder";
  if (item.kind === "post") return "POST placeholder";
  if (item.kind === "essay") return "Essay";
  if (item.kind === "fixture") return "Synthetic fixture";
  return "Lesson";
}

export function mountKickoff(root: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  root.replaceChildren();
  const app = el("div", { class: state.mode === "instructor" ? "app" : "app student-app" });
  app.append(renderHeader(state, onAction));
  if (state.mode === "preview" && state.preview) app.append(renderPreviewBanner(state, onAction));
  const layout = el("div", { class: "layout" });
  layout.append(renderNav(state, onAction));
  const column = el("div", { class: "column" });
  const main = el("main", { id: "main" });
  renderScreen(main, state, onAction);
  column.append(main);
  layout.append(column);
  app.append(layout);
  const footer = el("footer", { class: "app-footer" });
  footer.append(el("span", {}, "Synthetic kickoff prototype"));
  footer.append(el("span", {}, "No workbook write"));
  app.append(footer);
  root.append(app);
}

function renderHeader(state: KickoffState, onAction: (action: Action) => void): HTMLElement {
  const header = el("header");
  const row = el("div", { class: "brand-row" });
  const brand = el("div", { class: "brand", id: "brand" });
  brand.append(document.createTextNode("Hōkūlani"));
  brand.append(el("small", {}, "LEARN · EXPLORE · CREATE"));
  row.append(brand);
  const context = el("div", { class: "context" });
  context.append(el("div", {}, COURSE_NAME));
  const person = el("div", { class: "person", id: "course-context" });
  person.append(el("span", {}, COHORT_NAME));
  person.append(el("small", {}, state.mode === "instructor" ? "Instructor" : "Student view"));
  context.append(person);
  row.append(context);
  header.append(row);
  if (state.mode === "instructor") {
    const ops = el("div", { class: "ops" });
    ops.append(button("Preview as student", { id: "btn-preview", class: "primary" }, () => onAction({ type: "enterPreview" })));
    header.append(ops);
  }
  return header;
}

function renderNav(state: KickoffState, onAction: (action: Action) => void): HTMLElement {
  const nav = el("nav", { "aria-label": state.mode === "instructor" ? "Instructor sections" : "Student sections", id: "nav" });
  if (state.mode === "instructor") {
    for (const [id, label] of INSTRUCTOR_NAV) {
      const current = state.screen === id || (id === "modules" && (state.screen === "item" || state.screen === "release"));
      const attrs: Record<string, string> = { "data-screen": id, id: `nav-${id}` };
      if (current) attrs["aria-current"] = "page";
      nav.append(button(label, attrs, () => onAction({ type: "nav", screen: id })));
    }
  } else {
    for (const [id, label] of STUDENT_NAV) {
      const current = state.screen === id || (id === "student-tests" && state.screen === "student-fixture") || (id === "student-modules" && state.screen === "item");
      const attrs: Record<string, string> = { "data-screen": id };
      if (current) attrs["aria-current"] = "page";
      nav.append(button(label, attrs, () => onAction({ type: "studentNav", screen: id })));
    }
  }
  return nav;
}

function renderPreviewBanner(state: KickoffState, onAction: (action: Action) => void): HTMLElement {
  const preview = state.preview!;
  const origin = originLabel(preview.origin.screen);
  const banner = el("div", { class: "preview-banner", id: "preview-banner", role: "region", "aria-label": "Read-only student preview" });
  const title = el("p", {}, "");
  title.append(el("strong", {}, "Read-only preview. "));
  title.append(document.createTextNode("Nothing on this screen is saved."));
  banner.append(title);
  const live = el("p", { id: "preview-context", "aria-live": "polite" });
  live.textContent = `Cohort: ${COHORT_NAME}. Section: ${sectionLabel(preview.sectionId)}. Simulated date: ${formatHstLabel(preview.date)}.`;
  banner.append(live);
  const controls = el("div", { class: "toolbar" });
  const sectionLabelNode = el("label", { for: "preview-section" }, "Preview section");
  const section = el("select", { id: "preview-section" }) as HTMLSelectElement;
  for (const item of SECTIONS) {
    const option = el("option", { value: item.id }, item.label) as HTMLOptionElement;
    section.append(option);
  }
  section.value = preview.sectionId;
  section.onchange = () => onAction({ type: "setPreview", sectionId: section.value as SectionId });
  const dateLabel = el("label", { for: "preview-date" }, "Simulated date");
  const date = el("input", { id: "preview-date", type: "datetime-local" }) as HTMLInputElement;
  date.value = toLocalInput(preview.date);
  date.onchange = () => onAction({ type: "setPreview", date: fromLocalInput(date.value) });
  controls.append(sectionLabelNode, section, dateLabel, date);
  controls.append(button(`Return to ${origin}`, { id: "preview-return", class: "primary" }, () => onAction({ type: "exitPreview" })));
  banner.append(controls);
  return banner;
}

function originLabel(screen: InstructorScreen): string {
  if (screen === "item" || screen === "release") return "Modules";
  const found = INSTRUCTOR_NAV.find((item) => item[0] === screen);
  return found ? found[1] : "Home";
}

export function renderKickoffMain(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  if (state.mode === "preview" && state.preview) main.append(renderPreviewBanner(state, onAction));
  renderScreen(main, state, onAction);
}

function renderScreen(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  const screen = state.screen as AppScreen;
  if (screen === "home") renderHome(main, state, onAction);
  else if (screen === "modules") renderModules(main, state, onAction, false);
  else if (screen === "item") renderItem(main, state, onAction);
  else if (screen === "release") renderRelease(main, state, onAction);
  else if (screen === "people") renderPeople(main, state, onAction);
  else if (screen === "progress") renderProgress(main, state, onAction);
  else if (screen === "settings") renderSettings(main);
  else if (screen === "student-home") renderStudentHome(main, state, onAction);
  else if (screen === "student-modules") renderModules(main, state, onAction, true);
  else if (screen === "student-tests") renderTests(main, state, onAction, true);
  else if (screen === "student-fixture") renderFixture(main, state, onAction);
}

function clockFor(state: KickoffState): { sectionId: SectionId; date: string } {
  if (state.mode === "preview" && state.preview) return { sectionId: state.preview.sectionId, date: state.preview.date };
  if (state.mode === "student") return state.studentClock;
  return { sectionId: state.filters.sectionId === "all" ? "section-a" : state.filters.sectionId, date: INSTRUCTOR_CLOCK };
}

function renderHome(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  main.append(el("p", { class: "kicker" }, "INSTRUCTOR HOME"));
  main.append(el("h1", {}, "What is open for kickoff"));
  main.append(el("p", {}, `${COURSE_NAME}. Cohort: ${COHORT_NAME}. Clock: ${formatHstLabel(INSTRUCTOR_CLOCK)}.`));
  const section = state.filters.sectionId === "all" ? "section-a" : state.filters.sectionId;
  const openPres = preIds().filter((id) => availability(effectiveRelease(state, id, section).dates, INSTRUCTOR_CLOCK) === "open").length;
  const missing = missingSubmissions(PROGRESS_RECORDS, "pre:COL-PS", section).length;
  const stats = el("div", { class: "stats" });
  for (const [value, label] of [
    [String(openPres), `Open PREs · ${sectionLabel(section)}`],
    ["10", "PRE placeholders"],
    ["1", "Essay, separate"],
    [String(missing), "Missing Personal Statement PRE"],
  ] as const) {
    const cell = el("div", { class: "stat" });
    cell.append(el("strong", {}, value));
    cell.append(el("span", {}, label));
    stats.append(cell);
  }
  main.append(stats);
  const card = el("section", { class: "release-card" });
  card.append(el("h2", {}, "January 16 Kickoff"));
  card.append(el("p", {}, "Ten official PRE names, then the Nurturing Our Gifts essay. Interactive checks are the two synthetic fixtures only."));
  card.append(button("Open January 16 Kickoff", { id: "open-kickoff", class: "primary" }, () => onAction({ type: "nav", screen: "modules" })));
  main.append(card);
}

function renderModules(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void, student: boolean): void {
  main.append(el("p", { class: "kicker" }, "MODULES"));
  main.append(el("h1", {}, student ? "Modules" : "Modules"));
  const view = clockFor(state);
  main.append(el("p", { class: "muted" }, `Showing availability for ${sectionLabel(view.sectionId)} at ${formatHstLabel(view.date)}.`));
  for (const mod of MODULES) {
    const card = el("section", { class: "release-card", id: mod.id });
    card.append(el("h2", {}, mod.title));
    card.append(el("p", {}, mod.note));
    if (mod.id === "mod-jan-21") {
      card.append(el("p", {}, "Technology for Learning and Internship Work · Instructor-led · No test"));
    }
    const list = el("div", { class: "table-wrap" });
    const table = el("table");
    const body = el("tbody");
    for (const item of moduleItems(mod.id)) {
      body.append(itemRow(item, state, view.sectionId, view.date, onAction, student));
    }
    table.append(body);
    list.append(table);
    card.append(list);
    main.append(card);
  }
}

function itemRow(
  item: Assignment,
  state: KickoffState,
  sectionId: SectionId,
  date: string,
  onAction: (action: Action) => void,
  student: boolean,
): HTMLElement {
  const row = el("tr", { "data-assignment-id": item.id });
  const title = el("td");
  title.append(el("strong", {}, item.title));
  title.append(el("span", { class: "cellnote" }, `${kindLabel(item)} · ${item.id}`));
  const meta = el("td");
  if (item.kind === "lesson") meta.textContent = "Material";
  else {
    const release = effectiveRelease(state, item.id, sectionId);
    meta.textContent = `${availabilityLabel(availability(release.dates, date))} · ${release.source === "section-override" ? "Synthetic section override" : "Cohort dates"}`;
  }
  const action = el("td");
  if (!student && item.id === ESSAY_ID) {
    action.append(button("Release settings", { id: "release-essay" }, () => onAction({ type: "openRelease", assignmentId: item.id })));
  } else if (!student && (item.kind === "pre" || item.kind === "post")) {
    action.append(button("Release settings", { "data-release": item.id }, () => onAction({ type: "openRelease", assignmentId: item.id })));
  } else if (item.interactive) {
    action.append(button("Open synthetic fixture", { "data-fixture": item.id }, () => onAction({ type: "openFixture", assignmentId: item.id })));
  } else {
    action.append(button("Open", { "data-open-item": item.id }, () => onAction({ type: "openItem", assignmentId: item.id })));
  }
  row.append(title, meta, action);
  return row;
}

function renderItem(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  const item = assignmentById(state.itemId || "");
  main.append(el("p", { class: "kicker" }, "MODULE ITEM"));
  main.append(el("h1", {}, item?.title || "Item"));
  if (!item) {
    main.append(el("p", {}, "That item is not in the synthetic course."));
    return;
  }
  main.append(el("p", { class: "mono", "data-assignment-id": item.id }, item.id));
  if (item.kind === "pre" || item.kind === "post") {
    main.append(el("p", {}, "Named placeholder. Official items and answer keys are not in this prototype."));
  } else if (item.kind === "essay") {
    main.append(el("p", {}, "The essay stays separate from the ten PRE entries."));
    main.append(button("Release settings", { id: "release-essay" }, () => onAction({ type: "openRelease", assignmentId: item.id })));
  } else if (item.kind === "lesson") {
    main.append(el("p", {}, "Lesson material. This row is not a test."));
  }
  main.append(button("Back to Modules", {}, () => onAction({ type: state.mode === "instructor" ? "nav" : "studentNav", screen: state.mode === "instructor" ? "modules" : "student-modules" } as Action)));
}

function renderRelease(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  const draft = state.release;
  main.append(el("p", { class: "kicker" }, "RELEASE SETTINGS"));
  main.append(el("h1", {}, "Release review"));
  if (!draft) {
    main.append(el("p", {}, "Choose an item in Modules."));
    return;
  }
  const item = assignmentById(draft.assignmentId);
  main.append(el("p", { id: "release-course" }, `Course: ${COURSE_NAME}`));
  main.append(el("p", { id: "release-cohort" }, `Cohort: ${COHORT_NAME}`));
  main.append(el("p", { id: "release-assignment" }, `Assignment: ${item?.title || draft.assignmentId} · ${draft.assignmentId}`));
  const sectionField = el("label", { for: "release-section" }, "Section");
  const section = el("select", { id: "release-section" }) as HTMLSelectElement;
  section.append(el("option", { value: EVERYONE }, sectionLabel(EVERYONE)));
  for (const itemSection of SECTIONS) section.append(el("option", { value: itemSection.id }, itemSection.label));
  section.value = draft.sectionId;
  section.onchange = () => onAction({ type: "setReleaseSection", sectionId: section.value as ReleaseAudience });
  const studentField = el("label", { for: "release-student" }, "Student");
  const student = el("select", { id: "release-student" }) as HTMLSelectElement;
  student.append(el("option", { value: "" }, "Section or cohort, not one student"));
  for (const username of RELEASE_SAMPLE_USERNAMES) {
    const row = PROGRESS_RECORDS.find((item) => item.username === username);
    student.append(el("option", { value: username }, row ? `${row.name} · ${sectionLabel(row.sectionId)}` : username));
  }
  student.value = draft.studentUsername;
  student.onchange = () => onAction({ type: "setReleaseStudent", username: student.value });
  main.append(sectionField, section, studentField, student);
  main.append(el("p", { class: "muted" }, "Visible from, due, and access close are separate. A named student overrides the section, and the section overrides the cohort. Clearing an override falls back to the next level. Changing the target loads those dates and drops unsaved edits."));
  const dates = draft.dates;
  const visible = dateField("release-visible-from", "Visible from", dates.visibleFrom, draft.step === "review");
  const due = dateField("release-due", "Due", dates.due, draft.step === "review");
  const close = dateField("release-access-close", "Access close", dates.accessClose, draft.step === "review");
  main.append(visible.label, visible.input, due.label, due.input, close.label, close.input);
  const tools = el("div", { class: "toolbar" });
  if (draft.step === "edit") {
    tools.append(button("Review release", { id: "release-review", class: "primary" }, () => onAction({
      type: "reviewRelease",
      dates: {
        visibleFrom: fromLocalInput(visible.input.value),
        due: fromLocalInput(due.input.value),
        accessClose: fromLocalInput(close.input.value),
      },
    })));
    if (hasStoredOverride(state, draft.assignmentId, draft.sectionId, draft.studentUsername)) {
      tools.append(button("Clear override", { id: "release-clear" }, () => onAction({ type: "clearRelease" })));
    }
  } else {
    const review = el("div", { class: "callout", id: "release-review-summary" });
    const copy = el("div");
    copy.append(el("h2", {}, "Confirm before apply"));
    copy.append(el("p", {}, `Course: ${COURSE_NAME}`));
    copy.append(el("p", {}, `Cohort: ${COHORT_NAME}`));
    copy.append(el("p", {}, `Section: ${sectionLabel(draft.sectionId)}`));
    if (draft.studentUsername) {
      const person = PROGRESS_RECORDS.find((row) => row.username === draft.studentUsername);
      copy.append(el("p", {}, `Student: ${person?.name || draft.studentUsername}`));
    }
    copy.append(el("p", {}, `Visible from: ${dated(dates.visibleFrom)}`));
    copy.append(el("p", {}, `Due: ${dated(dates.due)}`));
    copy.append(el("p", {}, `Access close: ${dated(dates.accessClose)}`));
    copy.append(el("p", {}, "This review does not write to the workbook."));
    review.append(copy);
    main.append(review);
    tools.append(button("Back", { id: "release-back" }, () => onAction({ type: "backToEdit" })));
    tools.append(button("Apply synthetic dates", { id: "release-apply", class: "primary" }, () => onAction({ type: "applyRelease" })));
  }
  main.append(tools);
  main.append(el("h2", {}, "Effective availability"));
  main.append(el("p", { id: "backend-gap" }, BACKEND_GAP));
  main.append(effectiveTable(state, draft.assignmentId));
}

function dateField(id: string, label: string, iso: string, disabled: boolean): { label: HTMLLabelElement; input: HTMLInputElement } {
  const field = el("label", { for: id }, label) as HTMLLabelElement;
  const input = el("input", { id, type: "datetime-local" }) as HTMLInputElement;
  input.value = toLocalInput(iso);
  input.disabled = disabled;
  return { label: field, input };
}

function effectiveTable(state: KickoffState, assignmentId: string): HTMLElement {
  const wrap = el("div", { class: "table-wrap" });
  const table = el("table", { id: "effective-availability" });
  const head = el("thead");
  const headRow = el("tr");
  for (const label of ["Section", "Visible from", "Due", "Access close", "Effective now", "Source"]) {
    headRow.append(el("th", { scope: "col" }, label));
  }
  head.append(headRow);
  const body = el("tbody");
  const audiences: ReleaseAudience[] = [EVERYONE, "section-a", "section-b"];
  for (const audience of audiences) {
    const dates: ReleaseDates = audience === EVERYONE
      ? (state.cohortDates[assignmentId] || { visibleFrom: "", due: "", accessClose: "" })
      : effectiveRelease(state, assignmentId, audience).dates;
    const source = audience === EVERYONE
      ? "Cohort dates"
      : (state.sectionOverrides[audience]?.[assignmentId] ? "Synthetic section override" : "Cohort dates");
    const effective = audience === EVERYONE ? "" : availabilityLabel(availability(dates, INSTRUCTOR_CLOCK));
    const row = el("tr", { "data-section": audience });
    row.append(el("td", {}, sectionLabel(audience)));
    row.append(dateCell("visibleFrom", dates.visibleFrom));
    row.append(dateCell("due", dates.due));
    row.append(dateCell("accessClose", dates.accessClose));
    row.append(el("td", { "data-field": "effective" }, effective));
    row.append(el("td", { "data-field": "source" }, source));
    body.append(row);
  }
  for (const username of RELEASE_SAMPLE_USERNAMES) {
    const student = PROGRESS_RECORDS.find((item) => item.username === username);
    if (!student) continue;
    const release = effectiveRelease(state, assignmentId, student.sectionId, username);
    const row = el("tr", { "data-section": student.sectionId, "data-student": username });
    row.append(el("td", {}, student.name));
    row.append(dateCell("visibleFrom", release.dates.visibleFrom));
    row.append(dateCell("due", release.dates.due));
    row.append(dateCell("accessClose", release.dates.accessClose));
    row.append(el("td", { "data-field": "effective" }, availabilityLabel(availability(release.dates, INSTRUCTOR_CLOCK))));
    const source = release.source === "student-override"
      ? "Student override"
      : release.source === "section-override"
        ? "Synthetic section override"
        : "Cohort dates";
    row.append(el("td", { "data-field": "source" }, source));
    body.append(row);
  }
  table.append(head, body);
  wrap.append(table);
  return wrap;
}

function dateCell(field: string, iso: string): HTMLElement {
  const cell = el("td", { "data-field": field, "data-iso": iso }, formatHstLabel(iso));
  return cell;
}

const PEOPLE_REVIEW: Array<[PeopleKind | "all", string]> = [
  ["all", "All rows"],
  ["duplicate", "Duplicate emails"],
  ["invalid", "Invalid emails"],
];

function renderPeople(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  const rows = peoplePreviewRows();
  const counts = peopleCounts(rows);
  const shown = state.peopleReview === "all" ? rows : rows.filter((row) => row.kind === state.peopleReview);
  main.append(el("p", { class: "kicker" }, "PEOPLE"));
  main.append(el("h1", {}, "People preview"));
  const cohort = el("h2", {
    id: "people-cohort",
    tabindex: "0",
    "aria-label": `Target cohort: ${COHORT_NAME}`,
  }, `Cohort: ${COHORT_NAME}`);
  main.append(cohort);
  main.append(el("p", {}, `Course: ${COURSE_NAME}. This is a fixed synthetic list. CSV ingestion and account provisioning are deferred.`));
  const summary = el("div", { class: "stats" });
  for (const [id, value, label] of [
    ["count-matched", counts.matched, "Matched accounts"],
    ["count-eligible", counts.eligible, "Eligible accounts"],
    ["count-duplicate", counts.duplicate, "Duplicate emails"],
    ["count-invalid", counts.invalid, "Invalid emails"],
  ] as const) {
    const cell = el("div", { class: "stat", id });
    cell.append(el("strong", {}, String(value)));
    cell.append(el("span", {}, label));
    summary.append(cell);
  }
  main.append(summary);
  const group = el("div", { id: "people-review", class: "toolbar", role: "radiogroup", "aria-label": "Email review" });
  group.addEventListener("keydown", (event) => {
    const key = event.key;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "ArrowDown" && key !== "ArrowUp") return;
    event.preventDefault();
    const order = PEOPLE_REVIEW.map(([kind]) => kind);
    const index = order.indexOf(state.peopleReview);
    const delta = key === "ArrowRight" || key === "ArrowDown" ? 1 : -1;
    const next = order[(index + delta + order.length) % order.length];
    onAction({ type: "setPeopleReview", kind: next });
  });
  for (const [kind, label] of PEOPLE_REVIEW) {
    const selected = state.peopleReview === kind;
    group.append(button(label, {
      id: `people-review-${kind}`,
      role: "radio",
      "aria-checked": selected ? "true" : "false",
      tabindex: selected ? "0" : "-1",
    }, () => onAction({ type: "setPeopleReview", kind })));
  }
  main.append(group);
  const status = el("p", { id: "people-review-status", "aria-live": "polite" });
  if (state.peopleReview === "duplicate") status.textContent = `Showing ${shown.length} duplicate emails. Invalid emails are hidden.`;
  else if (state.peopleReview === "invalid") status.textContent = `Showing ${shown.length} invalid emails. Duplicate emails are hidden.`;
  else status.textContent = `Showing every review row for ${COHORT_NAME}. Duplicate emails and invalid emails stay in separate rows.`;
  main.append(status);
  const wrap = el("div", { class: "table-wrap" });
  const table = el("table");
  const caption = el("caption", { class: "muted" }, "Duplicate and invalid rows are listed before matched and eligible accounts.");
  const head = el("tr");
  for (const label of ["Name", "Email", "Review"]) head.append(el("th", { scope: "col" }, label));
  const body = el("tbody");
  for (const row of shown) {
    const tr = el("tr", { "data-people-kind": row.kind });
    tr.append(el("td", {}, row.name));
    tr.append(el("td", {}, row.email));
    tr.append(el("td", {}, row.label));
    body.append(tr);
  }
  table.append(caption, el("thead", {}, ""), body);
  table.querySelector("thead")?.append(head);
  wrap.append(table);
  main.append(wrap);
}

function renderProgress(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  main.append(el("p", { class: "kicker" }, "PROGRESS"));
  main.append(el("h1", {}, "Progress"));
  main.append(el("p", { class: "muted", id: "timing-log" }, "A scripted browser run on 2026-12-14 went from the Personal Statement missing-submissions control to Malia Kealoha's attempt in under one second. That run was automated. Unprompted staff completion of the 30-second target has not been observed. The existing staff walkthrough was not used."));
  const filters = el("div", { class: "pin-filters toolbar", id: "progress-filters" });
  filters.append(selectFilter("filter-section", "Section", [
    ["all", "All sections"],
    ...SECTIONS.map((section) => [section.id, section.label] as [string, string]),
  ], state.filters.sectionId, (value) => onAction({ type: "setFilters", filters: { sectionId: value as KickoffState["filters"]["sectionId"] } })));
  filters.append(selectFilter("filter-status", "Status", [
    ["all", "All statuses"],
    ["missing", "Missing"],
    ["submitted", "Submitted"],
  ], state.filters.status, (value) => onAction({ type: "setFilters", filters: { status: value as KickoffState["filters"]["status"] } })));
  const assignmentOptions: Array<[string, string]> = [["", "All tests"], ...preIds().map((id) => {
    const item = assignmentById(id)!;
    return [id, `${item.title} · PRE`] as [string, string];
  })];
  filters.append(selectFilter("filter-assignment", "Test", assignmentOptions, state.filters.assignmentId, (value) => onAction({ type: "setFilters", filters: { assignmentId: value } })));
  const queryLabel = el("label", { for: "filter-query" }, "Student");
  const query = el("input", { id: "filter-query", type: "search", placeholder: "Name" }) as HTMLInputElement;
  query.value = state.filters.query;
  query.oninput = () => onAction({ type: "setFilters", filters: { query: query.value } });
  filters.append(queryLabel, query);
  main.append(filters);

  const summary = el("div", { class: "table-wrap" });
  const summaryTable = el("table", { id: "test-rows" });
  const head = el("tr");
  for (const label of ["Test", "Missing submissions"]) head.append(el("th", { scope: "col" }, label));
  const body = el("tbody");
  for (const id of preIds()) {
    const item = assignmentById(id)!;
    const count = missingSubmissions(PROGRESS_RECORDS, id, state.filters.sectionId).length;
    const row = el("tr", { "data-assignment-id": id });
    row.append(el("td", {}, `${item.title} · PRE`));
    const cell = el("td");
    cell.append(button(`Missing submissions (${count})`, { "data-missing-link": id }, () => onAction({ type: "showMissing", assignmentId: id })));
    row.append(cell);
    body.append(row);
  }
  summaryTable.append(el("thead", {}, ""), body);
  summaryTable.querySelector("thead")?.append(head);
  summary.append(summaryTable);
  main.append(summary);

  const shown = filteredProgress(PROGRESS_RECORDS, state.filters);
  main.append(el("p", { id: "progress-count" }, `${PROGRESS_RECORDS.length} synthetic students. Showing ${shown.length}.`));
  if (state.attemptId) main.append(renderAttempt(state, onAction));
  const wrap = el("div", { class: "table-wrap" });
  const table = el("table", { id: "progress-students" });
  const studentHead = el("tr");
  for (const label of ["Student", "Section", "Attempt"]) studentHead.append(el("th", { scope: "col" }, label));
  const studentBody = el("tbody");
  for (const row of shown) {
    const tr = el("tr", { "data-username": row.username });
    tr.append(el("td", {}, row.name));
    tr.append(el("td", {}, sectionLabel(row.sectionId)));
    const cell = el("td");
    const attempt = state.filters.assignmentId
      ? row.attempts.find((item) => item.assignmentId === state.filters.assignmentId)
      : row.attempts[0];
    if (attempt) cell.append(button("Open attempt", { "data-open-attempt": attempt.id }, () => onAction({ type: "openAttempt", attemptId: attempt.id })));
    else cell.textContent = "No attempt on file";
    tr.append(cell);
    studentBody.append(tr);
  }
  table.append(el("thead", {}, ""), studentBody);
  table.querySelector("thead")?.append(studentHead);
  wrap.append(table);
  main.append(wrap);
}

function selectFilter(id: string, label: string, options: Array<[string, string]>, value: string, onChange: (value: string) => void): HTMLElement {
  const wrap = el("label", { for: id }, label);
  const select = el("select", { id }) as HTMLSelectElement;
  for (const [optionValue, text] of options) select.append(el("option", { value: optionValue }, text));
  select.value = value;
  select.onchange = () => onChange(select.value);
  wrap.append(select);
  return wrap;
}

function renderAttempt(state: KickoffState, onAction: (action: Action) => void): HTMLElement {
  const found = findAttempt(PROGRESS_RECORDS, state.attemptId || "");
  const card = el("section", { class: "release-card", id: "attempt-detail" });
  card.append(el("h2", {}, "Attempt"));
  if (!found) {
    card.append(el("p", {}, "That attempt is not in the synthetic fixture."));
  } else {
    const item = assignmentById(found.attempt.assignmentId);
    card.append(el("p", {}, `Student: ${found.student.name}`));
    card.append(el("p", {}, `Assignment: ${item?.title || found.attempt.assignmentId}`));
    card.append(el("p", { class: "mono" }, found.attempt.assignmentId));
    card.append(el("p", {}, `Section: ${sectionLabel(found.student.sectionId)}`));
    card.append(el("p", {}, `Status: ${found.attempt.status}`));
    card.append(el("p", {}, `Started: ${formatHstLabel(found.attempt.startedAt)}`));
    card.append(el("p", {}, "No item text and no answer key are stored in this prototype."));
  }
  card.append(button("Close attempt", { id: "close-attempt" }, () => onAction({ type: "closeAttempt" })));
  return card;
}

function renderSettings(main: HTMLElement): void {
  main.append(el("p", { class: "kicker" }, "SETTINGS"));
  main.append(el("h1", {}, "Settings"));
  main.append(el("p", {}, `${COURSE_NAME}. Cohort: ${COHORT_NAME}.`));
  main.append(el("p", {}, "Cross-phase gain is deferred until POST is in scope. Existing matching rules stay in place."));
  main.append(el("p", {}, "CSV ingestion and account provisioning are deferred. People shows a fixed synthetic review list."));
  main.append(el("p", { id: "backend-gap" }, BACKEND_GAP));
}

function renderStudentHome(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  const clock = clockFor(state);
  main.append(el("p", { class: "kicker" }, "STUDENT HOME"));
  main.append(el("h1", {}, COURSE_NAME));
  main.append(el("p", {}, `Cohort: ${COHORT_NAME}. Section: ${sectionLabel(clock.sectionId)}.`));
  if (state.mode === "student") {
    const tools = el("div", { class: "toolbar" });
    tools.append(selectFilter("student-section", "Section", SECTIONS.map((section) => [section.id, section.label]), clock.sectionId, (value) => onAction({ type: "setStudentClock", sectionId: value as SectionId })));
    const dateLabel = el("label", { for: "student-date" }, "Simulated date");
    const date = el("input", { id: "student-date", type: "datetime-local" }) as HTMLInputElement;
    date.value = toLocalInput(clock.date);
    date.onchange = () => onAction({ type: "setStudentClock", date: fromLocalInput(date.value) });
    tools.append(dateLabel, date);
    main.append(tools);
  }
  const task = nextTask(state, clock.sectionId, clock.date);
  const card = el("section", { class: "release-card", id: "next-task" });
  card.append(el("h2", {}, "Next task"));
  if (!task) {
    card.append(el("p", { id: "next-task-title" }, "No task is open for this section on this date."));
  } else {
    card.append(el("p", { id: "next-task-title", "data-assignment-id": task.id }, task.title));
    card.append(el("p", {}, task.kind === "pre" ? "PRE · Start kickoff pre-tests" : "Essay"));
    card.append(button("Open", { id: "open-next-task" }, () => onAction({ type: "openItem", assignmentId: task.id })));
  }
  main.append(card);
}

function renderTests(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void, student: boolean): void {
  main.append(el("p", { class: "kicker" }, "TESTS"));
  main.append(el("h1", {}, "Tests"));
  main.append(el("p", {}, "These are the same assignments as Modules."));
  const view = clockFor(state);
  const wrap = el("div", { class: "table-wrap" });
  const table = el("table");
  const body = el("tbody");
  for (const item of testList()) {
    body.append(itemRow(item, state, view.sectionId, view.date, onAction, student));
  }
  table.append(body);
  wrap.append(table);
  main.append(wrap);
}

function renderFixture(main: HTMLElement, state: KickoffState, onAction: (action: Action) => void): void {
  const item = assignmentById(state.fixtureId || "");
  const prompt = FIXTURE_PROMPTS[state.fixtureId || ""];
  main.append(el("p", { class: "kicker" }, "SYNTHETIC FIXTURE"));
  main.append(el("h1", {}, item?.title || "Fixture"));
  if (item) main.append(el("p", { class: "mono", "data-assignment-id": item.id }, item.id));
  main.append(el("p", {}, prompt?.prompt || "This fixture is not available."));
  if (prompt) {
    for (const choice of prompt.choices) main.append(el("p", {}, choice));
  }
  const submit = button("Submit", { id: "fixture-submit" }, () => {});
  submit.disabled = true;
  main.append(el("p", {}, "Read-only. This does not score and does not write."));
  main.append(submit);
  main.append(button("Back", { id: "fixture-back" }, () => {
    if (state.mode === "instructor") onAction({ type: "nav", screen: "modules" });
    else onAction({ type: "studentNav", screen: "student-tests" });
  }));
}

