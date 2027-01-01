// What stands between the site and strangers, on two local sites of its own that are empty at first:  node test-guard.mjs
// Cloudflare Turnstile, haveibeenpwned.com, indexnow.org and the mail script are played here, so nothing leaves this computer. google/kothay.gs runs with
// stand-ins for Google's own parts, saves a copy of the first site, and the copy is put into the second one
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { get } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import vm from "node:vm";
import { gzipSync } from "node:zlib";
import { Response as Answer } from "miniflare";
import { unstable_startWorker as startWorker } from "wrangler";

Object.assign(process.env, { WRANGLER_SEND_METRICS: "false", CLOUDFLARE_CF_FETCH_ENABLED: "false" });
const ok = (name) => console.log("ok  " + name), here = import.meta.dirname, dir = mkdtempSync(join(tmpdir(), "kothay-")), uid = Date.now().toString(36);
const ADMIN = "test-only-admin-password", KEY = "test-only-backup-key-0123456789abcdef", MAIL = "test-only-mail-key-0123456789abcdef";
const LEAKED = "correct horse battery staple", mails = [], news = [], tokens = new Map(), asked = [], CERT = Array.from({ length: 32 }, (_, i) => (i + 160).toString(16)).join(":"), SITE = "https://kothay.example";
let mailWorks = true, listWorks = true, newsWorks = false;
// What the worker finds on the internet
async function outside(req) {
  const url = new URL(req.url);
  asked.push(req.url);
  if (url.hostname === "challenges.cloudflare.com") {
    const { secret, response } = await req.json(), t = tokens.get(response);
    tokens.delete(response); // each counts once
    return Answer.json(secret === "test-secret" && t ? { success: true, hostname: "localhost", ...t } : { success: false, "error-codes": ["invalid-input-response"] });
  }
  if (url.hostname === "api.pwnedpasswords.com") {
    if (!listWorks) return new Answer("no", { status: 500 });
    const mark = createHash("sha1").update(LEAKED).digest("hex").toUpperCase(), pad = "0".repeat(35);
    return new Answer(`${pad}:0\r\n${url.pathname.endsWith(mark.slice(0, 5)) ? mark.slice(5) : "F".repeat(35)}:42\r\n`);
  }
  if (url.hostname === "mail.invalid") { const m = await req.json(); if (!mailWorks || m.key !== MAIL) return new Answer("no"); mails.push(m); return new Answer("ok"); }
  if (url.hostname === "api.indexnow.org") { news.push(await req.json()); return new Answer("", { status: newsWorks ? 202 : 429 }); }
  return new Answer("nothing there", { status: 502 });
}
const text = (value) => ({ type: "plain_text", value });
async function site(name, vars) {
  const worker = await startWorker({
    config: join(here, "wrangler.jsonc"), bindings: Object.fromEntries(Object.entries({ ADMIN_PASSWORD: ADMIN, ...vars }).map(([k, v]) => [k, text(v)])),
    dev: { server: { port: 0 }, inspector: false, persist: join(dir, name), watch: false, remote: false, testScheduled: true, outboundService: outside, logLevel: "none" },
  });
  await worker.ready;
  return { worker, base: (await worker.url).origin.replace("127.0.0.1", "localhost") };
}
function browser(base) {
  const jar = {};
  const go = async (path, body, extra = {}) => {
    const form = body && !(body instanceof Uint8Array) && typeof body === "object";
    const res = await fetch(base + path, { method: body === undefined ? "GET" : "POST", redirect: "manual", headers: { cookie: Object.entries(jar).map((c) => c.join("=")).join("; "), ...(body !== undefined && { origin: base }), ...extra }, body: form ? new URLSearchParams(body) : body });
    for (const c of res.headers.getSetCookie()) { const [k, v] = c.split(";")[0].split("="); jar[k] = v; }
    return { status: res.status, to: res.headers.get("location"), headers: res.headers, bytes: new Uint8Array(await res.arrayBuffer()), get text() { return new TextDecoder().decode(this.bytes); } };
  };
  go.api = async (path, body) => { const r = await go(`/api/${path}`, body && new TextEncoder().encode(JSON.stringify(body)), body ? { "content-type": "application/json" } : {}); return { status: r.status, ...JSON.parse(r.text) }; };
  return go;
}
let n = 0;
const proof = (action, more) => { const t = `token-${++n}`; tokens.set(t, { action, ...more }); return t; };
const PASS = "blue umbrella seven boats", person = (name, more) => ({ role: "customer", name: `${name} ${uid}`, email: `${name}-${uid}@example.com`, password: PASS, agree: true, proof: proof("join"), ...more });
const png = (...more) => Uint8Array.from([...Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"), ...more]);
const film = Uint8Array.from({ length: 5000 }, (_, i) => [0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70][i] ?? i % 251);

const a = await site("a", { TURNSTILE_KEY: "test-key", TURNSTILE_SECRET: "test-secret", MAIL_URL: "https://mail.invalid/exec", MAIL_KEY: MAIL, BACKUP_KEY: KEY, ALERT_EMAIL: "admin@example.com", CONTACT_EMAIL: "help@example.com", SITE_URL: SITE, APP_CERT: `${CERT}, half:a:mark` });
try {
  const guest = browser(a.base), owner = browser(a.base), rival = browser(a.base), fan = browser(a.base), admin = browser(a.base);
  const post = async (who, v) => (await who.api("post", v)), photo = async (who, bytes = png()) => JSON.parse((await who("/api/photo", bytes)).text).id;

  // a person or a program
  assert.match((await guest("/")).text, /"guard":"test-key"/);
  for (const [bad, why] of [[undefined, "without a token"], ["made-up", "a token that Cloudflare does not know"], [proof("login"), "a token of another form"], [proof("join", { hostname: "evil.example" }), "a token of another site"], [["x"], "not a word"]]) {
    const r = await guest.api("join", person("robot", { proof: bad }));
    assert.deepEqual([r.status, r.field], [403, "all"], why);
  }
  const once = proof("join");
  assert.equal((await fan.api("join", person("fan", { proof: once }))).status, 201);
  assert.equal((await guest.api("join", person("robot", { proof: once }))).status, 403, "a token counts once");
  const login = (who, name, more) => who.api("login", { email: `${name}-${uid}@example.com`, password: PASS, proof: proof("login"), ...more });
  assert.equal((await login(guest, "fan", { proof: "" })).status, 403);
  assert.equal((await login(guest, "fan")).status, 200);
  await guest.api("leave", {});
  assert.match((await guest("/forgot")).text, /cf-turnstile[^>]*data-action="forgot"/);
  assert.equal((await guest("/forgot", { email: "a@example.com", code: "A", password: PASS })).status, 403);
  assert.equal((await guest("/forgot", { email: "a@example.com", code: "A", password: PASS, "cf-turnstile-response": proof("forgot") })).status, 401);
  assert.equal((await admin("/admin/login", { password: ADMIN })).status, 403);
  assert.equal((await admin("/admin/login", { password: ADMIN, "cf-turnstile-response": proof("admin") })).status, 303);
  ok("no robots: a new account, the login, a new password, the admin");

  // passwords
  for (const [password, why] of [["fourteen signs", /১৫/], [LEAKED, /ফাঁস/]]) { const r = await guest.api("join", person("weak", { password })); assert.deepEqual([r.status, r.field], [422, "password"]); assert.match(r.error[0], why); }
  const ranges = asked.filter((u) => u.includes("pwnedpasswords"));
  assert.ok(ranges.length > 2 && ranges.every((u) => /\/range\/[0-9A-F]{5}$/.test(u)), "only five letters of the fingerprint leave the site");
  listWorks = false;
  assert.equal((await browser(a.base).api("join", person("calm"))).status, 201, "when the list does not answer, people can still come");
  listWorks = true;
  ok("short and leaked passwords");

  // the email
  const codeOf = (to) => mails.findLast((m) => m.to === to)?.text.match(/\d{6}/)[0], mailOf = (name) => `${name}-${uid}@example.com`, codes = {};
  const mailTo = async (to) => { await new Promise((ok) => setTimeout(ok, 150)); return mails.findLast((m) => m.to === to); }; // it goes out after the answer
  const shop = (name, kind) => person(name, { role: "business", shop: `Shop ${name} ${uid}`, kind, phone: `017${String(Date.now()).slice(-7)}${kind.length % 10}`.slice(0, 11), foods: ["কাচ্চি"], tastes: [] });
  const spot = { at: [23.7806, 90.4074], acc: 12, town: "dhaka", near: ["গুলশান", "Gulshan"] };
  for (const [who, name, kind] of [[owner, "owner", "restaurant"], [rival, "rival", "hotel"]]) {
    const r = await who.api("join", shop(name, kind));
    assert.deepEqual([r.status, r.me.confirm, r.code], [201, true, undefined], "the recovery code waits until the mailbox is sure");
    const no = await who.api("spot", spot);
    assert.deepEqual([no.status, no.field], [403, "confirm"], "nothing that others see before the email is confirmed");
    assert.equal((await who("/api/photo", png())).status, 403);
    assert.equal((await who.api("confirm", { code: "12" })).status, 422);
    if (name === "owner") { const first = codeOf(mailOf(name)); await who.api("confirm/again", {}); assert.notEqual(codeOf(mailOf(name)), first); assert.equal((await who.api("confirm", { code: first })).status, 422, "only the last code"); }
    const done = await who.api("confirm", { code: codeOf(mailOf(name)).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]) });
    assert.equal(done.me.confirm, undefined, "Bangla digits too");
    assert.match(done.code, /^(\w{4}-){2}\w{4}$/);
    assert.ok((await mailTo(mailOf(name))).text.includes(done.code), "the recovery code: on the page and in the mailbox");
    codes[name] = done.code;
    assert.equal((await who.api("spot", spot)).status, 200);
  }
  assert.equal((await fan.api("like", { thing: "p1", on: true })).field, "confirm");
  assert.equal((await fan("/review/1", { stars: "5" })).to, "/?account");
  assert.equal((await fan("/account/email", { old: PASS, email: mailOf("fan2") })).status, 200);
  assert.equal((await mailTo(mailOf("fan"))).text.includes("রিকভারি"), false);
  assert.equal((await fan.api("confirm", { code: codeOf(mailOf("fan2")) })).status, 200, "a mistyped address can be changed first");
  const many = [];
  await guest.api("join", person("many"));
  for (let i = 0; i < 6; i++) many.push((await guest.api("confirm/again", {})).status);
  assert.deepEqual([many.slice(0, 4), many.at(-1)], [[200, 200, 200, 200], 429], "nobody fills the mailbox of a stranger");
  const guess = [];
  for (let i = 0; i < 11; i++) guess.push((await guest.api("confirm", { code: "000000" })).status);
  assert.equal(guess.at(-1), 429, "a code cannot be guessed");
  mailWorks = false;
  const later = browser(a.base);
  await later.api("join", person("later"));
  assert.equal((await later.api("confirm/again", {})).status, 503, "said when a mail could not go");
  mailWorks = true;
  ok("the email is confirmed first");

  // a forgotten password: the recovery code from the mail, or a new code
  const again = browser(a.base), form = (more) => ({ "cf-turnstile-response": proof("forgot"), ...more }), NEXT = "seven boats umbrella blue", secret = /[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}/;
  assert.equal((await again("/forgot", form({ email: mailOf("fan2"), code: codes.owner, password: NEXT }))).status, 401, "a code is good for its own account only");
  const swapped = await again("/forgot", form({ email: mailOf("owner"), code: codes.owner.toLowerCase(), password: NEXT }));
  assert.equal(swapped.status, 200);
  assert.ok((await mailTo(mailOf("owner"))).text.includes(swapped.text.match(secret)[0]), "the next recovery code goes to the mailbox too");
  assert.equal((await owner.api("me")).me, null, "every other phone is signed out");
  assert.equal((await owner.api("login", { email: mailOf("owner"), password: NEXT, proof: proof("login") })).status, 200);
  const before = mails.length;
  assert.match((await again("/forgot")).text, /action="\/forgot\/send"/);
  const none = await again("/forgot/send", form({ email: mailOf("nobody") })), some = await again("/forgot/send", form({ email: mailOf("fan2") }));
  assert.equal(none.text.replaceAll(mailOf("nobody"), "x"), some.text.replaceAll(mailOf("fan2"), "x"), "nobody learns whether an account is there");
  const sent1 = await mailTo(mailOf("fan2"));
  assert.equal(mails.length, before + 1);
  assert.equal((await again("/forgot/send", { email: mailOf("fan2") })).status, 403, "no robots here either");
  await again("/forgot/send", form({ email: mailOf("fan2") }));
  const last = (await mailTo(mailOf("fan2"))).text.match(secret)[0], visitor2 = browser(a.base), use = (code) => visitor2("/forgot", form({ email: mailOf("fan2"), code, password: NEXT }));
  assert.equal((await use(sent1.text.match(secret)[0])).status, 401, "only the last code");
  assert.equal((await use(last)).status, 200);
  assert.equal((await use(last)).status, 401, "a code counts once");
  // somebody who never confirmed: the mailed code confirms the address as well
  await again("/forgot/send", form({ email: mailOf("later") }));
  const third = (await mailTo(mailOf("later"))).text.match(secret)[0], late = browser(a.base);
  assert.equal((await late("/forgot", form({ email: mailOf("later"), code: third, password: NEXT }))).status, 200);
  assert.equal((await late.api("me")).me.confirm, undefined);
  ok("a forgotten password");

  // two owners: A keeps a photo, a photo for a later day and a video to itself; B sees none of it
  const [mine, theirs] = [(await owner.api("me")).me, (await rival.api("me")).me];
  for (const id of [mine.id, theirs.id]) await admin(`/admin/listing/${id}/approve`, {});
  await admin(`/admin/listing/${mine.id}/plan`, { plan: "max", months: "1" });
  const shown = await photo(owner, png(1)), sent = await photo(owner, png(2)), waits = await photo(owner, png(3));
  assert.equal((await post(owner, { title: "এখন", photo: shown })).status, 200);
  assert.equal((await post(owner, { title: "It's later", photo: waits, when: Date.now() + 3 * 86400000 })).status, 200);
  const clip = JSON.parse((await owner("/api/clip", png(4))).text).id;
  assert.equal((await owner(`/api/clip?part=${clip}`, film)).status, 200);
  for (const who of [rival, guest, fan]) {
    for (const at of [`/img/${sent}`, `/img/${waits}`, `/film/${clip}`]) assert.equal((await who(at)).status, 404, at);
    assert.equal((await who(`/img/${shown}`)).status, 200);
  }
  for (const at of [`/img/${sent}`, `/img/${waits}`, `/film/${clip}`]) { const r = await owner(at); assert.deepEqual([r.status, r.headers.get("cache-control")], [200, "private, no-store"], at); assert.equal((await admin(at)).status, 200); }
  assert.equal((await post(rival, { title: "x", photo: sent })).status, 422);
  const later1 = (await owner.api("me")).me.posts.find((p) => p.photo === waits).id;
  await rival.api("post/drop", { id: later1 });
  assert.ok((await owner.api("me")).me.posts.some((p) => p.id === later1), "B cannot take away what belongs to A");
  assert.equal((await post(owner, { title: "ভিডিও", clip })).status, 200);
  assert.deepEqual([...(await guest(`/film/${clip}`)).bytes], [...film], "once it is posted everybody sees it");
  await owner("/api/face", png(5));
  const face = (await owner.api("me")).me.photo;
  assert.deepEqual([(await rival(face)).status, (await guest(face)).status, (await owner(face)).status], [404, 404, 200]);
  ok("A sees what belongs to A, B does not");

  // suddenly many accounts
  assert.equal(mails.filter((m) => m.to === "admin@example.com").length, 0);
  const cron = () => guest("/cdn-cgi/handler/scheduled?cron=17+*+*+*+*");
  for (let i = 0; i < 14; i++) assert.equal((await browser(a.base).api("join", person(`crowd${i}`))).status, 201);
  await cron(); await cron();
  assert.equal(mails.filter((m) => m.to === "admin@example.com").length, 1, "one mail, not one an hour");
  assert.match((await admin("/admin")).text, /হঠাৎ অনেক অ্যাকাউন্ট/);
  ok("an alarm when accounts come in a crowd");

  // what is new goes to Bing and the others, in both languages, until they have taken it
  const at = ({ slug }, lang = "") => `${SITE}${lang}/place/${slug}`, pause = () => new Promise((ok) => setTimeout(ok, 1100)); // what changed in this very second waits for the next time
  newsWorks = true;
  await cron();
  assert.deepEqual([news.length, news[1], news[2]], [3, news[0], news[0]], "told again while nobody took it");
  const { host, key, keyLocation, urlList } = news[0], file = await guest(`/${key}.txt`);
  assert.deepEqual([host, keyLocation, file.text, file.status], ["kothay.example", `${SITE}/${key}.txt`, key, 200]);
  assert.equal((await guest(`/${key.replace(/./, (x) => (x === "a" ? "b" : "a"))}.txt`)).status, 404);
  for (const url of [`${SITE}/`, `${SITE}/en`, `${SITE}/restaurants`, `${SITE}/en/hotels`, at(mine), at(mine, "/en"), at(theirs)]) assert.ok(urlList.includes(url), url);
  for (const url of urlList) { const r = await guest(url.slice(SITE.length)); assert.equal(r.status, 200, url); assert.ok(r.text.includes(`<link rel="canonical" href="${url}">`), `${url} is a page that may be found`); }
  await cron();
  assert.equal(news.length, 3, "nothing new, nothing told");
  await pause(); await admin(`/admin/listing/${theirs.id}/reject`, { note: "x" }); await pause(); await cron();
  assert.ok(news[3].urlList.includes(at(theirs)) && !news[3].urlList.includes(at(mine)) && news[3].key === key, "a place that is gone is told too, and nothing else");
  assert.equal((await guest(`/place/${theirs.slug}`)).status, 404);
  await admin(`/admin/listing/${theirs.id}/approve`, {});
  ok("search engines hear what is new");

  // one site, one address; and the app that belongs to it
  const from = (name, path) => new Promise((ok, no) => { get(a.base + path, { headers: { host: name } }, (r) => { r.resume(); ok([r.statusCode, r.headers.location]); }).on("error", no); });
  for (const name of ["www.kothay.example", "kothay.someone.workers.dev"]) assert.deepEqual(await from(name, "/en/place/x?y=1"), [301, `${SITE}/en/place/x?y=1`], name);
  assert.equal((await from("kothay.example", "/en/hotels"))[0], 200);
  const ours = await guest("/.well-known/assetlinks.json"), [{ target }] = JSON.parse(ours.text);
  assert.deepEqual([ours.headers.get("content-type"), target.package_name, target.sha256_cert_fingerprints], ["application/json", "bd.kothay", [CERT.toUpperCase()]]);
  ok("one address, and the app that opens its links");

  // the backup: no key, nothing there
  for (const headers of [{}, { authorization: "Bearer wrong" }]) for (const at of ["data", "photos/1", "films/1", "done"]) assert.equal((await guest(`/backup/${at}`, undefined, headers)).status, 404);
  assert.equal((await admin("/backup/data")).status, 404, "not for the admin either");
  assert.match((await admin("/admin")).text, /এখনো কোনো ব্যাকআপ শেষ হয়নি/);
  const drive = google(a.base, join(dir, "Kothay backup"));
  drive.run("backup");
  assert.equal(readdirSync(join(dir, "Kothay backup/files")).filter((f) => !/^pictures/.test(f)).length, 0, "what is younger than a day waits");
  assert.doesNotMatch((await admin("/admin")).text, /শেষ ব্যাকআপ|ব্যাকআপ শেষ হয়নি|ব্যাকআপ চালু নেই/);
  drive.days(2);
  drive.run("backup");
  drive.run("backup");
  assert.deepEqual(readdirSync(join(dir, "Kothay backup/files")).sort(), [`clips-${clip}`, `films-${clip}`, `photos-${sent}`, `photos-${shown}`, `photos-${waits}`, face.replace("/pic/", "pictures-")].sort(), "each file once");
  assert.throws(() => google(a.base, join(dir, "x"), "wrong-key-wrong-key-wrong-key-wrong-key").run("backup"), "a wrong key gets nothing");
  const letter = (m) => drive.call("doPost", { postData: { contents: JSON.stringify(m) } });
  assert.equal(letter({ key: "wrong", to: "x@example.com", subject: "s", text: "t" }), "no");
  assert.equal(letter({ key: MAIL, to: "x@example.com", subject: "s", text: "t" }), "ok");
  assert.equal(drive.sent.length, 1);
  ok("the script in the Google account saves everything");

  // and back again, into a new site
  const read = async (base) => JSON.parse((await browser(base)("/backup/data", undefined, { authorization: `Bearer ${KEY}` })).text);
  const was = await read(a.base);
  await a.worker.dispose();
  const b = await site("b", { BACKUP_KEY: KEY });
  try {
    const visitor = browser(b.base);
    assert.equal((await visitor("/")).status, 200);
    await b.worker.dispose();
    const said = execFileSync("node", [join(here, "restore.mjs"), join(dir, "Kothay backup")], { cwd: dir, encoding: "utf8" });
    assert.match(said, /Ready/);
    const wrangler = (...more) => execFileSync(join(here, "node_modules/.bin/wrangler"), [...more, "--local", "--persist-to", join(dir, "b")], { cwd: here, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    wrangler("d1", "execute", "kothay", "--file", join(dir, "ready.sql"));
    wrangler("kv", "bulk", "put", join(dir, "films-1.json"), "--binding", "FILMS");
    const c = await site("b", { BACKUP_KEY: KEY }), back = browser(c.base);
    try {
      const is = await read(c.base);
      for (const t of Object.keys(was.tables)) if (!["marks", "log"].includes(t)) assert.deepEqual(is.tables[t], was.tables[t], t);
      assert.deepEqual(is.numbers.filter((x) => x.name !== "log"), was.numbers.filter((x) => x.name !== "log"));
      assert.deepEqual([...(await back(`/img/${shown}`)).bytes], [...png(1)]);
      assert.deepEqual([...(await back(`/film/${clip}`)).bytes], [...film]);
      assert.equal((await back.api("login", { email: mailOf("owner"), password: NEXT })).me.shop, mine.shop, "people sign in as before");
      assert.deepEqual([...(await back(face)).bytes], [...png(5)]);
      const waits = browser(c.base); // this site sends no mail, so nobody is kept waiting for one
      assert.equal((await waits.api("login", { email: mailOf("many"), password: PASS })).me.confirm, undefined);
      assert.equal((await waits.api("me")).me.confirm, undefined);
      const told = news.length;
      await back("/cdn-cgi/handler/scheduled?cron=17+*+*+*+*");
      assert.deepEqual([news.length, (await back("/.well-known/assetlinks.json")).status], [told, 404], "without SITE_URL nobody is told, without APP_CERT there is no app");
      ok("a copy put into an empty site: the same accounts, posts, photos and videos");
    } finally { await c.worker.dispose(); }
  } finally { await b.worker.dispose().catch(() => {}); }
} finally { await a.worker.dispose().catch(() => {}); rmSync(dir, { recursive: true, force: true }); }
process.exit(0);

// The parts of Google that the script uses, on this computer: Drive is a folder
function google(base, root, key = KEY) {
  const props = { SITE: `${base}/`, BACKUP_KEY: key, MAIL_KEY: MAIL }, sent = [];
  let later = 0;
  const blob = (bytes, name = "") => ({ bytes, name, getDataAsString: () => Buffer.from(bytes).toString("utf8"), setName(to) { this.name = to; return this; } });
  const each = (all) => ({ hasNext: () => all.length > 0, next: () => all.shift() });
  const file = (path) => ({ getName: () => path.split("/").at(-1), getDateCreated: () => new Date(), setTrashed: () => (existsSync(path) && !drafts.has(path) ? rmSync(path) : drafts.delete(path)) }), drafts = new Set();
  const folder = (path) => (mkdirSync(path, { recursive: true }), {
    getFoldersByName: (name) => each(existsSync(join(path, name)) ? [folder(join(path, name))] : []), createFolder: (name) => folder(join(path, name)),
    getFiles: () => each(readdirSync(path).map((f) => file(join(path, f)))), getFilesByName: (name) => each(existsSync(join(path, name)) ? [file(join(path, name))] : []),
    createFile: (b) => { if (existsSync(join(path, b.name))) { if (!b.name.endsWith(".gz")) throw new Error(`twice: ${b.name}`); drafts.add(join(path, b.name)); } writeFileSync(join(path, b.name), Buffer.from(b.bytes)); },
  });
  const run = vm.createContext({
    console, Date, JSON, Number, String, Error, isNaN,
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null, setProperty: (k, v) => (props[k] = v) }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true }) },
    DriveApp: { getRootFolder: () => ({ getFoldersByName: () => each([folder(root)]) }) },
    MailApp: { sendEmail: (m) => sent.push(m) }, ContentService: { createTextOutput: (t) => t },
    Utilities: { formatDate: (d) => new Date(+d + 6 * 3600000).toISOString().slice(0, 10), gzip: (b, name) => blob(gzipSync(b.bytes), name) },
    UrlFetchApp: { fetch: (url, { headers }) => {
      const out = join(dir, "got"), status = execFileSync("curl", ["-s", "-o", out, "-w", "%{http_code}", "-H", `Authorization: ${headers.Authorization}`, url], { encoding: "utf8" });
      if (status !== "200") throw new Error(`${status} for ${url}`);
      let bytes = readFileSync(out);
      if (later && url.endsWith("/data")) { const d = JSON.parse(bytes); d.made += later * 86400; bytes = Buffer.from(JSON.stringify(d)); }
      return { getBlob: () => blob(bytes) };
    } },
  });
  vm.runInContext(readFileSync(join(here, "google/kothay.gs"), "utf8"), run);
  return { run: (f) => run[f](), call: (f, ...x) => run[f](...x), sent, days: (d) => (later = d) };
}
