// Re-capture the project detail page after a scroll pass so reveal animations fire.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/jayas/Documents/Qoder/2026-11-28/jayasurya-portfolio/.shots";
const PORT = 9334;
const BASE = "http://localhost:5199";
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

const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  "--user-data-dir=C:/Users/jayas/AppData/Local/Temp/jm-cdp-prof2",
  "--window-size=1440,900",
  "about:blank",
]);
chrome.stderr.on("data", () => {});

const ws = new WebSocket(await getWsUrl());
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  }
});
const send = (method, params = {}) => {
  const myId = ++id;
  ws.send(JSON.stringify({ id: myId, method, params }));
  return new Promise((resolve, reject) => pending.set(myId, { resolve, reject }));
};
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

await send("Page.navigate", { url: `${BASE}/` });
await sleep(1500);
await send("Page.navigate", { url: `${BASE}/projects/gapfinder-ai` });
await sleep(2200);
await evaluate(`(async () => {
  document.documentElement.style.scrollBehavior = "auto";
  const h = document.body.scrollHeight;
  for (let y = 0; y <= h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 500));
  return h;
})()`);
const shot = async (file, full = false) => {
  const res = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full });
  writeFileSync(`${OUT}/${file}`, Buffer.from(res.data, "base64"));
  console.log("shot", file);
};
await shot("d-light-detail.png", true);
await evaluate(`window.scrollTo(0, document.querySelector("#main-content") ? 900 : 900)`);
await sleep(400);
await shot("d-light-detail-mid.png");

ws.close();
chrome.kill();
process.exit(0);
