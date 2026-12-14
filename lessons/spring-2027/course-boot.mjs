import * as course from "./course.mjs";
window.HokuSpring = course;
if (window.HokuDash && document.getElementById("portal") && !document.getElementById("portal").classList.contains("hidden") && window.renderLessonGrid) {
  window.renderLessonGrid();
}
if (window.HokuDash) window.HokuDash.startStaffPreviewIfNeeded();
