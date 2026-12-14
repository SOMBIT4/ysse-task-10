// Captures the Week 9 submission screenshots (dynamic notices & events, loading / error / empty
// states, search & filtering) using headless Chrome/Edge via the DevTools protocol.
// No extra npm packages needed (Node 22+).
//
// Usage: start the mock API (npm run api) and the dev server (npm run dev), then run:
//   npm run screenshots
//
// Loading, error and empty states are produced by intercepting requests to the API in the
// headless browser (holding them, failing them, or answering with []), so the real JSON Server
// does not need to be stopped or swapped while capturing.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = process.env.BASE_URL || "http://localhost:5173";
const API_PATTERN = process.env.API_PATTERN || "http://localhost:3000/*";
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "screenshots", "week-9");
const PORT = 9334;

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
  mobile: { width: 390, height: 844, mobile: true },
};

// Browser-side helpers injected before each action.
const helpers = `
  window.__click = (label) =>
    [...document.querySelectorAll("main button")].find((b) => b.textContent.trim() === label).click();
  window.__type = (value) => {
    const input = document.querySelector("main input[type=search]");
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };
  window.__select = (value) => {
    const select = document.querySelector("main select");
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set.call(select, value);
    select.dispatchEvent(new Event("change", { bubbles: true }));
  };
  window.__scrollTo = (selector) => {
    const el = document.querySelector(selector);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: "instant" });
  };
`;

// api: "live" (real JSON Server) | "hold" (request never answers → loading state)
//      | "empty" (answers []) | "error" (connection refused)
const shots = [
  { file: "01-home-latest-notices-upcoming-events.png", path: "/", fullPage: true },
  { file: "02-notices-page.png", path: "/notices", fullPage: true },
  { file: "03-notice-read-more.png", path: "/notices?notice=1" },
  { file: "04-events-page.png", path: "/events", fullPage: true },
  {
    file: "05-notices-search-and-category.png",
    path: "/notices",
    action: `__type("internship"); __click("Internship Notice");`,
    scrollTo: "main input[type=search]",
  },
  {
    file: "06-notices-sorted-oldest-first.png",
    path: "/notices",
    action: `__select("oldest");`,
    scrollTo: "main input[type=search]",
  },
  {
    file: "07-notices-no-results.png",
    path: "/notices",
    action: `__type("scholarship"); __click("Recruitment Notice");`,
    scrollTo: "main input[type=search]",
  },
  {
    file: "08-events-filter-category-upcoming.png",
    path: "/events",
    action: `__click("Workshop"); __click("Upcoming");`,
    scrollTo: '[aria-label="Filter events by date"]',
  },
  {
    file: "09-events-filter-past.png",
    path: "/events",
    action: `__click("Past");`,
    scrollTo: '[aria-label="Filter events by date"]',
  },
  {
    file: "10-events-no-matching-results.png",
    path: "/events",
    action: `__click("Summit"); __click("Past");`,
    scrollTo: '[aria-label="Filter events by date"]',
  },
  { file: "11-loading-state-notices.png", path: "/notices", api: "hold", scrollTo: "main section:nth-of-type(2)" },
  { file: "12-loading-state-events.png", path: "/events", api: "hold", scrollTo: "main section:nth-of-type(2)" },
  { file: "13-loading-state-home.png", path: "/", api: "hold", scrollTo: "[role=status]" },
  { file: "14-error-state-notices.png", path: "/notices", api: "error", scrollTo: "main section:nth-of-type(2)" },
  { file: "15-error-state-events.png", path: "/events", api: "error", scrollTo: "main section:nth-of-type(2)" },
  { file: "16-error-state-home.png", path: "/", api: "error", fullPage: true },
  { file: "17-empty-state-notices.png", path: "/notices", api: "empty", scrollTo: "main section:nth-of-type(2)" },
  { file: "18-empty-state-events.png", path: "/events", api: "empty", scrollTo: "main section:nth-of-type(2)" },
  { file: "19-empty-state-home.png", path: "/", api: "empty", fullPage: true },
  { file: "mobile-01-home.png", device: "mobile", path: "/", fullPage: true },
  { file: "mobile-02-notices.png", device: "mobile", path: "/notices", fullPage: true },
  { file: "mobile-03-events.png", device: "mobile", path: "/events", fullPage: true },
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
    // Intercepted API request: answer according to the current mode.
    if (msg.method === "Fetch.requestPaused") {
      const { requestId } = msg.params;
      if (apiMode === "hold") return; // never answer → app stays in its loading state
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
    await sleep(1800);
    await evaluate(helpers);

    if (shot.action) {
      await evaluate(shot.action);
      await sleep(1000);
    }
    if (shot.scrollTo) {
      await evaluate(`__scrollTo(${JSON.stringify(shot.scrollTo)})`);
      await sleep(900);
    }
    if (shot.fullPage) {
      // Grow the viewport to the full page height so every scroll-reveal section is visible.
      const height = await evaluate("document.documentElement.scrollHeight");
      await send("Emulation.setDeviceMetricsOverride", { ...metrics, height });
      await sleep(1200);
    }

    const { data } = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(OUT_DIR, shot.file), Buffer.from(data, "base64"));
    console.log(`✓ ${shot.file}`);

    // Release any held requests before moving on.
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
