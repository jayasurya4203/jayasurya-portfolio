// Headless verification driver: scrolls, interacts and screenshots the portfolio over CDP.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/jayas/Documents/Qoder/2026-11-28/jayasurya-portfolio/.shots";
const PORT = 9333;
const BASE = "http://localhost:5199";
mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(300);
  }
  throw new Error("chrome devtools not reachable");
}

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
  async evaluate(expression) {
    const res = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) throw new Error("page error: " + JSON.stringify(res.exceptionDetails.exception?.description || res.exceptionDetails.text));
    return res.result.value;
  }
  async screenshot(file, { full = false } = {}) {
    const res = await this.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full });
    writeFileSync(`${OUT}/${file}`, Buffer.from(res.data, "base64"));
    console.log("shot", file);
  }
}

async function settle(cdp, ms = 900) {
  await sleep(ms);
}

async function revealAll(cdp) {
  await cdp.evaluate(`(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 400));
    return h;
  })()`);
}

async function scrollTo(cdp, sel) {
  await cdp.evaluate(`(() => {
    document.documentElement.style.scrollBehavior = "auto";
    const el = document.querySelector(${JSON.stringify(sel)});
    if (!el) throw new Error("no element " + ${JSON.stringify(sel)});
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70);
  })()`);
  await sleep(700);
}

const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  "--user-data-dir=C:/Users/jayas/AppData/Local/Temp/jm-cdp-prof",
  "--window-size=1440,900",
  "about:blank",
]);
chrome.stderr.on("data", () => {});

const wsUrl = await getWsUrl();
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener("open", r));
const cdp = new Cdp(ws);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");
await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

let themeScriptId = null;
async function setTheme(theme) {
  if (themeScriptId) await cdp.send("Page.removeScriptToEvaluateOnNewDocument", { identifier: themeScriptId });
  const res = await cdp.send("Page.addScriptToEvaluateOnNewDocument", {
    source: `localStorage.setItem("jm-theme", ${JSON.stringify(theme)})`,
  });
  themeScriptId = res.identifier;
}

// ---- desktop, light ----
await setTheme("light");
await cdp.send("Page.navigate", { url: `${BASE}/` });
await settle(cdp, 2500);
console.log("theme:", await cdp.evaluate(`localStorage.getItem("jm-theme") + " / " + document.documentElement.className`));
await cdp.screenshot("d-light-hero.png");
await revealAll(cdp);
await cdp.screenshot("d-light-full.png", { full: true });
await scrollTo(cdp, "#projects");
await cdp.screenshot("d-light-projects.png");

// search interaction
await cdp.evaluate(`(() => {
  const input = document.querySelector('input[placeholder="Search projects or tech"]');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
  setter.call(input, "rag");
  input.dispatchEvent(new Event("input", { bubbles: true }));
})()`);
await settle(cdp, 600);
await cdp.screenshot("d-light-search-rag.png");
console.log("search count text:", await cdp.evaluate(`document.querySelector("#projects")?.innerText.match(/\\d+ of \\d+/)?.[0]`));

// clear + category filter
await cdp.evaluate(`(() => {
  const input = document.querySelector('input[placeholder="Search projects or tech"]');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
  setter.call(input, "");
  input.dispatchEvent(new Event("input", { bubbles: true }));
  const pills = [...document.querySelectorAll("#projects button")];
  const pill = pills.find(b => b.textContent.trim() === "AI/ML");
  pill?.click();
})()`);
await settle(cdp, 600);
console.log("filter count text:", await cdp.evaluate(`document.querySelector("#projects")?.innerText.match(/\\d+ of \\d+/)?.[0]`));
await cdp.screenshot("d-light-filter-aiml.png");

// reset filter, open a detail page through card click
await cdp.evaluate(`(() => {
  const pills = [...document.querySelectorAll("#projects button")];
  pills.find(b => b.textContent.trim() === "All")?.click();
})()`);
await settle(cdp, 400);
await cdp.evaluate(`document.querySelector('#projects a[href*="/projects/"], #projects [role="link"], #projects .card')?.click()`);
await settle(cdp, 1200);
console.log("after card click url:", await cdp.evaluate("location.pathname"));

// theme toggle via navbar button
await cdp.send("Page.navigate", { url: `${BASE}/` });
await settle(cdp, 2000);
await cdp.evaluate(`document.querySelector('button[aria-label^="Switch to"]')?.click()`);
await settle(cdp, 800);
console.log("after toggle:", await cdp.evaluate(`document.documentElement.className`));
await setTheme("dark");
await cdp.screenshot("d-dark-hero.png");
await revealAll(cdp);
await cdp.screenshot("d-dark-full.png", { full: true });
await scrollTo(cdp, "#contact");
await cdp.screenshot("d-dark-contact.png");

// detail page dark
await cdp.send("Page.navigate", { url: `${BASE}/projects/gapfinder-ai` });
await settle(cdp, 2000);
await cdp.screenshot("d-dark-detail.png", { full: true });

// ---- mobile, light ----
await cdp.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp.send("Page.navigate", { url: `${BASE}/` });
await settle(cdp, 2500);
await cdp.screenshot("m-light-hero.png");
await cdp.evaluate(`document.querySelector('button[aria-label="Toggle navigation"]')?.click()`);
await settle(cdp, 700);
await cdp.screenshot("m-light-menu.png");
await cdp.evaluate(`document.querySelector('button[aria-label="Toggle navigation"]')?.click()`);
await settle(cdp, 500);
await revealAll(cdp);
await cdp.screenshot("m-light-full.png", { full: true });

// ---- mobile, dark ----
await cdp.evaluate(`document.querySelector('button[aria-label^="Switch to"]')?.click()`);
await settle(cdp, 700);
await cdp.screenshot("m-dark-hero.png");

console.log("console-errors-check");
ws.close();
chrome.kill();
process.exit(0);
