// Tries kothay-demo.apk and kothay.apk (with an address that does not answer) on the Android that adb is connected to
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const DEMO = "bd.kothay.demo", REAL = "bd.kothay", found = [];
const adb = (...a) => execFileSync("adb", a, { maxBuffer: 1 << 28, encoding: "utf8", timeout: 60000 });
const sh = (line) => adb("shell", line).trim();
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const until = async (f, ms = 15000) => { for (let t = Date.now(); ;) { const v = await f(); if (v || Date.now() - t > ms) return v; await wait(300); } };
const check = (name, ok, more = "") => { found.push(`${ok ? "ok  " : "FAIL"} ${name}${more === "" ? "" : `: ${typeof more === "string" ? more : JSON.stringify(more)}`}`); console.log(found.at(-1)); };
mkdirSync("shots", { recursive: true });
const shot = (name) => writeFileSync(`shots/${name}.png`, execFileSync("adb", ["exec-out", "screencap", "-p"], { maxBuffer: 1 << 28 }));
const front = () => (/topResumedActivity=.*? ([\w.]+)\/([\w.$]+)/.exec(sh("dumpsys activity activities")) || []).slice(1).join("/");
const key = async (n) => { sh(`input keyevent ${n}`); await wait(900); };
const screen = () => { sh("rm -f /sdcard/ui.xml; uiautomator dump /sdcard/ui.xml || true"); return sh("cat /sdcard/ui.xml || true"); };
const read = (xml) => [...xml.matchAll(/(?:text|content-desc|resource-id)="([^"]+)"/g)].map((m) => m[1]).join(" | ").slice(0, 700);
const colour = (x, y) => { const b = execFileSync("adb", ["exec-out", "screencap"], { maxBuffer: 1 << 28 }), w = b.readUInt32LE(0), h = b.readUInt32LE(4), at = b.length - w * h * 4 + ((y < 0 ? h + y : y) * w + x) * 4; return b.subarray(at, at + 3).toString("hex"); };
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
  sh("content call --uri content://media --method scan_volume --arg external_primary");
  sh("settings put secure show_ime_with_hard_keyboard 1");
  check("phone", true, `${sh("getprop ro.build.version.release")}, WebView ${(/versionName=(\S+)/.exec(sh("dumpsys package com.google.android.webview")) || [])[1]}`);

  sh(`am start -W -n ${DEMO}/bd.kothay.Main`);
  let p = await page();
  await until(() => p.run("return document.readyState === 'complete' && !!document.querySelector('.card')"));
  await wait(2500); shot("1-start");
  check("first page", (await p.run("return document.querySelectorAll('.card').length")) > 3, await p.run("return { title: document.title, w: innerWidth, h: innerHeight, dpr: devicePixelRatio, secure: isSecureContext, frame: self !== top, wide: document.documentElement.scrollWidth }"));
  check("photos and fonts", await p.run("await document.fonts.ready; return [...document.images].filter((i) => i.complete && i.src && !i.naturalWidth).length === 0 && document.fonts.check('16px \"Noto Bangla\"')"));
  const bars = await p.run("return Math.round(innerHeight * devicePixelRatio)"), tall = +/(\d+)x(\d+)/.exec(sh("wm size"))[2];
  check("the page stays between the bars of the phone", bars < tall - 60 && bars > tall * 0.85, `${bars} of ${tall}`);

  check("the bars of the phone are green", colour(6, 6) === "1a4720" && colour(6, -6) === "1a4720", [colour(6, 6), colour(6, -6)]);

  // Back: one page at a time, then out of the app
  await p.run("document.querySelector('[data-account-open]').click()"); await wait(1200); shot("2-account");
  const deep = await p.run("return document.querySelectorAll('dialog[open]').length + '|' + history.length");
  await key(4); shot("3-back");
  check("Back closes what was opened", front().startsWith(DEMO) && (await p.run("return document.querySelectorAll('dialog[open]').length + '|' + history.length")) !== deep, deep);
  await key(4);
  check("Back leaves the app from the first page", !front().startsWith(DEMO), front());
  sh(`am start -W -n ${DEMO}/bd.kothay.Main`); await wait(800);
  check("the app is as it was when one comes back", (await p.run("return document.querySelectorAll('.card').length")) > 3);

  // A link to the site that was pressed in another app
  const link = async (to) => { sh(`am start -W -a android.intent.action.VIEW -n ${DEMO}/bd.kothay.Main -d '${to}'`); await wait(1800); };
  const open = "return [location.href, document.querySelectorAll('dialog[open]').length, document.querySelectorAll('.card').length > 3]";
  await link("https://kothay.invalid/#place-3"); let is = await p.run(open);
  check("a link shows its place in the open app", is[0].endsWith("/#place-3") && is[1] === 1, is);
  await key(4); is = await p.run(open);
  check("  and Back leads to what was there before", front().startsWith(DEMO) && !is[0].includes("#place") && is[1] === 0 && is[2], is);
  for (const to of ["https://evil.invalid/x", "https://evil.invalid\\@kothay.invalid/", "javascript:document.body.remove()", "file:///sdcard/Download/plate.png"]) await link(to);
  is = await p.run(open);
  check("  no page of a stranger opens in the app", new URL(is[0]).host === "kothay.invalid" && is[2], is);

  // The location: the phone asks, then says
  await p.run("navigator.geolocation.getCurrentPosition((a) => (self.at = [a.coords.latitude, a.coords.longitude, a.coords.accuracy]), (e) => (self.at = `${e.code} ${e.message}`), { timeout: 40000, enableHighAccuracy: true })"); await wait(2000);
  check("the phone asks for the location", /permission/i.test(front()), front()); shot("4-location");
  const yes = spots(screen(), /permission_allow_foreground_only_button/)[0];
  if (yes) await tap(yes);
  check("  and lets one choose", !!yes, yes ? "" : read(screen()));
  sh("cmd location set-location-enabled true"); sh("appops set com.android.shell android:mock_location allow || true");
  for (const from of ["gps", "network", "fused"]) { sh(`cmd location providers add-test-provider ${from} || true`); sh(`cmd location providers set-test-provider-enabled ${from} true || true`); }
  await until(async () => { for (const from of ["gps", "network", "fused"]) sh(`cmd location providers set-test-provider-location ${from} --location 23.8103,90.4125 --accuracy 12 || true`); return p.run("return self.at"); }, 35000);
  check("the page gets the location", Array.isArray(await p.run("return self.at")), (await p.run("return self.at")) || sh("dumpsys location | head -40").slice(0, 900));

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
  const beside = await pages(); await key(4); await wait(900);
  const after = await pages();
  check("a page beside the site opens on top and Back closes it", beside.length === 2 && after.length === 1 && front().startsWith(DEMO), [beside.map((x) => x.url), after.map((x) => x.url), front()]);

  // A photo out of the phone, twice: first nothing chosen, then one
  const chooser = "self.got = null; const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*,video/*'; i.onchange = async () => { const f = i.files[0], b = await createImageBitmap(f); self.got = [f.type, f.size, b.width]; }; document.body.append(i); i.click();";
  await p.run(chooser); await wait(3000); check("the phone shows its photos", !front().startsWith(DEMO), front()); shot("5-photos");
  await key(4); if (!front().startsWith(DEMO)) await key(4);
  await p.run(chooser); await wait(3000);
  const file = await until(() => spots(screen(), /text="plate(\.png)?"|icon_thumbnail|content-desc="(Photo|Media|Image)[^"]* (taken|on) /)[0], 12000);
  if (file) await tap(file); else check("  a photo to choose", false, read(screen()));
  const done = spots(screen(), /text="(Add|Done|Select)[^"]*"/)[0];
  if (done && !front().startsWith(DEMO)) await tap(done);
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
  check("the keyboard does not cover the page", low < high - 100 , `${high} to ${low}, ${sh("dumpsys input_method | grep -m1 -o 'mInputShown=[a-z]*' || true")}`);
  p.close();
  sh(`am force-stop ${DEMO}`); await link("https://kothay.invalid/?from=chat#place-3");
  p = await page(); await until(() => p.run("return document.readyState === 'complete' && !!document.querySelector('dialog[open]')")); is = await p.run(open);
  check("a link starts the app with its page", is[0] === "https://kothay.invalid/?from=chat#place-3" && is[1] === 1, is); shot("8-link");
  p.close();

  // The real app without internet
  sh(`am start -W -n ${REAL}/bd.kothay.Main`); await wait(6000); shot("9-offline");
  const says = await until(() => { const x = screen(); return /ইন্টারনেট নেই/.test(x) && x; }, 20000);
  check("no internet: a clean page in Bangla", !!says, says ? "" : [read(screen()), front(), colour(500, 1200)]);
  // The phone asks the site whether the app is its own (/.well-known/assetlinks.json). This site has no answer, so the phone is told that it said yes
  check("the phone knows which links belong to the app", sh(`pm get-app-links ${REAL}`).includes("nothing-here.invalid"), sh(`pm get-app-links ${REAL}`).replace(/\s+/g, " ").slice(0, 300));
  await key(3); sh(`pm set-app-links --package ${REAL} 2 nothing-here.invalid`); sh("am start -a android.intent.action.VIEW -c android.intent.category.BROWSABLE -d https://nothing-here.invalid/place/x"); await wait(4000);
  check("  and opens them there by itself", front().startsWith(`${REAL}/`), front()); shot("9-opened");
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
