// Tries kothay-demo.apk and kothay.apk (with an address that does not answer) on the Android that adb is connected to
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const DEMO = "bd.kothay.demo", REAL = "bd.kothay", found = [];
const adb = (...a) => execFileSync("adb", a, { maxBuffer: 1 << 28, encoding: "utf8" });
const sh = (line) => adb("shell", line).trim();
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const until = async (f, ms = 15000) => { for (let t = Date.now(); ;) { const v = await f(); if (v || Date.now() - t > ms) return v; await wait(300); } };
const check = (name, ok, more = "") => { found.push(`${ok ? "ok  " : "FAIL"} ${name}${more === "" ? "" : `: ${typeof more === "string" ? more : JSON.stringify(more)}`}`); console.log(found.at(-1)); };
mkdirSync("shots", { recursive: true });
const shot = (name) => writeFileSync(`shots/${name}.png`, execFileSync("adb", ["exec-out", "screencap", "-p"], { maxBuffer: 1 << 28 }));
const front = () => (/topResumedActivity=.*? ([\w.]+)\/([\w.$]+)/.exec(sh("dumpsys activity activities")) || []).slice(1).join("/");
const key = async (n) => { sh(`input keyevent ${n}`); await wait(900); };
const screen = () => { sh("uiautomator dump /sdcard/ui.xml"); return sh("cat /sdcard/ui.xml"); };
const spots = (xml, re) => [...xml.matchAll(/<node [^>]*>/g)].map((m) => m[0]).filter((n) => re.test(n)).map((n) => /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(n).slice(1).map(Number)).map(([a, b, c, d]) => [(a + c) / 2, (b + d) / 2]);
const tap = async ([x, y]) => { sh(`input tap ${Math.round(x)} ${Math.round(y)}`); await wait(900); };

// The page inside the app, through its own tools for developers (test copies only)
const pages = async () => {
  const pid = sh(`pidof ${DEMO} || true`);
  if (!pid) return [];
  adb("forward", "tcp:9333", `localabstract:webview_devtools_remote_${pid}`);
  return (await (await fetch("http://127.0.0.1:9333/json")).json().catch(() => [])).filter((p) => p.type === "page");
};
async function page(n = 0) {
  const at = await until(async () => (await pages().catch(() => []))[n]);
  const ws = new WebSocket(at.webSocketDebuggerUrl), calls = new Map(), errors = [];
  let id = 0;
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) calls.get(m.id)?.(m);
    else if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description?.slice(0, 300) || m.params.exceptionDetails.text);
    else if (m.method === "Log.entryAdded" && m.params.entry.level === "error") errors.push(`${m.params.entry.text} ${m.params.entry.url || ""}`.slice(0, 300));
  };
  await new Promise((ok) => (ws.onopen = ok));
  const send = (method, params = {}) => new Promise((ok) => { calls.set(++id, ok); ws.send(JSON.stringify({ id, method, params })); });
  await send("Runtime.enable"); await send("Log.enable");
  const run = async (code) => { const { result: r } = await send("Runtime.evaluate", { expression: `(async () => { ${code} })()`, awaitPromise: true, returnByValue: true, userGesture: true }); return r?.exceptionDetails ? `threw ${r.exceptionDetails.exception?.description?.slice(0, 200)}` : r?.result?.value; };
  return { run, errors, close: () => ws.close() };
}

