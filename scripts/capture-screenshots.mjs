// Captures full-page Week 8 submission screenshots (desktop, tablet, mobile) using
// headless Chrome/Edge via the DevTools protocol. No extra npm packages needed (Node 22+).
//
// Usage: start the dev server (npm run dev), then run:  node scripts/capture-screenshots.mjs
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = process.env.BASE_URL || "http://localhost:5173";
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "screenshots", "week-8");
const PORT = 9333;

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

// [file, device, path, fullPage]
const shots = [
  ["desktop-01-home.png", "desktop", "/", true],
  ["desktop-02-about.png", "desktop", "/about", true],
  ["desktop-03-notices.png", "desktop", "/notices", true],
  ["desktop-04-notice-read-more.png", "desktop", "/notices?notice=1", false],
  ["desktop-05-programs.png", "desktop", "/programs", true],
  ["desktop-06-program-details.png", "desktop", "/programs/1", true],
  ["desktop-07-program-not-found.png", "desktop", "/programs/99", true],
  ["desktop-08-contact.png", "desktop", "/contact", true],
  ["desktop-09-404.png", "desktop", "/does-not-exist", true],
  ["tablet-01-home.png", "tablet", "/", true],
  ["tablet-02-notices.png", "tablet", "/notices", true],
  ["tablet-03-programs.png", "tablet", "/programs", true],
  ["mobile-01-home.png", "mobile", "/", true],
  ["mobile-02-about.png", "mobile", "/about", true],
  ["mobile-03-notices.png", "mobile", "/notices", true],
  ["mobile-04-programs.png", "mobile", "/programs", true],
  ["mobile-05-program-details.png", "mobile", "/programs/1", true],
  ["mobile-06-contact.png", "mobile", "/contact", true],
  ["mobile-07-menu-open.png", "mobile", "/", false, "openMenu"],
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
  const pending = new Map();
  ws.addEventListener("message", ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, (msg) => (msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) =>
    (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

  for (const [file, deviceName, path, fullPage, action] of shots) {
    const device = devices[deviceName];
    const metrics = { width: device.width, height: device.height, deviceScaleFactor: 1, mobile: device.mobile };
    await send("Emulation.setDeviceMetricsOverride", metrics);
    await send("Page.navigate", { url: `${BASE_URL}${path}` });
    await sleep(1500);

    if (action === "openMenu") {
      await evaluate(`document.querySelector('[aria-controls="mobile-menu"]').click()`);
      await sleep(800);
    }

    if (fullPage) {
      // Grow the viewport to the full page height so every scroll-reveal section is visible.
      const height = await evaluate("document.documentElement.scrollHeight");
      await send("Emulation.setDeviceMetricsOverride", { ...metrics, height });
      await sleep(1200);
    }

    const { data } = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(OUT_DIR, file), Buffer.from(data, "base64"));
    console.log(`✓ ${file}`);
  }

  ws.close();
} finally {
  proc.kill();
  await sleep(500);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
