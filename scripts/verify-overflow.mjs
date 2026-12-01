// Assert no horizontal overflow at common breakpoints and re-capture the mobile hero.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/jayas/Documents/Qoder/2026-11-28/jayasurya-portfolio/.shots";
const PORT = 9335;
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
  "--user-data-dir=C:/Users/jayas/AppData/Local/Temp/jm-cdp-prof3",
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

const widths = [
  { w: 360, h: 780, mobile: true },
  { w: 390, h: 844, mobile: true },
  { w: 768, h: 1024, mobile: true },
  { w: 1024, h: 800, mobile: false },
  { w: 1440, h: 900, mobile: false },
];
const routes = ["/", "/projects/gapfinder-ai", "/projects/iot-monitoring", "/nope-404"];

await send("Page.navigate", { url: `${BASE}/` });
await sleep(1200);

for (const route of routes) {
  for (const vp of widths) {
    await send("Emulation.setDeviceMetricsOverride", { width: vp.w, height: vp.h, deviceScaleFactor: 1, mobile: vp.mobile });
    await send("Page.navigate", { url: BASE + route });
    await sleep(1600);
    const res = await evaluate(`(() => {
      const d = document.documentElement;
      const wide = [...document.querySelectorAll("*")]
        .filter(el => el.getBoundingClientRect().right > d.clientWidth + 1)
        .slice(0, 3)
        .map(el => el.tagName + "." + String(el.className).slice(0, 60));
      return { scrollWidth: d.scrollWidth, clientWidth: d.clientWidth, wide };
    })()`);
    const bad = res.scrollWidth > res.clientWidth;
    console.log(`${route} @${vp.w}: scrollWidth=${res.scrollWidth} client=${res.clientWidth} ${bad ? "OVERFLOW " + JSON.stringify(res.wide) : "ok"}`);
  }
}

await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send("Page.navigate", { url: `${BASE}/` });
await sleep(2000);
const shot = async (file) => {
  const res = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${OUT}/${file}`, Buffer.from(res.data, "base64"));
  console.log("shot", file);
};
await shot("m-light-hero.png");

ws.close();
chrome.kill();
process.exit(0);
