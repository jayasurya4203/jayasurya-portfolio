// Verify round 2: photo hero, chatbot, contact profiles card, overflow.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/jayas/Documents/Qoder/2026-11-28/jayasurya-portfolio/.shots";
const PORT = 9336;
const BASE = "http://localhost:5199";
mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const page = (await res.json()).find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(300);
  }
  throw new Error("devtools unreachable");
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
    if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails.exception?.description || res.exceptionDetails.text));
    return res.result.value;
  }
  async screenshot(file, full = false) {
    const res = await this.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full });
    writeFileSync(`${OUT}/${file}`, Buffer.from(res.data, "base64"));
    console.log("shot", file);
  }
}

const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  "--user-data-dir=C:/Users/jayas/AppData/Local/Temp/jm-cdp-v2",
  "--window-size=1440,900",
  "about:blank",
]);
chrome.stderr.on("data", () => {});

const ws = new WebSocket(await getWsUrl());
await new Promise((r) => ws.addEventListener("open", r));
const cdp = new Cdp(ws);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");

let themeId = null;
async function setTheme(theme) {
  if (themeId) await cdp.send("Page.removeScriptToEvaluateOnNewDocument", { identifier: themeId });
  const res = await cdp.send("Page.addScriptToEvaluateOnNewDocument", {
    source: `localStorage.setItem("jm-theme", ${JSON.stringify(theme)})`,
  });
  themeId = res.identifier;
}

async function typeAndAsk(question) {
  await cdp.evaluate(`(() => {
    const input = document.querySelector('input[aria-label="Message the portfolio assistant"]');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setter.call(input, ${JSON.stringify(question)});
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  await cdp.evaluate(`document.querySelector('button[aria-label="Send message"]').click()`);
  await sleep(900);
}

async function scrollTo(sel) {
  await cdp.evaluate(`(() => {
    document.documentElement.style.scrollBehavior = "auto";
    const el = document.querySelector(${JSON.stringify(sel)});
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70);
  })()`);
  await sleep(700);
}

async function waitForReveals(min = 3, timeout = 12000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    const n = await cdp.evaluate(`document.querySelectorAll(".reveal.is-visible").length`);
    if (n >= min) return n;
    await sleep(250);
  }
  return -1;
}

// ---- desktop light ----
await setTheme("light");
await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await cdp.send("Page.navigate", { url: `${BASE}/` });
await sleep(2500);
console.log("reveals(light hero):", await waitForReveals());
await cdp.screenshot("v2-light-hero.png");

// chatbot
await cdp.evaluate(`document.querySelector('button[aria-label="Open portfolio assistant"]').click()`);
await sleep(600);
await typeAndAsk("Which projects use RAG?");
await cdp.screenshot("v2-chat-rag.png");
await typeAndAsk("What was the GVMC internship?");
await cdp.screenshot("v2-chat-gvmc.png");
console.log("bot messages:", await cdp.evaluate(`document.querySelectorAll('[role="dialog"] .rounded-2xl').length`));

// contact
await cdp.evaluate(`document.querySelector('button[aria-label="Close assistant"]').click()`);
await scrollTo("#contact");
await cdp.screenshot("v2-light-contact.png");

// ---- desktop dark ----
await setTheme("dark");
await cdp.send("Page.navigate", { url: `${BASE}/` });
await sleep(2200);
console.log("reveals(dark hero):", await waitForReveals());
await cdp.screenshot("v2-dark-hero.png");

// ---- mobile ----
await setTheme("light");
await cdp.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp.send("Page.navigate", { url: `${BASE}/` });
await sleep(2200);
console.log("reveals(mobile hero):", await waitForReveals());
await cdp.screenshot("v2-mobile-hero.png");
await cdp.evaluate(`document.querySelector('button[aria-label="Open portfolio assistant"]').click()`);
await sleep(500);
await typeAndAsk("skills");
await cdp.screenshot("v2-mobile-chat.png");

// ---- overflow assertions ----
for (const width of [360, 390, 768, 1024, 1440]) {
  await cdp.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
  await cdp.send("Page.navigate", { url: `${BASE}/` });
  await sleep(1500);
  await cdp.evaluate(
    `(async () => { const h = document.body.scrollHeight; for (let y = 0; y < h; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 500)); return h; })()`
  );
  const res = await cdp.evaluate(`(() => { const d = document.documentElement; return d.scrollWidth + "/" + d.clientWidth; })()`);
  console.log(`overflow @${width}: ${res} ${res.split("/")[0] > res.split("/")[1] ? "OVERFLOW!" : "ok"}`);
}

ws.close();
chrome.kill();
process.exit(0);
