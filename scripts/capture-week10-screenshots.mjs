// Captures the Week 10 submission screenshots (course listing, search & filters, course details,
// enrollment form, validation errors, confirmation, loading / error / empty states, and responsive
// layouts) using headless Chrome/Edge via the DevTools protocol. No extra npm packages needed (Node 22+).
//
// Usage: start the mock API (npm run api) and the dev server (npm run dev), then run:
//   npm run screenshots
//
// Loading, error and empty states are produced by intercepting requests to the API in the
// headless browser, so the real JSON Server does not need to be stopped while capturing.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = process.env.BASE_URL || "http://localhost:5173";
const API_PATTERN = process.env.API_PATTERN || "http://localhost:3000/*";
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "screenshots", "week-10");
const PORT = 9335;

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
]
  .filter(Boolean)
  .find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome/Edge not found. Set CHROME_PATH.");

const devices = {
  desktop: { width: 1440, height: 900, mobile: false },
  tablet: { width: 768, height: 1024, mobile: true },
  mobile: { width: 390, height: 844, mobile: true },
};

// Browser-side helpers injected before each action. Values are set through the native setters so
// React's onChange handlers fire exactly as they do for real typing.
const helpers = `
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__clickText = (text) =>
    [...document.querySelectorAll("button")].find((b) => b.textContent.includes(text)).click();
  window.__set = (id, value) => {
    const el = document.getElementById(id);
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement : el.tagName === "SELECT" ? HTMLSelectElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(proto.prototype, "value").set.call(el, value);
    el.dispatchEvent(new Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    el.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
  };
  window.__fillValid = async () => {
    __set("fullName", "Ayesha Rahman");
    __set("email", "ayesha.rahman@example.com");
    __set("phone", "+880 1712-345678");
    __set("institution", "Sample University");
    __set("educationLevel", "Undergraduate (Bachelor's)");
    __set("motivation", "I want to build responsive websites for student clubs and learn the fundamentals properly before moving on to frameworks.");
    __set("experience", "Built a small personal blog with HTML and CSS during a weekend workshop.");
    if (!document.getElementById("consent").checked) document.getElementById("consent").click();
    await __sleep(400);
  };
  window.__scrollTo = (selector, offset = 110) => {
    const el = document.querySelector(selector);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "instant" });
  };
`;

// api: "live" (real JSON Server) | "hold" (never answers → loading state)
//      | "empty" (answers []) | "error" (connection refused)
const shots = [
  // A. Course listing
  { file: "01-course-listing-page.png", path: "/courses", fullPage: true },
  { file: "02-course-listing-hero.png", path: "/courses" },
  { file: "03-course-cards-grid.png", path: "/courses", scrollTo: "ul[aria-label=Courses]" },

  // Search & filtering
  {
    file: "04-search-and-level-filter.png",
    path: "/courses?q=development&level=Beginner",
    scrollTo: "#catalog .rounded-3xl",
  },
  { file: "05-category-filter.png", path: "/courses?category=Technology", scrollTo: "#catalog .rounded-3xl" },
  {
    file: "06-search-category-level-combined.png",
    path: "/courses?q=skills&category=Communication&level=Beginner",
    scrollTo: "#catalog .rounded-3xl",
  },
  {
    file: "07-status-filter-and-sort.png",
    path: "/courses?status=Open&sort=duration-desc",
    scrollTo: "#catalog .rounded-3xl",
  },
  { file: "08-no-matching-courses.png", path: "/courses?q=robotics&level=Advanced", scrollTo: "#catalog .rounded-3xl" },
  {
    file: "09-compare-courses.png",
    path: "/courses",
    action: `
      const boxes = [...document.querySelectorAll("ul[aria-label=Courses] input[type=checkbox]")];
      boxes[0].click(); await __sleep(150); boxes[1].click(); await __sleep(150); boxes[4].click();
      await __sleep(600); __clickText("Compare 3/3");`,
  },

  // B. Course details
  { file: "10-course-details-web-development.png", path: "/courses/1", fullPage: true },
  { file: "11-course-details-ui-ux-design.png", path: "/courses/2", fullPage: true },
  { file: "12-course-details-data-analysis-placeholder.png", path: "/courses/3" },
  { file: "13-course-details-curriculum-accordion.png", path: "/courses/1", action: `__clickText("Expand all");`, scrollTo: "#curriculum", offset: 150 },
  { file: "14-course-details-closed-course.png", path: "/courses/9" },
  { file: "15-course-not-found.png", path: "/courses/999" },

  // D/E. Enrollment form + validation
  { file: "16-enrollment-form.png", path: "/courses/1/enroll", fullPage: true },
  {
    file: "17-validation-errors-empty-submit.png",
    path: "/courses/1/enroll",
    action: `__clickText("Review & Submit");`,
    scrollTo: "[role=alert]",
    offset: 150,
  },
  {
    file: "18-validation-invalid-email-phone.png",
    path: "/courses/1/enroll",
    action: `
      __set("fullName", "A1"); __set("email", "ayesha@mail"); __set("phone", "12345");
      __set("institution", "DU"); __set("motivation", "I like it."); await __sleep(300);`,
    scrollTo: "#fullName",
    offset: 230,
  },
  {
    file: "19-validation-missing-course-and-short-text.png",
    path: "/courses/1/enroll",
    action: `__set("courseId", ""); __set("motivation", "Because it looks fun."); __set("experience", "None"); await __sleep(300);`,
    scrollTo: "#courseId",
    offset: 200,
  },
  {
    file: "20-form-completed-progress.png",
    path: "/courses/1/enroll",
    action: `await __fillValid();`,
    scrollTo: "[role=progressbar]",
    offset: 200,
  },
  {
    file: "21-confirmation-dialog.png",
    path: "/courses/1/enroll",
    action: `await __fillValid(); __clickText("Review & Submit");`,
  },

  // F. Confirmation
  {
    file: "22-enrollment-confirmation.png",
    path: "/courses/1/enroll",
    action: `await __fillValid(); __clickText("Review & Submit"); await __sleep(700); __clickText("Confirm & Submit"); await __sleep(2200);`,
    fullPage: true,
  },

  // Loading / error / empty
  { file: "23-loading-state-courses.png", path: "/courses", api: "hold", scrollTo: "[role=status]", offset: 200 },
  { file: "24-error-state-courses.png", path: "/courses", api: "error", scrollTo: "[role=alert]", offset: 250 },
  { file: "25-empty-state-courses.png", path: "/courses", api: "empty", scrollTo: "#catalog" },
  { file: "26-home-featured-courses.png", path: "/", scrollTo: "ul[aria-label=Courses]", offset: 260 },

  // Responsive
  { file: "tablet-01-course-listing.png", device: "tablet", path: "/courses", fullPage: true },
  { file: "tablet-02-course-details.png", device: "tablet", path: "/courses/7", fullPage: true },
  { file: "mobile-01-course-listing.png", device: "mobile", path: "/courses", fullPage: true },
  { file: "mobile-02-course-details.png", device: "mobile", path: "/courses/2", fullPage: true },
  { file: "mobile-03-enrollment-form.png", device: "mobile", path: "/courses/2/enroll", fullPage: true },
  {
    file: "mobile-04-validation-errors.png",
    device: "mobile",
    path: "/courses/2/enroll",
    action: `__clickText("Review & Submit");`,
    scrollTo: "#fullName",
    offset: 160,
  },
  {
    file: "mobile-05-enrollment-confirmation.png",
    device: "mobile",
    path: "/courses/2/enroll",
    action: `await __fillValid(); __clickText("Review & Submit"); await __sleep(700); __clickText("Confirm & Submit"); await __sleep(2200);`,
    fullPage: true,
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = targets.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      /* Chrome still starting */
    }
    await sleep(200);
  }
  throw new Error("Could not connect to Chrome DevTools.");
}