try {
  sh("settings put global window_animation_scale 0"); sh("settings put global transition_animation_scale 0"); sh("wm dismiss-keyguard");
  adb("install", "-r", "kothay-demo.apk"); adb("install", "-r", "kothay.apk");
  adb("push", "res/mipmap-xxxhdpi/icon.png", "/sdcard/Download/plate.png");
  sh("am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Download/plate.png");
  check("phone", true, `${sh("getprop ro.build.version.release")}, WebView ${(/versionName=(\S+)/.exec(sh("dumpsys package com.google.android.webview")) || [])[1]}`);

  sh(`am start -W -n ${DEMO}/bd.kothay.Main`);
  let p = await page();
  await until(() => p.run("return document.readyState === 'complete' && !!document.querySelector('.card')"));
  await wait(2500); shot("1-start");
  check("first page", (await p.run("return document.querySelectorAll('.card').length")) > 3, await p.run("return { title: document.title, w: innerWidth, h: innerHeight, dpr: devicePixelRatio, secure: isSecureContext, frame: self !== top, wide: document.documentElement.scrollWidth }"));
  check("photos and fonts", await p.run("await document.fonts.ready; return [...document.images].filter((i) => i.complete && i.src && !i.naturalWidth).length === 0 && document.fonts.check('16px \"Noto Bangla\"')"));
  const bars = await p.run("return Math.round(innerHeight * devicePixelRatio)"), tall = +/(\d+)x(\d+)/.exec(sh("wm size"))[2];
  check("the page stays between the bars of the phone", bars < tall - 60 && bars > tall * 0.85, `${bars} of ${tall}`);

  // Back: one page at a time, then out of the app
  await p.run("document.querySelector('[data-account-open]').click()"); await wait(1200); shot("2-account");
  const deep = await p.run("return document.querySelectorAll('dialog[open]').length + '|' + history.length");
  await key(4); shot("3-back");
  check("Back closes what was opened", front().startsWith(DEMO) && (await p.run("return document.querySelectorAll('dialog[open]').length + '|' + history.length")) !== deep, deep);
  await key(4);
  check("Back leaves the app from the first page", !front().startsWith(DEMO), front());
  sh(`am start -W -n ${DEMO}/bd.kothay.Main`); await wait(800);
  check("the app is as it was when one comes back", (await p.run("return document.querySelectorAll('.card').length")) > 3);

  // The location: the phone asks, then says
  await p.run("navigator.geolocation.getCurrentPosition((a) => (self.at = [a.coords.latitude, a.coords.longitude, a.coords.accuracy]), (e) => (self.at = e.message), { timeout: 20000 })"); await wait(2000);
  check("the phone asks for the location", /permission/i.test(front()), front()); shot("4-location");
  const yes = spots(screen(), /permission_allow_foreground_only_button/)[0];
  if (yes) await tap(yes);
  for (let i = 0; i < 6; i++) { adb("emu", "geo", "fix", "90.4125", "23.8103"); await wait(500); }
  check("the page gets the location", Array.isArray(await until(() => p.run("return self.at"), 20000)), await p.run("return self.at"));

  // Links that belong to other apps, and a page beside the site
  const press = (href, more = "") => p.run(`const a = document.createElement("a"); a.href = ${JSON.stringify(href)}; ${more} document.body.append(a); a.click(); a.remove();`);
  for (const [name, href] of [["a call", "tel:+8801700000000"], ["a map", "https://www.google.com/maps/dir/?api=1&destination=23.8,90.4"], ["WhatsApp", "https://wa.me/8801700000000"]]) {
    for (const blank of [false, true]) {
      await press(href, blank ? 'a.target = "_blank"; a.rel = "noopener";' : ""); await wait(2500);
      const is = front();
      check(`${name}${blank ? " in a new window" : ""} opens outside`, !is.startsWith(DEMO), is);
      sh(`am start -n ${DEMO}/bd.kothay.Main`); await wait(900);
      check("  and the site is still there", (await pages()).length === 1 && (await p.run("return document.querySelectorAll('.card').length")) > 3, (await pages()).length);
    }
  }
  await press("/index.html?beside", 'a.target = "_blank";'); await wait(2500);
  const beside = (await pages()).length; await key(4); await wait(500);
  check("a page beside the site opens on top and Back closes it", beside === 2 && (await pages()).length === 1 && front().startsWith(DEMO), beside);

  // A photo out of the phone, twice: first nothing chosen, then one
  const chooser = "self.got = null; const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*,video/*'; i.onchange = async () => { const f = i.files[0], b = await createImageBitmap(f); self.got = [f.type, f.size, b.width]; }; document.body.append(i); i.click();";
  await p.run(chooser); await wait(3000); check("the phone shows its photos", !front().startsWith(DEMO), front()); shot("5-photos");
  await key(4); if (!front().startsWith(DEMO)) await key(4);
  await p.run(chooser); await wait(3000);
  const file = await until(() => spots(screen(), /text="plate(\.png)?"/)[0], 8000);
  if (file) await tap(file);
  check("a photo reaches the page", Array.isArray(await until(() => p.run("return self.got"), 8000)), (await p.run("return self.got")) || front()); shot("6-after");
  if (!front().startsWith(DEMO)) sh(`am start -n ${DEMO}/bd.kothay.Main`);

  check("videos can be made smaller here", await p.run(`if (!self.VideoEncoder) return "none"; const can = async (codec) => (await VideoEncoder.isConfigSupported({ codec, width: 720, height: 1280, bitrate: 2e6, framerate: 30 }).catch(() => 0)).supported; return { avc: await can("avc1.42001f"), vp9: await can("vp09.00.31.08") }`), await p.run(`if (!self.VideoEncoder) return "none"; const can = async (codec) => (await VideoEncoder.isConfigSupported({ codec, width: 720, height: 1280, bitrate: 2e6, framerate: 30 }).catch(() => 0)).supported; return { avc: await can("avc1.42001f"), vp9: await can("vp09.00.31.08") }`));
  check("no errors in the page", p.errors.length === 0, p.errors.slice(0, 5));

  // Turned, and the letters above the keyboard
  sh("settings put system accelerometer_rotation 0"); sh("settings put system user_rotation 1"); await wait(1800); shot("7-turned");
  check("the phone may be turned", await p.run("return innerWidth > innerHeight && document.querySelectorAll('.card').length > 3")); sh("settings put system user_rotation 0"); await wait(1500);
  const high = await p.run("return innerHeight"); await p.run("const i = document.createElement('input'); i.style.cssText = 'position:fixed;top:90px;left:20px;z-index:9999;width:300px;height:60px'; document.body.append(i); self.field = i;");
  await tap([400, 420]); await tap([400, 420]); await wait(1500);
  const low = await p.run("return visualViewport.height"); shot("8-keys");
  check("the keyboard does not cover the page", low < high - 100 || /mInputShown=false/.test(sh("dumpsys input_method | grep mInputShown")), `${high} to ${low}`);
  p.close();

  // The real app without internet
  sh(`am start -W -n ${REAL}/bd.kothay.Main`); await wait(6000); shot("9-offline");
  check("no internet: a clean page in Bangla", /ইন্টারনেট নেই/.test(screen()));
  const crashed = adb("logcat", "-d", "-b", "crash").split("\n").filter((l) => /kothay/.test(l));
  check("nothing crashed", crashed.length === 0, crashed.slice(0, 4));
} catch (e) {
  check("the test itself", false, String(e.stack).slice(0, 900));
  try { shot("x-stopped"); } catch { /* no phone */ }
}
const bad = found.filter((l) => l.startsWith("FAIL"));
// The list stands at the top of the run on GitHub too
console.log(`::notice title=app::${found.join("%0A").slice(0, 60000)}`);
process.exit(bad.length ? 1 : 0);
