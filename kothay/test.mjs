// Walks through everything against a running local site:
//   npm run dev     then, in another window:  open the site once, npm run demo:local, npm test
// .dev.vars must hold ADMIN_PASSWORD="local-admin-password"
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PLANS, START, CLIP } from "./src/config.js";
const BASE = process.env.BASE || "http://localhost:8787";
assert.match(BASE, /localhost|127\.0\.0\.1/, "only for a local site");
const uid = Date.now().toString(36);

function browser() {
  const jar = {};
  const go = async (path, body, extra = {}) => {
    const headers = { cookie: Object.entries(jar).map(([k, v]) => `${k}=${v}`).join("; "), ...(body !== undefined && { origin: BASE }), ...extra };
    const isForm = body && !(body instanceof Uint8Array) && typeof body === "object";
    const res = await fetch(BASE + path, { method: body !== undefined ? "POST" : "GET", headers, redirect: "manual", body: isForm ? new URLSearchParams(body) : body });
    for (const c of res.headers.getSetCookie()) { const [k, v] = c.split(";")[0].split("="); jar[k] = v; }
    return { status: res.status, to: res.headers.get("location"), type: res.headers.get("content-type"), headers: res.headers, text: await res.text() };
  };
  // What home/app.js does
  go.api = async (path, body) => {
    const r = await go(`/api/${path}`, body === undefined ? undefined : new TextEncoder().encode(JSON.stringify(body)), body === undefined ? {} : { "content-type": "application/json" });
    return { status: r.status, ...JSON.parse(r.text) };
  };
  go.photo = async (bytes) => { const r = await go("/api/photo", bytes); return { status: r.status, ...JSON.parse(r.text) }; };
  go.clip = async (sheet, film) => { const first = await go("/api/clip", sheet), { id } = JSON.parse(first.text); if (!id || !film) return { status: first.status, id }; const r = await go(`/api/clip?part=${id}`, film); return { ...JSON.parse(r.text), status: r.status, id }; };
  go.me = async () => (await go.api("me")).me;
  return go;
}
const guest = browser(), owner = browser(), rival = browser(), admin = browser(), fan = browser(), fan2 = browser();
const ok = (name) => console.log("ok  " + name);
const png = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"));