mkdirSync(OUT_DIR, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "ysse-shots-"));
const proc = spawn(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--no-first-run",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  "about:blank",
]);

try {
  const ws = new WebSocket(await connect());
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));

  let nextId = 0;
  let apiMode = "live";
  const pending = new Map();
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, (msg) => (msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });

  ws.addEventListener("message", ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
      return;
    }
    if (msg.method === "Fetch.requestPaused") {
      const { requestId } = msg.params;
      if (apiMode === "hold") return;
      if (apiMode === "error") {
        send("Fetch.failRequest", { requestId, errorReason: "ConnectionRefused" }).catch(() => {});
      } else if (apiMode === "empty") {
        send("Fetch.fulfillRequest", {
          requestId,
          responseCode: 200,
          responseHeaders: [
            { name: "Content-Type", value: "application/json" },
            { name: "Access-Control-Allow-Origin", value: "*" },
          ],
          body: Buffer.from("[]").toString("base64"),
        }).catch(() => {});
      } else {
        send("Fetch.continueRequest", { requestId }).catch(() => {});
      }
    }
  });

  const evaluate = async (expression) =>
    (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

  await send("Fetch.enable", { patterns: [{ urlPattern: API_PATTERN }] });

  for (const shot of shots) {
    const device = devices[shot.device ?? "desktop"];
    const metrics = { width: device.width, height: device.height, deviceScaleFactor: 1, mobile: device.mobile };
    apiMode = shot.api ?? "live";

    await send("Emulation.setDeviceMetricsOverride", metrics);
    await send("Page.navigate", { url: `${BASE_URL}${shot.path}` });
    await sleep(2000);
    await evaluate(helpers);

    if (shot.action) {
      await evaluate(`(async () => { ${shot.action} })()`);
      await sleep(1000);
    }
    if (shot.scrollTo) {
      await evaluate(`__scrollTo(${JSON.stringify(shot.scrollTo)}, ${shot.offset ?? 110})`);
      await sleep(1000);
    }
    if (shot.fullPage) {
      const height = await evaluate("document.documentElement.scrollHeight");
      await send("Emulation.setDeviceMetricsOverride", { ...metrics, height });
      await sleep(1500);
    }

    const { data } = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(OUT_DIR, shot.file), Buffer.from(data, "base64"));
    console.log(`✓ ${shot.file}`);

    apiMode = "live";
    await send("Page.navigate", { url: "about:blank" });
    await sleep(200);
  }

  ws.close();
} finally {
  proc.kill();
  await sleep(500);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
