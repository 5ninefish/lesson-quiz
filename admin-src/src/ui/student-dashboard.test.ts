import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { afterEach, expect, it, vi } from "vitest";

const dashboardHtml = readFileSync("index.html", "utf8");
const dashboards: Window[] = [];
const assigned = {
  ok: true,
  programId: "fall",
  programs: ["fall", "teach"],
  programNames: { fall: "Fall cohort", teach: "Teaching sandbox" },
};

function openDashboard(reply: (program: string) => object, query = "") {
  const window: Window = new JSDOM(dashboardHtml, {
    url: "https://school.example/lesson-quiz/" + query,
    runScripts: "dangerously",
    beforeParse(window: Window) {
      window.fetch = vi.fn(async (_url, options) => {
        const request = options?.body ? JSON.parse(String(options.body)) : null;
        return new Response(JSON.stringify(request ? reply(request.programId) : { lessons: [] }));
      });
    },
  }).window;
  dashboards.push(window);
  (window.document.getElementById("username") as HTMLInputElement).value = "learner";
  (window.document.getElementById("password") as HTMLInputElement).value = "fixture-only";
  const login = (window as Window & { login(): Promise<void> }).login;
  return { window, login };
}

afterEach(() => {
  for (const window of dashboards.splice(0)) window.close();
});

it("keeps other phases and programs visible when one assessment is on a lesson card", async () => {
  const fallPre = { testId: "SCI-CS", phase: "PRE", title: "Fall PRE", state: "open" };
  const fallPost = { ...fallPre, phase: "POST", title: "Fall POST standalone" };
  const teachingPre = { ...fallPre, title: "Teaching PRE standalone" };
  const lesson = {
    lessonId: "sci-cs@fixture",
    title: "Fall science lesson",
    status: "PUBLISHED",
    pre: { ...fallPre, linked: true, submitted: false },
  };
  const { window, login } = openDashboard(program => {
    if (!program) return { ...assigned, needProgram: true };
    if (program === "fall") return { ...assigned, tests: [fallPre, fallPost], lessons: [lesson] };
    return { ...assigned, programId: "teach", tests: [teachingPre], lessons: [] };
  });

  await login();

  const grid = window.document.getElementById("lesson-grid")?.textContent;
  expect(grid).toContain("Fall science lesson");
  expect(grid).toContain("Fall POST standalone");
  expect(grid).toContain("Teaching PRE standalone");
  expect(grid).not.toContain("Fall PRE");
});

it("leaves sign-in visible when the primary cohort request fails", async () => {
  const { window, login } = openDashboard(program => (
    program ? { error: "service_unavailable" } : { ...assigned, needProgram: true }
  ));

  await login();

  expect(window.document.getElementById("view-login")?.classList.contains("hidden")).toBe(false);
  expect(window.document.getElementById("login-error")?.textContent).toContain("Could not load your assigned work");
  expect(window.sessionStorage.getItem("hokulani-dashboard-session")).toBeNull();
});

it("refreshes saved work when the student returns from a lesson", async () => {
  let title = "Original science lesson";
  const { window, login } = openDashboard(() => ({
    ...assigned,
    programs: ["fall"],
    tests: [],
    lessons: [{ lessonId: "sci-cs@fixture", title, status: "PUBLISHED" }],
  }));
  await login();
  expect(window.document.getElementById("lesson-grid")?.textContent).toContain(title);
  title = "Updated science lesson";
  window.sessionStorage.setItem("hokulani-dashboard-refresh", "1");

  window.dispatchEvent(new window.document.defaultView!.Event("pageshow"));

  await vi.waitFor(() => {
    expect(window.document.getElementById("lesson-grid")?.textContent).toContain(title);
    expect(window.sessionStorage.getItem("hokulani-dashboard-refresh")).toBeNull();
  });
});

it("keeps the Correct column in the public sample empty", () => {
  const sample = readFileSync("questions-data.csv", "utf8");
  const [header, ...rows] = sample.trimEnd().split(/\r?\n/);
  expect(header.endsWith(",Correct")).toBe(true);
  expect(rows.length).toBeGreaterThan(0);
  expect(rows.filter(row => !row.endsWith(",")).length).toBe(0);
});
