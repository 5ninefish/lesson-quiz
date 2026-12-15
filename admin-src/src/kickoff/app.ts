import "../style.css";
import "./kickoff.css";
import { initialState, reduce, type Action, type KickoffState } from "./model";
import { mountKickoff } from "./render";

const root = document.getElementById("app");
if (root) {
  const params = new URLSearchParams(window.location.search);
  let state: KickoffState = initialState(params.get("role") === "student" ? "student" : "instructor");
  const paint = (focusId = ""): void => {
    mountKickoff(root, state, (action: Action) => {
      const nextFocus = action.type === "setPeopleReview"
        ? `people-review-${action.kind}`
        : (document.activeElement instanceof HTMLElement ? document.activeElement.id : "");
      state = reduce(state, action);
      paint(nextFocus);
    });
    if (focusId) document.getElementById(focusId)?.focus();
  };
  paint();
}