const facts = (text) => JSON.parse(text.match(/ld\+json">(.*?)<\/script>/s)[1]); // what stands in a page for search engines

// the pages for search engines
assert.match((await guest("/restaurants")).text, /demo-r1[^]*href="\/food\/biryani"[^]*href="\/restaurants\/dhaka"/);
assert.match((await guest("/hotels/coxs-bazar")).text, /demo-h1/);
assert.doesNotMatch((await guest("/hotels/coxs-bazar")).text, /demo-r1|demo-h3/);
assert.match((await guest("/hotels/coxs-bazar")).text, /noindex/, "demo-only page stays out of Google");
assert.match((await guest("/food/biryani")).text, /demo-r1/);
assert.doesNotMatch((await guest("/food/seafood")).text, /demo-r1/);
assert.match((await guest("/restaurants")).text, /class="tag">স্পনসর্ড/, "a Max place that leads says so");
assert.doesNotMatch((await guest("/sitemap.xml")).text, /demo/);
for (const [path, type] of [["/manifest.webmanifest", "manifest"], ["/sw.js", "javascript"], ["/offline", "html"], ["/og.jpg", "jpeg"], ["/icon-192.png", "png"], ["/icon-512.png", "png"], ["/icon-full.png", "png"], ["/apple-touch-icon.png", "png"]]) {
  const r = await fetch(BASE + path, { redirect: "manual" });
  assert.equal(r.status, 200, path);
  assert.match(r.headers.get("content-type"), new RegExp(type), path);
}
assert.match((await guest("/robots.txt")).text, /Sitemap: http/);
for (const p of ["/hotels/atlantis", "/hotels/constructor", "/food/nothing", "/place/nothing", "/pricing", "/business/x", "/restaurants/dhaka/nowhere", "/restaurants/dhaka/dhanmondi/x", "/hotels/nowhere/dhanmondi", "/food/biryani/nowhere", "/food/biryani/dhaka/dhanmondi",
  "/en/nothing", "/en/account", "/en/forgot", "/en/privacy/x", "/en/admin", "/en/api/me", "/en/en", "/en/hotels/atlantis", "/0123456789ab.txt"]) assert.equal((await guest(p)).status, 404, p);
assert.equal((await guest("/hotels/")).status, 301);
assert.match((await guest("/en/")).to, /\/en$/);
for (const [from, to] of [["/restaurants/Dhaka", "/restaurants/dhaka"], ["/en/hotels/chittagong", "/en/hotels/chattogram"], [`/restaurants/${encodeURIComponent("ঢাকা")}/${encodeURIComponent("ধানমন্ডি")}`, "/restaurants/dhaka/dhanmondi"],
  ["/en/restaurants/dhaka/Uttara", "/en/restaurants/dhaka/uttara"], ["/food/biryani/Comilla", "/food/biryani/cumilla"]]) { const r = await guest(from); assert.deepEqual([r.status, r.to], [301, BASE + to], from); }
for (const p of ["/restaurants/%E0%A4", "/en/hotels/%ZZ", "/food/biryani/%"]) assert.equal((await guest(p)).status, 404, p);
assert.match((await guest("/en/hotels/chattogram")).text, /<h1>Hotels in Chattogram \(Chittagong\)<\/h1>/, "the name that it had until 2018 is still searched for");
assert.match((await guest("/restaurants/dhaka/dhanmondi")).text, /<h1>ধানমন্ডি, ঢাকার রেস্টুরেন্ট<\/h1>[^]*href="\/#at-dhaka-10"[^]*demo-r1/);
assert.doesNotMatch((await guest("/restaurants/dhaka/dhanmondi")).text, /demo-r2/);
assert.match((await guest("/food/biryani/dhaka")).text, /<h1>ঢাকার বিরিয়ানি: কোথায় খাবেন<\/h1>[^]*demo-r1/);
assert.match((await guest("/llms.txt")).text, /^# Kothay[^]*\/en\/food\/biryani/);
for (const p of ["/login", "/signup", "/dashboard", "/account", "/account/security"]) assert.equal((await guest(p)).to, "/?account", p);
ok("pages for search engines");

// the first page and its data
const front = await guest("/");
assert.match(front.text, /<script type="application\/json" data-live>\{"me":null/);
assert.match(front.text, /<script src="\/places.js" defer><\/script>\s*<script src="app.js" defer>/);
assert.doesNotMatch(front.text, /claude:search/);
assert.equal(front.text.match(/<h1/g).length, 1);
// Bangla and English have an address each, and each names both. The English one has every word in English, but brings the Bangla ones for app.js
const frontEn = await guest("/en"), twins = (text) => [...text.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]} ${m[2].replace(BASE, "")}`);
assert.deepEqual([twins(front.text), twins(frontEn.text)], Array(2).fill(["bn /", "en /en", "x-default /en"]));
assert.deepEqual([front, frontEn].map((x) => /<html lang="(..)">[^]*rel="canonical" href="([^"]+)"/.exec(x.text).slice(1)), [["bn", `${BASE}/`], ["en", `${BASE}/en`]]);
assert.doesNotMatch(frontEn.text.split("</head>")[1].replace(/<!--[^]*?-->|ভাষা \/|>বাংলা</g, ""), /[\u0980-\u09ff]/, "no Bangla is left");
assert.equal(JSON.parse(/data-words>(.*?)<\/script>/.exec(frontEn.text)[1]).search, "খুঁজুন");
for (const x of [front, frontEn]) assert.deepEqual(facts(x.text)["@graph"].map((g) => g["@type"]), ["WebSite", "Organization"]);
assert.doesNotMatch(front.text, /class="early"/, "no sample place among the links for search engines");
assert.match(front.text, /href="\/privacy"/);
assert.match(frontEn.text, /href="\/en\/privacy"/);
const rules = await Promise.all(["/privacy", "/en/privacy"].map(async (p) => (await guest(p)).text));
assert.deepEqual(rules.map((x) => x.match(/<h2>/g).length), [12, 12]);
assert.doesNotMatch(rules[1].split("<main")[1].split("</main>")[0], /[\u0980-\u09ff]/);
const list = async () => JSON.parse(/^self\.KOTHAY_PLACES = (.*);\n$/s.exec((await guest(`/places.js`)).text)[1]);
assert.equal((await list()).length, 6);
for (const p of ["/index.html", "/build.mjs", "/src/worker.js"]) assert.equal((await guest(p)).status, 404, p);
assert.equal((await guest("/app.js")).headers.get("x-content-type-options"), "nosniff");
ok("the first page");

// the plans say the same in the browser and here
const words = readFileSync(new URL("./home/app.js", import.meta.url), "utf8"), there = words.slice(words.indexOf("const PLANS = ["));
for (const [id, p] of Object.entries(PLANS)) {
  const row = new RegExp(`id: "${id}"([^\\n]*)`).exec(there)[1];
  assert.equal(+/\bprice: (\d+)/.exec(row)[1], p.price, id);
  for (const k of ["photos", "week", "videos"]) assert.equal(new RegExp(`\\b${k}: (\\w+)`).exec(row)?.[1] ?? "none", String(p[k] ?? "none"), `${id} ${k}`);
}
assert.match(words, new RegExp(`CLIP = \\{ seconds: ${CLIP.seconds}, mb: ${CLIP.mb} \\}`));
ok("one set of plans");

// opening an account
const person = (n) => ({ role: "customer", name: `${n} ${uid}`, email: `${n}-${uid}@example.com`, password: "secret-pass-number-1", agree: true });
const shopOf = (n) => ({ ...person(n), role: "business", shop: `${n} Hotel ${uid}`, kind: "hotel", phone: "০১৭১২৩৪৫৬৭৮", price: 1200, tastes: ["pool", "constructor"], foods: [] });
const bad = async (more, field) => { const r = await owner.api("join", { ...shopOf("owner"), ...more }); assert.equal(r.status, 422, JSON.stringify(more)); assert.equal(r.field, field); assert.equal(r.error.length, 2); };
await bad({ name: " " }, "name"); await bad({ shop: "" }, "shop"); await bad({ kind: "constructor" }, "kind"); await bad({ phone: "12" }, "phone");
await bad({ price: "x" }, "price"); await bad({ email: "a b@c" }, "email"); await bad({ password: "01712345678" }, "password"); await bad({ agree: "yes" }, "agree");
await bad({ shop: shopOf("owner").name.toUpperCase() }, "shop");
const joined = await owner.api("join", shopOf("owner"));
assert.equal(joined.status, 201);
assert.match(joined.code, /^[A-Z2-9-]{14}$/);
assert.equal(joined.me.shop, shopOf("owner").shop);
assert.equal(joined.me.status, "pending");
assert.deepEqual(joined.me.tastes, ["pool"]);
assert.equal((await owner.api("join", person("again"))).status, 422, "signed in already");
assert.equal((await rival.api("join", { ...shopOf("rival"), shop: ` OWNER  hotel-${uid}` })).field, "shop", "one name for one account, whatever its capitals and signs");
assert.equal((await rival.api("join", { ...shopOf("rival"), email: person("owner").email })).field, "email");
assert.equal((await rival.api("join", { ...shopOf("rival"), shop: `<b>Rival</b> ${uid}`, kind: "restaurant", foods: ["Kacchi", "kacchi|x", "Kacchi", 5], tastes: ["biryani"] })).status, 201);
assert.deepEqual([(await rival.me()).foods, (await rival.me()).h], [["Kacchi", "kacchi x", "5"], null]);
const same = browser(), same2 = browser(), twice = await Promise.all([same, same2].map((b, i) => b.api("join", { ...person("twin"), email: `twin${i}-${uid}@example.com` })));
assert.deepEqual(twice.map((r) => r.status).sort(), [201, 422], "two people, one name, one moment");
const taken = await guest.api(`free?t=${encodeURIComponent(shopOf("owner").shop)}`);
assert.ok(taken.taken && taken.free.length === 3 && !taken.free.includes(shopOf("owner").shop));
assert.equal((await guest.api(`free?t=nobody-${uid}`)).taken, false);
assert.equal((await fan.api("join", { ...person("fan"), name: `<i>Fan ${uid}` })).status, 201);
assert.equal((await fan2.api("join", person("second"))).status, 201);
assert.equal((await owner.api("leave", {})).me, null);
assert.equal(await owner.me(), null);
assert.equal((await owner.api("login", { email: person("owner").email, password: "wrong" })).status, 401);
assert.equal((await owner.api("login", { email: person("owner").email.toUpperCase(), password: "secret-pass-number-1" })).me.shop, shopOf("owner").shop);
ok("accounts and names");

// a customer's own things
assert.equal((await guest.api("save", { id: 1, on: true })).status, 401);
await fan.api("save", { ids: [1, 2, 99999, "x"], on: true });
assert.deepEqual((await fan.me()).saved.sort(), [1, 2]);
await fan.api("save", { id: 1, on: false });
assert.deepEqual((await fan.me()).saved, [2]);
assert.equal((await fan.api("like", { thing: "p1", on: true })).likes, 1);
assert.equal((await fan.api("like", { thing: "p1", on: true })).likes, 1, "once");
assert.equal((await fan2.api("like", { thing: "p1", on: true })).likes, 2);
assert.equal((await fan2.api("like", { thing: "p1", on: false })).likes, 1);
for (const thing of ["p0", "x1", "p999999", "n999999", null]) assert.ok((await fan.api("like", { thing, on: true })).status >= 404, String(thing));
assert.equal((await fan(`/api/face`, png)).status, 200);
const face = (await fan.me()).photo;
assert.equal((await fan(face)).type, "image/png");
assert.equal((await guest(face)).status, 404, "a face is for its owner alone");
assert.equal((await owner(face)).status, 404);
assert.equal((await fan("/api/face", new TextEncoder().encode("<svg onload=alert(1)>"))).status, 415);
assert.equal((await fan("/api/face", new Uint8Array(700001))).status, 413);
await fan.api("face/drop", {});
assert.equal((await fan.me()).photo, "");
for (const what of ["spot", "post", "photo", "offer", "plan", "film", "constructor"]) assert.equal((await fan.api(what, {})).status, 404, `a customer has no ${what}`);
ok("saved places, likes, the face");

// where the business is
const here = { at: [24.8481, 89.3730], acc: 12, town: "bogura", near: ["বগুড়া সদর", "Bogura Sadar"] };
assert.equal((await owner.api("post", { title: "x" })).status, 409, "no post before the place is known");
for (const [k, v] of [["at", [51.5, 0.1]], ["at", "x"], ["acc", 51], ["acc", null], ["town", "constructor"], ["town", "coxs-bazar"]]) assert.ok([422].includes((await owner.api("spot", { ...here, [k]: k === "acc" && v === null ? "x" : v })).status), `${k} ${v}`);
const placed = (await owner.api("spot", here)).me;
assert.equal(placed.spot.town, "bogura");
assert.match(placed.slug, /-bogura-/);
assert.equal((await owner.api("spot", { ...here, acc: 5 })).status, 409, "for 30 days");
const id = placed.id, slug = placed.slug, at = `/place/${slug}`;
assert.equal((await guest(at)).status, 404, "hidden before approval");
assert.match((await owner(at)).text, /অনুমোদনের পর/);
assert.equal((await rival(at)).status, 404);
assert.equal((await guest.api(`place?id=${id}`)).status, 404);
ok("the location");

// the free page: one post a day, with a photo
const pic = await owner.photo(png), img = `/img/${pic.id}`;
assert.equal((await owner(img)).type, "image/png");
assert.equal((await guest(img)).status, 404, "nobody else sees a photo before the place is live");
assert.equal((await owner.api("post", { title: "x", film: "https://youtu.be/abc" })).status, 409, "no video without a plan");
assert.equal((await owner.api("offer", { text: "১০% ছাড়", at: 0 })).status, 403);
assert.deepEqual((await rival.api("spot", { ...here, at: [24.849, 89.374], near: ["<b>সাতমাথা", "Bogura Sadar"] })).me.spot.near, ["বগুড়া", "Bogura"], "an area that the map does not know");
// the hours: after midnight, half hours, the days it stays shut
assert.deepEqual((({ h, off }) => ({ h, off }))((await rival.api("hours", { h: [18, 2], off: [] })).me), { h: [18, 26], off: [] });
for (const no of [{ h: [5, 5], off: [] }, { h: [5.25, 8], off: [] }, { h: [24, 3], off: [] }, { h: [1, 25], off: [] }, { h: ["1", 2], off: [] }, { h: null, off: [] }, { h: [1, 2] }, { h: [1, 2], off: [7] }, { h: [1, 2], off: [0, 1, 2, 3, 4, 5, 6] }]) assert.equal((await rival.api("hours", no)).status, 422, JSON.stringify(no));
assert.deepEqual((({ h, off }) => ({ h, off }))((await rival.api("hours", { h: [10.5, 23], off: [6, 5, 5] })).me), { h: [10.5, 23], off: [5, 6] });
assert.equal((await rival.api("post", { title: "steal", photo: pic.id })).status, 422, "not with the photo of somebody else");
assert.equal((await owner.api("post", { title: "<b>First</b>", text: "<script>alert(1)</script>", photo: pic.id, when: Date.now() + 9e6 })).status, 422, "later needs Pro");
const posted = (await owner.api("post", { title: "<b>First</b>", text: "<script>alert(1)</script>", photo: pic.id })).me;
assert.equal(posted.posts.length, 1);
assert.equal((await owner.api("post", { title: "second" })).status, 409, "one a day");
assert.equal((await rival.api("post/drop", { id: posted.posts[0].id })).me.posts.length, 0);
assert.equal((await owner.me()).posts.length, 1, "nobody drops the post of another");
assert.equal((await owner.api("post/drop", { id: posted.posts[0].id })).me.posts.length, 0);
assert.equal((await owner(img)).status, 404, "its photo goes with it");
assert.equal((await owner.api("post", { title: "second" })).status, 409, "dropping one does not give another");
ok("the free page");

// the admin
assert.equal((await owner(`/admin/listing/${id}/approve`, {})).to, "/admin", "owners are not admins");
assert.equal((await admin("/admin/login", { password: "nope" })).status, 401);
assert.equal((await admin("/admin/login", { password: "local-admin-password" })).status, 303);
assert.ok((await admin("/admin")).text.includes(slug));
await admin(`/admin/listing/${id}/approve`, {});
const live = (await guest(at)).text;
assert.match(live, /"@type":"Hotel"/);
assert.match(live, /maps\/dir\/\?api=1&amp;destination=24\.8481,89\.373"/);
assert.doesNotMatch(live, /noindex|<script>alert/);
assert.equal(facts(live).address.addressLocality, "বগুড়া সদর");
assert.match(live, /href="tel:\+8801712345678"/, "the call button of the first days");
assert.match((await guest("/sitemap.xml")).text, new RegExp(slug));
const map = (await guest("/sitemap.xml")).text;
assert.match(map, /\/hotels</, "the list of all hotels has a place");
assert.doesNotMatch(map, /hotels\/bogura/, "a list with one place is too thin for Google");
assert.match((await guest("/hotels/bogura")).text, /noindex/);
// the same place in English: another address, the same facts, and every link stays in the language
const liveEn = (await guest(`/en${at}`)).text, [inBn, inEn] = [live, liveEn].map(facts);
for (const x of [live, liveEn]) assert.deepEqual(twins(x), [`bn ${at}`, `en /en${at}`, `x-default /en${at}`]);
assert.match(liveEn, /<html lang="en">[^]*<title>[^<]*: Hotel in Bogura Sadar, Bogura \| Kothay<\/title>/);
assert.match(live, /: বগুড়া সদর, বগুড়ার হোটেল \| কোথায়<\/title>/);
assert.deepEqual([inEn["@id"], inEn.geo, inEn.telephone], [inBn["@id"], inBn.geo, inBn.telephone]);
assert.equal(inEn.address.addressLocality, "Bogura Sadar");
assert.deepEqual([...liveEn.split("<body>")[1].matchAll(/(?:href|action)="(\/[^"]*)"/g)].map((m) => m[1]).filter((p) => !/^\/en([/?#]|$)/.test(p)), [at], "only the twin in Bangla");
assert.match(map, new RegExp(`/en/place/${slug}<`));
assert.match(map, /\/en\/hotels</);
const withLinks = (await guest("/en")).text;
assert.match(withLinks, new RegExp(`<div class="early"><ul><li><a href="/en/place/${slug}">[^<]*</a>: Hotel in Bogura Sadar, Bogura, Tk 1,200 per night\\.</li></ul><ul><li><a href="/en/hotels">Hotels in Bangladesh</a></li></ul></div>`), "links of the first page for who runs no scripts");
assert.match((await owner(`/en/report/${id}`, { why: "x" })).text, /lang="en"[^]*Say in a few words/);
let mine = await owner.me();
assert.ok(Math.abs(mine.start - Date.now() - START.days * 864e5) < 60000, "help for the first days");
// a photo and a video, each in a post, as often as one likes; the newest photo is the big one of the page
const post = async (v) => (await owner.api("post", { photo: (await owner.photo(png)).id, ...v }));
const both = (await post({ title: "Pool", film: "https://youtu.be/abc" })).me.posts[0], shown = `/img/${both.photo}`;
assert.deepEqual([both.film, both.seen], ["https://youtu.be/abc", 0]);
assert.equal((await owner.api("post", { film: "https://youtu.be/abd" })).status, 409, "one video in the first days");
assert.equal((await guest(shown)).type, "image/png");
assert.match((await guest(shown)).headers.get("cache-control"), /public/);
const newest = (await post({})).me.posts[0].photo, withPosts = (await guest(at)).text;
assert.match(withPosts, new RegExp(`class="cover"[^>]*/img/${newest}"|/img/${newest}"[^>]*class="cover"`));
assert.match(withPosts, /href="https:\/\/youtu\.be\/abc"/);
for (let i = 1; i < START.week; i++) assert.equal((await post({})).status, 200, `photo ${i + 1} of the week`);
assert.equal((await owner.photo(png)).status, 409, "twelve a week");
assert.equal((await owner.api("post", { title: "Words still go" })).status, 200);
for (const p of (await owner.me()).posts) await owner.api("post/drop", { id: p.id });
// a video from the phone: six moments of it, then the file; it takes the place of a video and not that of a photo
const film = new Uint8Array(5000).map((_, i) => i % 251); film.set([0, 0, 0, 32, 102, 116, 121, 112]);
assert.equal((await owner.clip(film)).status, 415, "the first part is a picture");
assert.equal((await owner.clip(png, png)).status, 415, "the second is a video");
assert.equal((await owner.clip(png, new Uint8Array(CLIP.mb * 1e6 + 1).fill(1))).status, 413);
const empty = (await owner.clip(png)).id, reel = await owner.clip(png, film);
assert.equal(reel.status, 200);
assert.equal((await owner(`/api/clip?part=${reel.id}`, film)).status, 409, "a file comes once");
assert.equal((await rival(`/api/clip?part=${empty}`, film)).status, 409, "nobody fills the place of another");
assert.equal((await rival.api("post", { clip: reel.id })).status, 422);
assert.equal((await owner.api("post", { clip: empty })).status, 422, "without its file it is nothing");
const still = await owner("/api/photo?film", png), moving = (await owner.api("post", { clip: reel.id, photo: JSON.parse(still.text).id })).me.posts[0], tape = `/film/${reel.id}`;
assert.equal(moving.clip, reel.id);
assert.equal((await owner.api("post", { clip: reel.id })).status, 422, "one video, one post");
assert.equal((await owner.api("post", { film: "https://youtu.be/abd" })).status, 409, "it is the one video of the first days");
assert.equal((await owner.clip(png)).status, 409);
const part = async (range) => { const r = await fetch(BASE + tape, { headers: range ? { range } : {} }); return [r.status, r.headers.get("content-range"), (await r.arrayBuffer()).byteLength, r.headers.get("content-type")]; };
assert.deepEqual(await part(), [200, null, 5000, "video/mp4"]);
assert.deepEqual(await part("bytes=0-1"), [206, "bytes 0-1/5000", 2, "video/mp4"]);
assert.deepEqual(await part("bytes=0-"), [206, "bytes 0-4999/5000", 5000, "video/mp4"]);
assert.deepEqual(await part("bytes=-100"), [206, "bytes 4900-4999/5000", 100, "video/mp4"]);
assert.equal((await part("bytes=9000-"))[0], 416);
assert.match((await guest(at)).text, new RegExp(`<video[^>]*src="${tape}"[^>]*poster="/img/${moving.photo}"`));
assert.match((await admin("/admin")).text, new RegExp(`/admin/sheet/${reel.id}`));
assert.equal((await admin(`/admin/sheet/${reel.id}`)).status, 200);
assert.notEqual((await owner(`/admin/sheet/${reel.id}`)).status, 200, "the sheets are for the admin alone");
for (let i = 0; i < START.week; i++) assert.equal((await post({})).status, 200, `the video took no place of photo ${i + 1}`);
await admin(`/admin/clip/${reel.id}/drop`, {});
assert.equal((await guest(tape)).status, 404);
assert.equal((await owner.me()).posts.some((p) => p.clip), false, "its post went too");
assert.match((await owner.me()).warned[1], /photo or video/);
await admin(`/admin/listing/${id}/forgive`, {});
for (const p of (await owner.me()).posts) await owner.api("post/drop", { id: p.id });
assert.equal((await owner.photo(png)).status, 200, "a post that is taken away gives its place back");
for (const href of ["javascript:alert(1)", "https://youtube.com.evil.example/x", "http://youtu.be/abc", "https://evil.example/youtu.be/x", "https://a@youtu.be/x"]) assert.equal((await owner.api("post", { film: href })).status, 422, href);
const rivalId = (await rival.me()).id;
await admin(`/admin/listing/${rivalId}/approve`, {});
assert.equal((await rival.me()).start, 0, "the same phone number has had it");
const rivalPage = (await guest(`/place/${(await rival.me()).slug}`)).text;
assert.doesNotMatch(rivalPage, /href="tel:|<b>Rival/);
assert.match(rivalPage, /সকাল ১০:৩০ – রাত ১১টা, শুক্রবার ও শনিবার বন্ধ/);
assert.deepEqual(facts(rivalPage).openingHoursSpecification, { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:30", closes: "23:00" });
assert.match(rivalPage, /&lt;b&gt;Rival/);
assert.doesNotMatch(JSON.stringify(await guest.api(`place?id=${rivalId}`)), /8801712345678/, "a number that nobody pays for stays private");
assert.match(JSON.stringify(await guest.api(`place?id=${id}`)), /8801712345678/);
assert.doesNotMatch(JSON.stringify([await guest.api(`place?id=${id}`), await list()]) + live, /@example\.com/, "no email anywhere");
ok("approval and the first days");

// a plan: asked by the owner, started by the admin when the money is there
assert.equal((await owner.api("plan", { plan: "constructor", months: 1 })).status, 422);
assert.equal((await owner.api("plan", { plan: "pro", months: 13 })).status, 422);
assert.deepEqual((await owner.api("plan", { plan: "pro", months: 2 })).me.wants, { plan: "pro", months: 2 });
assert.match((await admin("/admin")).text, new RegExp(`${slug}[^]*value="pro" selected[^]*value="2" selected`));
assert.equal((await owner.me()).plan, null, "asking gives nothing");
await admin(`/admin/listing/${id}/plan`, { plan: "pro", months: 2 });
mine = await owner.me();
const days = (n) => Math.abs(mine.until - Date.now() - n * 864e5) < 60000;
assert.ok(mine.plan === "pro" && days(60) && !mine.wants);
assert.deepEqual(mine.bills.map((b) => [b.plan, b.months, b.amount]), [["pro", 2, PLANS.pro.price * 2]]);
await admin(`/admin/listing/${id}/plan`, { plan: "max", months: 12 });
mine = await owner.me();
assert.ok(mine.plan === "max" && days(365 + 60 * PLANS.pro.price / PLANS.max.price), "days that were paid for keep their worth");
assert.match((await admin(`/admin/listing/${id}/plan`, { plan: "max", months: 0 })).text, /ঠিক নেই/);
assert.equal((await owner.api("offer", { text: "<b>10%</b>", at: 0 })).me.offer, "<b>10%</b>");
assert.match((await guest(at)).text, /&lt;b&gt;10%/);
await owner.api("post", { title: "Now" }); await owner.api("post", { title: "Now 2" });
const later = (await owner.api("post", { title: "Tomorrow", when: Date.now() + 864e5 })).me.posts;
assert.equal(later.length, 3, "with a plan as many as one likes");
assert.doesNotMatch((await guest(at)).text, /Tomorrow/, "a post for later waits");
assert.equal((await guest.api(`place?id=${id}`)).posts.length, 2);
assert.equal((await fan.api("like", { thing: `n${later[0].id}`, on: true })).status, 404);
assert.match((await guest("/hotels/bogura")).text, /স্পনসর্ড/);
assert.match((await admin(`/admin/post/${later[0].id}/drop`, {})).text, /পোস্ট সরানো হয়েছে/);
// the admin sees every new photo and takes a bad one away, for good and for everybody
const badPic = (await post({})).me.posts[0].photo;
assert.equal((await guest(`/img/${badPic}`)).status, 200);
assert.ok((await admin("/admin")).text.includes(`/admin/photo/${badPic}/drop`));
await owner(`/admin/photo/${badPic}/drop`, {});
assert.equal((await guest(`/img/${badPic}`)).status, 200, "only the admin takes a photo away");
assert.match((await admin(`/admin/photo/${badPic}/drop`, {})).text, /ছবি সরানো হয়েছে/);
assert.equal((await guest(`/img/${badPic}`)).status, 404, "a photo that was taken away is gone");
assert.match((await admin(`/admin/photo/${badPic}/drop`, {})).text, /ছবিটা আর নেই/);
assert.equal((await owner.me()).posts.length, 2);
ok("plans, offers, posts for later");

// a live page changes its name, phone or far place only after a look of the admin
await owner.api("profile", { ...shopOf("owner"), shop: `New Name ${uid}`, phone: "01812345678", price: 900 });
mine = await owner.me();
assert.deepEqual([mine.shop, mine.phone, mine.price, mine.asks.sort()], [shopOf("owner").shop, "01712345678", 900, ["phone", "shop"]]);
assert.ok((await admin("/admin")).text.includes(`New Name ${uid}`));
await admin(`/admin/listing/${id}/change`, {});
mine = await owner.me();
assert.deepEqual([mine.shop, mine.phone, mine.asks], [`New Name ${uid}`, "01812345678", null]);
assert.equal((await guest.api(`free?t=${encodeURIComponent(shopOf("owner").shop)}`)).taken, false, "the old name is free again");
await owner.api("profile", { ...shopOf("owner"), phone: "01812345678" });
await admin(`/admin/listing/${id}/keep`, {});
assert.deepEqual([(await owner.me()).shop, (await owner.me()).asks], [`New Name ${uid}`, null]);
await owner.api("profile", { ...shopOf("owner"), shop: `New Name ${uid}`, phone: "01812345678", kind: "restaurant" });
assert.equal((await owner.me()).kind, "hotel", "a hotel stays a hotel");
ok("changes that wait");

// reviews: customers only, one each, the total always right, new accounts wait
for (const stars of ["", 0, 6, 4.5, "5"]) assert.equal((await fan.api("review", { id, stars })).status, 422, `stars: ${stars}`);
assert.equal((await guest.api("review", { id, stars: 5 })).status, 401);
assert.equal((await owner.api("review", { id, stars: 5 })).status, 403, "not of your own place");
assert.equal((await rival.api("review", { id, stars: 1 })).status, 403, "not by another business");
assert.equal((await fan.api("review", { id: 999999, stars: 5 })).status, 404);
assert.equal((await fan.api("review", { id, stars: 1, text: "first" })).held, 1);
await fan.api("review", { id, stars: 5, text: "<script>alert(2)</script>ভালো" });
assert.equal((await fan2(`/review/${id}`, { stars: 4 })).to, at + "#reviews", "the form of the plain page");
assert.equal((await fan2(`/en/review/${id}`, { stars: 4 })).to, `/en${at}#reviews`, "and the one in English");
assert.match((await fan2(`/en/review/${id}`, { stars: 9 })).text, /lang="en"[^]*class="msg bad"[^>]*>[A-Z]/);
assert.equal((await guest(`/en/review/${id}`, { stars: 4 })).to, "/en?account");
assert.match((await guest(at)).text, /এখনো কেউ রিভিউ দেননি/, "nothing yet");
assert.equal((await fan.me()).reviews[id].held, 1);
const desk = (await admin("/admin")).text, waiting = desk.split("নতুন অ্যাকাউন্টের রিভিউ")[1].split("অভিযোগ (")[0];
assert.doesNotMatch(waiting, /<script>|<i>Fan/);
const held = [...waiting.matchAll(/review\/(\d+)\/show/g)].map((m) => m[1]);
assert.equal(held.length, 2);
for (const r of held) await admin(`/admin/review/${r}/show`, {});
const talk = (await guest(at)).text;
assert.match(talk, /৪\.৫<\/b> \(২টি রিভিউ\)/);
assert.match(talk, /&lt;i&gt;Fan/);
assert.doesNotMatch(talk, /<script>alert|first/);
assert.deepEqual(facts(talk).review.map((r) => [r.reviewRating.ratingValue, r.reviewBody]), [[4, undefined], [5, "<script>alert(2)</script>ভালো"]]);
assert.deepEqual(facts(talk).aggregateRating, { "@type": "AggregateRating", ratingValue: 4.5, reviewCount: 2, bestRating: 5, worstRating: 1 });
const seen = await guest.api(`place?id=${id}`), ofFan = seen.reviews.find((r) => r.text).id;
assert.equal((await rival(`/reply/${ofFan}`, { text: "bad" })).status, 404);
assert.equal((await owner(`/reply/${ofFan}`, { text: "ধন্যবাদ, আবার আসবেন" })).to, at + "#reviews");
assert.match((await guest(at)).text, /মালিকের উত্তর[^]*আবার আসবেন/);
// a report goes to the admin, who may take the review away; its writer cannot put it back
assert.equal((await guest(`/report/${id}`, { why: "ভুল ঠিকানা" })).to, "/?account");
assert.equal((await rival(`/report/${id}`, { why: "x" })).status, 422);
await rival(`/report/${id}`, { why: `ঠিকানা ভুল ${uid}` }); await rival(`/report/${id}`, { why: `আবার ${uid}` });
await owner(`/report/${id}`, { why: `মিথ্যা কথা ${uid}`, review: ofFan });
const told = (await admin("/admin")).text;
assert.ok(told.includes(`ঠিকানা ভুল ${uid}`) && told.includes(`মিথ্যা কথা ${uid}`) && !told.includes(`আবার ${uid}`), "one report each");
await admin(`/admin/review/${ofFan}/hide`, { note: "গালি" });
assert.match((await fan(at)).text, /সরানো হয়েছে। কারণ: গালি/);
await fan.api("review", { id, stars: 5, text: "again" }); await fan.api("review/drop", { id }); await fan.api("review", { id, stars: 5, text: "again" });
assert.match((await guest(at)).text, /৪<\/b> \(১টি রিভিউ\)/);
await fan2.api("review/drop", { id });
assert.match((await guest(at)).text, /এখনো কেউ রিভিউ দেননি/);
ok("reviews, answers, reports");

// what the owner sees
const look = (kind, agent, who = guest, posts) => who("/api/hit", new TextEncoder().encode(JSON.stringify({ id, kind, posts })), { "content-type": "application/json", "user-agent": agent });
for (let i = 0; i < 3; i++) await look("view", "one"); await look("view", "two"); await look("call", "one"); await look("constructor", "one");
// which posts were on the screen: the phone counts once, the owner never, and only posts of this place that are up
const mineNow = (await owner.me()).posts.filter((p) => p.at <= Date.now()).map((p) => p.id), other = (await guest.api(`place?id=${id === 1 ? 2 : 1}`)).posts.map((p) => p.id);
await look("posts", "Phone A", guest, [...mineNow, ...other]); await look("posts", "Phone A", guest, mineNow); await look("posts", "Phone B", guest, [mineNow[0], "x", null]); await look("posts", "Phone C", owner, mineNow); await look("posts", "Phone D", guest, { length: 9 });
const seenBy = await owner.api("numbers");
assert.ok(mineNow.length > 1);
assert.deepEqual(mineNow.map((n) => seenBy.posts.find((p) => p.id === n).seen), mineNow.map((_, i) => (i ? 1 : 2)));
assert.deepEqual([seenBy.taps.viewed.at(-1), seenBy.taps.called.at(-1), seenBy.taps.chatted.at(-1), seenBy.taps.viewed.length], [2, 1, 0, 14], "one phone counts once a day");
assert.deepEqual(seenBy.rank, [null, 1]);
assert.ok(seenBy.hour >= 0);
assert.equal((await fan.api("numbers")).status, 404);
ok("the numbers of the owner");

// a customer who becomes a business
const turned = browser();
await turned.api("join", person("turned"));
await turned.api("review", { id, stars: 1 });
assert.equal((await turned.api("profile", { ...shopOf("turned"), phone: "x" })).field, "phone");
const now2 = (await turned.api("profile", shopOf("turned"))).me;
assert.deepEqual([now2.role, now2.status, now2.reviews], ["business", "pending", {}], "its waiting review is gone");
assert.equal((await turned.api("review", { id, stars: 1 })).status, 403);
ok("from customer to business");

// email, password, code
const page = (await owner("/account/security")).text;
assert.ok(page.includes(person("owner").email));
assert.equal((await owner("/account/password", { old: "wrong", password: "other-pass-number-2" })).status, 422);
assert.equal((await owner("/account/email", { old: "secret-pass-number-1", email: person("fan").email })).status, 422, "an email that another has");
await owner("/account/password", { old: "secret-pass-number-1", password: "other-pass-number-2" });
assert.ok(await owner.me(), "this phone stays signed in");
assert.equal((await guest("/forgot", { email: person("owner").email, code: "AAAA-AAAA-AAAA", password: "third-pass-number-3" })).status, 401);
const back = await guest("/forgot", { email: person("owner").email, code: joined.code, password: "third-pass-number-3" });
assert.match(back.text, /data-code/);
assert.equal(await owner.me(), null, "a new password ends the old sessions");
await owner.api("login", { email: person("owner").email, password: "third-pass-number-3" });
const reset = (await admin("/admin/reset", { email: person("owner").email })).text.match(/পাসওয়ার্ড: (\w+)/)[1];
assert.equal(await owner.me(), null);
assert.equal((await owner.api("login", { email: person("owner").email, password: reset })).status, 200);
const book = (await admin("/admin")).text.split("শেষ ৩০টি কাজ")[1];
assert.match(book, /পাসওয়ার্ড রিসেট[^]*রিভিউ সরানো[^]*প্ল্যান চালু[^]*ব্যবসা অনুমোদন/);
assert.ok(!book.includes(reset));
ok("password and email");

// what a stranger can send
const raw = (path, body, type, more) => guest(path, new TextEncoder().encode(body), { "content-type": type, ...more });
assert.equal((await raw("/api/login", "x".repeat(70000), "application/json")).status, 413);
assert.equal((await raw("/api/login", "{}", "text/plain")).status, 415);
for (const b of ["[]", "null", "{", "\"x\""]) assert.equal((await raw("/api/login", b, "application/json")).status, 400, b);
assert.equal((await raw("/api/join", "{}", "application/json", { origin: "https://evil.example" })).status, 403);
assert.equal((await raw("/api/hit", "[".repeat(5000), "application/json")).status, 204);
assert.equal((await raw("/forgot", "--broken", "multipart/form-data; boundary=x")).status, 400);
for (const [k, v] of [["x-content-type-options", /nosniff/], ["strict-transport-security", /max-age/], ["permissions-policy", /geolocation=\(self\)/], ["content-security-policy", /frame-ancestors 'none'/]]) assert.match(front.headers.get(k), v);
const guesses = [];
for (let i = 0; i < 9; i++) guesses.push((await guest.api("login", { email: `nobody-${uid}@example.com`, password: "wrong" })).status);
assert.deepEqual(guesses, [...Array(8).fill(401), 429], "guessing stops after eight");
ok("hostile requests");

// closing and deleting
const find = async (q) => (await admin(`/admin?q=${encodeURIComponent(q)}`)).text.split('id="find"')[1];
assert.ok((await find(`new NAME ${uid}`)).includes(`/place/${slug}`) && (await find("8801812345678")).includes(`/admin/listing/${id}/reject`), "any business by its name or number");
assert.match(await find("100%_"), /কোনো ব্যবসা নেই/, "signs are not wild cards");
await admin(`/admin/listing/${id}/reject`, { note: "পরীক্ষা" });
assert.match(await find("8801812345678"), /বন্ধ: পরীক্ষা[^]*আবার চালু করুন/);
assert.equal((await guest(at)).status, 404);
assert.deepEqual([(await owner.me()).status, (await owner.me()).note], ["rejected", "পরীক্ষা"]);
assert.equal((await owner("/account/delete", { old: "wrong" })).status, 422);
assert.equal((await owner("/account/delete", { old: reset })).to, "/");
assert.equal((await guest.api(`free?t=${encodeURIComponent(`New Name ${uid}`)}`)).taken, false);
await rival("/account/delete", { old: "secret-pass-number-1" }); await turned("/account/delete", { old: "secret-pass-number-1" });
assert.equal((await guest(`/cdn-cgi/handler/scheduled?cron=17+*+*+*+*`)).status, 200, "the hourly job runs");
ok("closing, deleting, the hourly job");
