import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { afterEach, expect, it, vi } from "vitest";
import * as springCourse from "../../../lessons/spring-2027/course.mjs";
import { PACKS, packPresentation } from "../../../lessons/spring-2027/packs.mjs";
import { PLAYS } from "../../../lessons/spring-2027/plays.mjs";

const dashboardHtml = readFileSync("index.html", "utf8");
const dashboards: Window[] = [];
const assigned = {
  ok: true,
  programId: "fall",
  programs: ["fall", "teach"],
  programNames: { fall: "Fall cohort", teach: "Teaching sandbox" },
};

function openDashboard(reply: (program: string) => object, query = "", savedSession: Record<string, string> = {}) {
  const window: Window = new JSDOM(dashboardHtml, {
    url: "https://school.example/lesson-quiz/" + query,
    runScripts: "dangerously",
    beforeParse(window: Window) {
      for (const [key, value] of Object.entries(savedSession)) window.sessionStorage.setItem(key, value);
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

it("opens practice inside the student dashboard with no sign-in or student request", () => {
  const { window } = openDashboard(() => ({ ok: false }));
  const page = window.document;
  expect(page.getElementById("guest-learning")?.classList.contains("hidden")).toBe(false);
  expect(page.getElementById("view-login")?.classList.contains("hidden")).toBe(true);
  expect(page.querySelector("#guest-learning iframe")?.getAttribute("src")).toBe("./lessons/spring-2027/index.html?v=spring-activities");
  expect(window.fetch).not.toHaveBeenCalled();
});

it.each(["?signin=1", "?program=fall&test=SCI-CS&phase=PRE", "?lesson=sci-cs"])(
  "keeps the enrolled-student entry point for %s",
  query => {
    const { window } = openDashboard(() => ({ ok: false }), query);
    const page = window.document;
    expect(page.getElementById("guest-learning")?.classList.contains("hidden")).toBe(true);
    expect(page.getElementById("view-login")?.classList.contains("hidden")).toBe(false);
    expect(page.querySelector("#guest-learning iframe")?.hasAttribute("src")).toBe(false);
  },
);

it("provides five spring activities and routes sign-in back to the dashboard entry", () => {
  const html = readFileSync("lessons/spring-2027/index.html", "utf8");
  const { window } = new JSDOM(html, {
    url: "https://school.example/lesson-quiz/lessons/spring-2027/",
    runScripts: "dangerously",
    beforeParse(window: Window) { window.fetch = vi.fn(); },
  });
  dashboards.push(window);
  const signIn = window.document.querySelector<HTMLAnchorElement>("a.student-signin");
  expect(signIn?.href).toBe("https://school.example/lesson-quiz/?signin=1");
  expect(signIn?.target).toBe("_top");
  const tests = window.document.querySelector<HTMLAnchorElement>("a.student-tests");
  expect(tests?.previousElementSibling?.textContent).toBe("Lessons");
  expect(tests?.textContent).toBe("Tests");
  expect(tests?.href).toBe("https://school.example/lesson-quiz/?view=tests");
  expect(tests?.target).toBe("_top");
  const lessonsTab = window.document.querySelector<HTMLButtonElement>('nav [data-view="catalog"]')!;
  lessonsTab.click();
  expect(window.document.getElementById("lesson")?.hidden).toBe(true);
  expect(window.document.getElementById("catalog-view")?.hidden).toBe(false);
  expect(window.document.querySelectorAll("#lesson-cards h2")).toHaveLength(17);
  expect(window.document.querySelectorAll("#lesson-cards button")).toHaveLength(5);
  (window.document.getElementById("statement-start") as HTMLButtonElement).click();
  expect(window.document.getElementById("page-title")?.textContent).toBe("Personal Statement");
  expect(window.document.querySelector("details.tutor summary")?.textContent).toBe("Ask for a hint");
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
  const teachingTitle = [...window.document.querySelectorAll("article h3")]
    .find(heading => heading.textContent === "Teaching PRE standalone");
  const start = teachingTitle?.closest("article")?.querySelector("button");
  expect(start?.textContent).toBe("Start PRE");
  start!.click();
  const request = vi.mocked(window.fetch).mock.lastCall?.[1]?.body;
  expect(JSON.parse(String(request))).toMatchObject({
    action: "auth_and_load", programId: "teach", testId: "SCI-CS", phase: "PRE",
  });
  await vi.waitFor(() => {
    expect(window.document.getElementById("quiz-loading")?.classList.contains("hidden")).toBe(true);
  });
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

it("clears the previous learner's unsaved drafts on sign-out", async () => {
  const { window, login } = openDashboard(() => ({ ...assigned, programs: ["fall"], tests: [], lessons: [] }));
  await login();
  window.sessionStorage.setItem("hokulani-draft:legacy", "{}");
  window.sessionStorage.setItem('hokulani-draft:["learner","fall","sci-cs@fixture"]', "{}");
  window.sessionStorage.setItem("other-application-setting", "keep");

  (window as Window & { logout(): void }).logout();

  expect(window.sessionStorage.getItem("hokulani-draft:legacy")).toBeNull();
  expect(window.sessionStorage.getItem('hokulani-draft:["learner","fall","sci-cs@fixture"]')).toBeNull();
  expect(window.sessionStorage.getItem("other-application-setting")).toBe("keep");
});

it("restores a lesson draft only for the signed-in learner and cohort", async () => {
  const lessonId = "ment-interviews@2026-10";
  const content = readFileSync("lessons/ment-interviews/content.json", "utf8");
  const reading = readFileSync("lessons/ment-interviews/reading.html", "utf8");
  const runner = readFileSync("lessons/runner.js", "utf8");
  const draft = JSON.stringify({ coach: {}, topics: { start: { fields: { ready: "1" }, pres: [] } } });
  async function readyChecked(username: string, programId: string) {
    const window: Window = new JSDOM('<main id="app"></main><script>window.HOKU_LESSON = ' + JSON.stringify(lessonId)
      + ';</script><script>' + runner + '</script>', {
      url: "https://school.example/lesson-quiz/lessons/ment-interviews/",
      runScripts: "dangerously",
      beforeParse(window: Window) {
        window.matchMedia = vi.fn(() => ({ matches: false }) as MediaQueryList);
        window.sessionStorage.setItem("hokulani-lesson-session", JSON.stringify({
          username, programId, lessonId, password: "fixture-only", api: "https://service.example/",
        }));
        window.sessionStorage.setItem("hokulani-draft:" + lessonId, draft);
        window.sessionStorage.setItem("hokulani-draft:" + JSON.stringify(["learner", "fall", lessonId]), draft);
        window.fetch = vi.fn(async url => {
          if (String(url).endsWith("content.json")) return new Response(content);
          if (String(url).endsWith("reading.html")) return new Response(reading);
          return new Response("{}", { status: 404 });
        });
      },
    }).window;
    dashboards.push(window);
    const ready = await vi.waitFor(() => {
      const input = window.document.querySelector<HTMLInputElement>('input[name="ready"]');
      expect(input).not.toBeNull();
      return input!;
    });
    return ready.checked;
  }

  expect(await readyChecked("another", "fall")).toBe(false);
  expect(await readyChecked("learner", "spring")).toBe(false);
  expect(await readyChecked("learner", "fall")).toBe(true);
});

it("keeps the Correct column in the public sample empty", () => {
  const sample = readFileSync("questions-data.csv", "utf8");
  const [header, ...rows] = sample.trimEnd().split(/\r?\n/);
  expect(header.endsWith(",Correct")).toBe(true);
  expect(rows.length).toBeGreaterThan(0);
  expect(rows.filter(row => !row.endsWith(",")).length).toBe(0);
});

it.each([
  ["?staffPreview=1", "Home"],
  ["?view=tests", "Tests"],
])("opens staff practice at %s without restoring a student session", async (query, tab) => {
  const { window } = openDashboard(() => ({ ok: false }), query, {
    "hokulani-staff-practice-active": "1",
    "hokulani-dashboard-session": JSON.stringify({ username: "old", password: "fixture" }),
    "hokulani-staff-preview-token": "fixture-token",
    "hokulani-dashboard-refresh": "1",
  });
  const page = window.document;
  expect(page.documentElement.classList.contains("staff-practice-loading")).toBe(true);
  expect(page.querySelector("#guest-learning iframe")?.hasAttribute("src")).toBe(false);
  expect(window.fetch).not.toHaveBeenCalled();

  const app = window as unknown as {
    eval(source: string): void;
    HokuSpring: typeof springCourse;
    HokuStaffPreview: { readToken(): string; loadContract(token: string): Promise<object> };
    HokuDash: { startStaffPreviewIfNeeded(): Promise<void> };
  };
  app.HokuSpring = springCourse;
  app.HokuStaffPreview = {
    readToken: () => "fixture-token",
    loadContract: async () => ({
      ok: true, programId: "tier-2-spring-2027", programName: "Tier 2 Spring 2027",
      lessons: [], tests: [],
    }),
  };
  app.eval(readFileSync("lessons/spring-2027/dashboard.js", "utf8"));
  await app.HokuDash.startStaffPreviewIfNeeded();
  expect(page.documentElement.classList.contains("staff-practice-loading")).toBe(false);
  expect(page.getElementById("portal")?.classList.contains("hidden")).toBe(false);
  expect(page.getElementById("staff-preview-banner")?.textContent).toContain("Staff practice");
  expect(page.querySelector("#student-nav [aria-current='page']")?.textContent).toBe(tab);
  window.dispatchEvent(new (window as unknown as { Event: typeof Event }).Event("pageshow"));
  expect(window.fetch).not.toHaveBeenCalled();
  expect(page.querySelector("#guest-learning iframe")?.hasAttribute("src")).toBe(false);
});

it("leaves a normal visitor on the student landing page with an unused staff token", () => {
  const { window } = openDashboard(() => ({ ok: false }), "", {
    "hokulani-staff-preview-token": "fixture-token",
  });
  expect(window.document.documentElement.classList.contains("staff-practice-loading")).toBe(false);
  expect(window.document.querySelector("#guest-learning iframe")?.getAttribute("src")).toBe("./lessons/spring-2027/index.html?v=spring-activities");
});

it("opens assigned Tests immediately after signing in from the public Tests link", async () => {
  const { window, login } = openDashboard(() => ({
    ok: true,
    programId: "fall",
    programs: ["fall"],
    programNames: { fall: "Fall cohort" },
    lessons: [],
    tests: [
      { testId: "SCI-CS", phase: "PRE", title: "Assigned PRE", state: "open" },
      { testId: "SCI-CS", phase: "POST", title: "Assigned POST", state: "upcoming" },
    ],
  }), "?view=tests");
  await login();
  const page = window.document;
  expect(page.querySelector("#student-nav [aria-current='page']")?.textContent).toBe("Tests");
  expect(page.getElementById("lesson-grid")?.textContent).toContain("Assigned PRE");
  expect(page.getElementById("lesson-grid")?.textContent).toContain("Assigned POST");
});

it("opens the first unsaved lesson step and updates progress when work is saved", async () => {
  const html = readFileSync("lessons/spring-2027/pack.html", "utf8");
  const { window } = new JSDOM(html, {
    url: "https://school.example/lesson-quiz/lessons/spring-2027/pack.html?id=04",
    runScripts: "dangerously",
    beforeParse(window: Window) { window.fetch = vi.fn(); },
  });
  dashboards.push(window);
  const [first, second] = PACKS["04"].topics;
  window.localStorage.setItem("hokulani-spring-pack-04", JSON.stringify({ [first.id]: "Saved answer" }));
  const script = readFileSync("lessons/spring-2027/pack.js", "utf8").split("\n").filter((line) => !line.startsWith("import ")).join("\n");
  (window as unknown as { Function: FunctionConstructor }).Function("PACKS", "packPresentation", "PLAYS", script)(PACKS, packPresentation, PLAYS);

  const page = window.document;
  expect(page.querySelector("progress")?.value).toBe(1);
  expect(page.querySelector("article:not([hidden]) h2")?.textContent).toBe(second.title);
  expect(page.querySelector("nav [aria-current='step']")?.textContent).toContain(second.title);
  const answer = page.querySelector<HTMLTextAreaElement>("article:not([hidden]) textarea")!;
  answer.value = "My second saved answer";
  page.querySelector<HTMLButtonElement>("article:not([hidden]) .primary")!.click();
  await vi.waitFor(() => expect(page.querySelector("progress")?.value).toBe(2));
  expect(JSON.parse(window.localStorage.getItem("hokulani-spring-pack-04") || "{}")[first.id]).toBe("Saved answer");
});
