import type { DashboardSnapshot } from "../types";
import { PUBLISHED_LESSONS, type PublishedLesson } from "../teaching";
import { formatHstLabel, hstInputToIso, isoToHstInput } from "../programs/hst";
import { SPRING_INSTRUCTOR_LESSONS, usesSpringSchedule, WALKTHROUGH_KICKOFF } from "../spring/schedule";
import { lessonRecords, lessonWorkText } from "../reports/lesson-status";
import { el } from "./dom";
import { infoDialog } from "./dialogs";
import { pageHeading } from "./help";

export type LessonDraft = {
  lessonId: string;
  enabled: boolean;
  sortOrder: number;
  openAt: string;
  closeAt: string;
  requirePre: boolean;
};

function springLessonHref(pack: PublishedLesson, index: number): string {
  if (!pack.linked && pack.lessonId === "spring-technology@2027") return "";
  if (pack.lessonId.startsWith("ment-")) {
    return `https://5ninefish.github.io/lesson-quiz/lessons/${pack.slug}/`;
  }
  if (!pack.lessonId) return "";
  const number = String(index + 1).padStart(2, "0");
  return `https://5ninefish.github.io/lesson-quiz/lessons/spring-2027/pack.html?id=${number}`;
}

export function renderLessons(
  main: HTMLElement,
  snap: DashboardSnapshot,
  programId: string,
  writeEnabled: boolean,
  onSave: (programId: string, lessons: LessonDraft[]) => void,
  onRegister: () => void,
): void {
  pageHeading(main, "Lessons", "lessons");
  const program = snap.programs.find((item) => item.programId === programId);
  main.append(el("p", { class: "muted" }, "Each card starts collapsed. Open it to set when the lesson is available. Times are Hawaii time. PRE and POST are on Tests. A student's lessons are on Roster."));
  main.append(el("p", {}, program ? `${program.programName} (${program.programId})` : "Choose a program in the top menu."));
  const register = el("button", { type: "button", id: "btn-register-lessons" }, "Register published lessons");
  register.disabled = !writeEnabled;
  register.onclick = () => onRegister();
  main.append(register);
  if (!program) return;

  const saved = new Map(snap.programLessons.filter((row) => row.programId === programId).map((row) => [row.lessonId, row]));
  const catalog = new Map(snap.lessonCatalog.map((row) => [row.lessonId, row]));
  const packs: PublishedLesson[] = usesSpringSchedule(programId) ? SPRING_INSTRUCTOR_LESSONS : PUBLISHED_LESSONS;
  const form = el("div", { id: "lesson-editor" });
  packs.forEach((pack, index) => {
    const row = saved.get(pack.lessonId);
    const recorded = catalog.get(pack.lessonId);
    const card = el("details", { class: "program-card" });
    card.append(el("summary", {}, pack.title));
    const status = recorded ? recorded.status : "not registered";
    const link = pack.linked
      ? `PRE and POST use ${pack.assessmentId}.`
      : usesSpringSchedule(programId)
        ? (pack.lessonId === "spring-technology@2027" ? "Instructor-led. No self-paced activity and no test." : "No assessment.")
        : "No official assessment is linked. SCI-CORAL stays the 3D printing bank.";
    card.append(el("p", { class: "muted" }, `${pack.lessonId} · version ${pack.version} · catalog ${status}. ${link}`));
    if (usesSpringSchedule(programId)) {
      const kickoffMs = Date.parse(WALKTHROUGH_KICKOFF);
      const openMs = Date.parse(row?.openAt || "");
      const releaseWord = pack.lessonId === "spring-technology@2027"
        ? "Instructor-led"
        : (!Number.isNaN(openMs) && openMs > kickoffMs ? "Upcoming" : "Open");
      card.append(el("p", { class: "walkthrough-release" }, releaseWord));
      const actions = el("p", { class: "lesson-open" });
      const href = springLessonHref(pack, index);
      if (href) {
        const openLesson = el("a", { href, id: `open-lesson-${pack.slug}` }, "Open lesson") as HTMLAnchorElement;
        openLesson.target = "_blank";
        openLesson.rel = "noopener";
        actions.append(openLesson);
      }
      card.append(actions);
    }
    const enable = el("input", { type: "checkbox", id: `lesson-on-${pack.slug}` }) as HTMLInputElement;
    enable.dataset.lessonId = pack.lessonId;
    enable.checked = !!row?.enabled;
    const enableLabel = el("label", {}, "Enabled ");
    enableLabel.append(enable);
    const sort = el("input", { type: "number", id: `lesson-sort-${pack.slug}`, value: String(row?.sortOrder || index + 1) }) as HTMLInputElement;
    sort.style.width = "5rem";
    const open = el("input", { type: "datetime-local", id: `lesson-open-${pack.slug}`, value: isoToHstInput(row?.openAt || "") }) as HTMLInputElement;
    const close = el("input", { type: "datetime-local", id: `lesson-close-${pack.slug}`, value: isoToHstInput(row?.closeAt || "") }) as HTMLInputElement;
    card.append(el("p", { class: "muted" }, `Opens ${formatHstLabel(row?.openAt || "")}. Closes ${formatHstLabel(row?.closeAt || "")}.`));
    const require = el("input", { type: "checkbox", id: `lesson-pre-${pack.slug}` }) as HTMLInputElement;
    require.checked = !!row?.requirePre;
    require.disabled = !pack.linked;
    const requireLabel = el("label", {}, "Require a submitted PRE before activities ");
    requireLabel.append(require);
    card.append(enableLabel, el("label", {}, "Order "), sort, open, close, requireLabel);
    form.append(card);
  });
  const save = el("button", { type: "button", class: "primary", id: "btn-save-lessons" }, "Save lessons");
  save.disabled = !writeEnabled;
  save.onclick = () => onSave(programId, readLessonDrafts());
  form.append(save);
  main.append(form);
}

function storedTime(value: string): string {
  if (!value) return "";
  return hstInputToIso(value) || value;
}

export function readLessonDrafts(): LessonDraft[] {
  const boxes = [...document.querySelectorAll<HTMLInputElement>("input[id^='lesson-on-']")];
  return boxes.map((enabled, index) => {
    const slug = enabled.id.slice("lesson-on-".length);
    const sort = document.getElementById(`lesson-sort-${slug}`) as HTMLInputElement | null;
    const open = document.getElementById(`lesson-open-${slug}`) as HTMLInputElement | null;
    const close = document.getElementById(`lesson-close-${slug}`) as HTMLInputElement | null;
    const require = document.getElementById(`lesson-pre-${slug}`) as HTMLInputElement | null;
    return {
      lessonId: enabled.dataset.lessonId || slug,
      enabled: Boolean(enabled.checked),
      sortOrder: Number(sort?.value || index + 1),
      openAt: storedTime(open?.value || ""),
      closeAt: storedTime(close?.value || ""),
      requirePre: Boolean(require?.checked),
    };
  });
}
