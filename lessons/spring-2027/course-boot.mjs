import * as course from "./course.mjs";
import * as staffPreview from "./staff-preview.mjs";
window.HokuSpring = course;
window.HokuStaffPreview = staffPreview;
if (window.HokuDash && document.getElementById("portal") && !document.getElementById("portal").classList.contains("hidden") && window.renderLessonGrid) {
  window.renderLessonGrid();
}
if (window.HokuDash) window.HokuDash.startStaffPreviewIfNeeded();
