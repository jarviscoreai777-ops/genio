// Walks through the whole business flow against a running local site:
//   npm run dev     then, in another window:  open the site once, npm run demo:local, npm test
// .dev.vars must hold ADMIN_PASSWORD="local-admin-password" and BKASH_NUMBER="01700000000"
import assert from "node:assert/strict";
import * as view from "./src/views.js";
import { PLANS, TERMS, costOf } from "./src/config.js";
const PLAN_DAYS = TERMS[1].days;
const BASE = process.env.BASE || "http://localhost:8787";
assert.match(BASE, /localhost|127\.0\.0\.1/, "only for a local site");
const uid = Date.now().toString(36);

function browser() {
  const jar = {};
  return async (path, body, extra = {}) => {
    const headers = { cookie: Object.entries(jar).map(([k, v]) => `${k}=${v}`).join("; "), ...(body !== undefined && { origin: BASE }), ...extra };
    const isForm = body && !(body instanceof Uint8Array) && typeof body === "object";
    const res = await fetch(BASE + path, { method: body !== undefined ? "POST" : "GET", headers, redirect: "manual", body: isForm ? new URLSearchParams(body) : body });
    for (const c of res.headers.getSetCookie()) { const [k, v] = c.split(";")[0].split("="); jar[k] = v; }
    return { status: res.status, to: res.headers.get("location"), type: res.headers.get("content-type"), headers: res.headers, text: await res.text() };
  };
}
const guest = browser(), owner = browser(), rival = browser(), admin = browser();
const ok = (name) => console.log("ok  " + name);

// search
assert.equal((await guest("/search?type=hotel&q=" + encodeURIComponent("Cox's Bazar"))).to, "/hotels/coxs-bazar");
assert.equal((await guest("/search?type=restaurant&q=Chittagong")).to, "/restaurants/chattogram");
assert.equal((await guest("/search?type=hotel&q=" + encodeURIComponent("ময়মনসিংহ জেলা"))).to, "/hotels/mymensingh");
assert.match((await guest("/search?type=restaurant&q=" + encodeURIComponent("ধানমন্ডি, ঢাকা"))).text, /demo-r1/);
assert.doesNotMatch((await guest("/search?type=hotel&q=" + encodeURIComponent("ধানমন্ডি"))).text, /demo-r1/);
assert.doesNotMatch((await guest("/search?type=restaurant&q=%25")).text, /demo-r1/);
const near = (await guest("/search?type=restaurant&lat=23.875&lng=90.38")).text;
assert.ok(near.indexOf("demo-r3") > 0 && near.indexOf("demo-r3") < near.indexOf("demo-r2"), "nearest first");
ok("search by district, area and location");

// food table
const eat = (await guest("/restaurants")).text;
assert.match(eat, /data-feast/);
assert.doesNotMatch((await guest("/hotels")).text, /\/dishes\//, "no food on the hotel side");
assert.doesNotMatch(eat.split("data-feast")[1].split("</section>")[0], /<button|class="btn/, "turned by hand only");
const inn = (n) => ({ slug: `inn-${n}`, type: "hotel", name: `হোটেল ${n}`, district: "sylhet", area: "জিন্দাবাজার", photo: n, price: 2000 });
const inns = (n) => String(view.typeIndex({ url: new URL(BASE + "/hotels"), origin: BASE, env: {} }, "hotel", Array.from({ length: n }, (_, i) => inn(i + 1)), []));
assert.equal(inns(6).match(/class="inn[^>]*href="\/place\/inn-/g).length, 6, "hotel photos on their own page");
assert.doesNotMatch(inns(6), /data-feast/, "the round table is for food only");
assert.doesNotMatch(inns(1), /data-stays/);
assert.doesNotMatch(eat, /type="radio"/, "the search under the table is for restaurants only");
for (const [, to] of eat.matchAll(/class="plate[^>]*href="([^"]+)"/g)) assert.equal((await guest(to)).status, 200, to);
assert.match((await guest("/food/biryani")).text, /demo-r1/);
assert.doesNotMatch((await guest("/food/seafood")).text, /demo-r1/);
assert.equal((await guest("/food/nothing")).status, 404);
const closer = (await guest("/food/biryani?lat=23.745&lng=90.375")).text;
assert.match(closer, /class="km"/, "one food, near me");
assert.match(closer, /noindex/);
assert.match((await guest("/food/biryani?lat=51.5&lng=0.1")).text, /বাংলাদেশের বাইরে/);
ok("food table");

// home page: both sides together
const front = (await guest("/")).text;
assert.match(front, /data-map[\s\S]*data-feast/);
assert.equal(front.match(/<h1/g).length, 1);
assert.match(String(view.home({ url: new URL(BASE), origin: BASE, env: {} }, [], {}, [inn(1), inn(2)])), /data-feast[\s\S]*data-stays/);

// SEO
assert.match((await guest("/hotels/coxs-bazar")).text, /noindex/, "demo-only page stays out of Google");
assert.doesNotMatch((await guest("/sitemap.xml")).text, /demo/);
assert.match((await guest("/robots.txt")).text, /Sitemap: http/);
assert.equal((await guest("/hotels/atlantis")).status, 404);
assert.equal((await guest("/hotels/constructor")).status, 404);
assert.equal((await guest("/hotels/")).status, 301);

// accounts
const person = (n) => ({ business: `${n} group`, name: n, email: `${n}-${uid}@example.com`, phone: "01712345678", password: "secret-pass-1" });
assert.equal((await owner("/signup/business", { ...person("owner"), phone: "" })).status, 422, "a business needs a phone");
assert.equal((await owner("/signup/business", { ...person("owner"), business: "" })).status, 422, "and a name");
const joined = await owner("/signup/business", person("owner"));
assert.match(joined.text, /href="\/dashboard\/new"/);
const codeIn = (t) => t.match(/data-code>([A-Z2-9-]{14})</)[1];
const ownerCode = codeIn(joined.text);
assert.match((await owner("/dashboard")).text, /owner group/);
assert.equal((await rival("/signup/business", person("rival"))).status, 200);
assert.equal((await guest("/signup/customer", person("owner"))).status, 422, "one account per email");
assert.equal((await guest("/login", { email: person("owner").email, password: "wrong" })).status, 401);
assert.equal((await guest("/login", { email: "nobody@example.com", password: "wrong" })).status, 401);
assert.equal((await owner("/logout", {}, { origin: "https://evil.example" })).status, 403);
ok("business accounts");

// customers: sign up from a place, come back to it, save it, upgrade later
const fan = browser(), mail = `fan-${uid}@example.com`;
const demo = (await guest("/place/demo-r1")).text;
assert.match(demo, /login\?next=\/place\/demo-r1/);
assert.match((await guest("/login?next=/place/demo-r1")).text, /name="next" value="\/place\/demo-r1"/);
assert.doesNotMatch((await guest("/login?next=https://evil.example")).text, /evil/);
const fanCode = codeIn((await fan("/signup/customer", { name: "Fan", email: mail, password: "secret-pass-1", next: "//evil.example" })).text);
await fan("/logout", {});
assert.equal((await fan("/login", { email: mail, password: "secret-pass-1", next: "/place/demo-r1" })).to, "/place/demo-r1");
const saveTo = (await fan("/place/demo-r1")).text.match(/\/save\/\d+/)[0];
assert.equal((await guest(saveTo, { on: "1" })).to, "/login");
for (let i = 0; i < 2; i++) assert.equal((await fan(saveTo, { on: "1" })).to, "/place/demo-r1");
assert.match((await fan("/account")).text, /demo-r1/);
assert.doesNotMatch((await rival("/account")).text, /demo-r1/, "saved places are private");
await fan(saveTo, { on: "0" });
assert.doesNotMatch((await fan("/account")).text, /demo-r1/);
assert.equal((await fan("/account/password", { old: "wrong", password: "another-pass-2" })).status, 422);
assert.equal((await fan("/account/password", { old: "secret-pass-1", password: "another-pass-2" })).status, 200);

// a wrong or old email can be changed by its owner, never to somebody else's
assert.equal((await fan("/account/email", { old: "wrong", email: "x" + mail })).status, 422);
assert.equal((await fan("/account/email", { old: "another-pass-2", email: person("owner").email })).status, 422);
assert.match((await fan("/account/email", { old: "another-pass-2", email: "new-" + mail })).text, new RegExp("new-" + mail));
assert.equal((await fan("/account")).status, 200, "still signed in");
assert.equal((await guest("/login", { email: mail, password: "another-pass-2" })).status, 401, "the old email is gone");

// forgotten password: the code works once, whatever its spacing or case
const lost = browser(), other = browser();
assert.equal((await lost("/forgot", { email: "new-" + mail, code: "AAAA-AAAA-AAAA", password: "third-pass-3" })).status, 401);
assert.equal((await lost("/forgot", { email: person("owner").email, code: fanCode, password: "third-pass-3" })).status, 401, "a code opens its own account only");
const back = await lost("/forgot", { email: "new-" + mail, code: fanCode.toLowerCase().replace(/-/g, " "), password: "third-pass-3" });
assert.equal(back.status, 200);
assert.equal((await lost("/account")).status, 200);
assert.equal((await fan("/account")).to, "/login", "everyone else is signed out");
assert.equal((await other("/forgot", { email: "new-" + mail, code: fanCode, password: "fourth-pass-4" })).status, 401, "used code");
assert.equal((await fan("/login", { email: "new-" + mail, password: "third-pass-3" })).to, "/account");
const fanCode2 = codeIn((await fan("/account/recovery", { old: "third-pass-3" })).text);
assert.notEqual(fanCode2, codeIn(back.text));
ok("changing email, forgotten password");

// profile; a customer's picture is for that customer only
const dot = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"));
assert.match((await fan("/account/edit", { name: "<i>New", color: "wine", district: "dhaka", about: "hi" })).text, /tone-wine[^]*&lt;i&gt;New/);
assert.equal((await fan("/account/edit", { name: "New", district: "constructor" })).status, 422);
assert.equal((await fan("/account/pic/face", new TextEncoder().encode("<svg onload=alert(1)>"))).status, 415);
assert.equal((await fan("/account/pic/other", dot)).status, 404);
const face1 = (await fan("/account/pic/face", dot)).text, face2 = (await fan("/account/pic/face", dot)).text;
assert.notEqual(face1, face2);
assert.equal((await fan(face1)).status, 404, "replaced");
assert.equal((await fan(face2)).type, "image/png");
assert.equal((await guest(face2)).status, 404);
assert.equal((await rival(face2)).status, 404);
await fan("/account/pic/face/delete", {});
assert.equal((await fan(face2)).status, 404);
ok("customer profile");
assert.match((await fan("/dashboard/new", {})).text, /account\/upgrade/, "customers cannot add a business");
assert.equal((await fan("/account/upgrade", { business: "Fan Hotel", phone: "123" })).status, 422);
assert.equal((await fan("/account/upgrade", { business: "Fan Hotel", phone: "01912345678" })).to, "/dashboard");
assert.match((await fan("/dashboard")).text, /Fan Hotel/);
assert.match((await fan("/dashboard")).text, /\/business\/fan-hotel-bd-/);

// business profile: hidden until something of it is live
const biz = (await owner("/dashboard")).text.match(/\/business\/[a-z0-9-]+/)[0];
const look = { business: "owner group", name: "Private Person", phone: "01712345678", color: "clay", about: "<b>about", district: "bogura", website: "example.com", facebook: "https://www.facebook.com/x" };
assert.equal((await owner("/account/edit", { ...look, website: "javascript:alert(1)" })).status, 422);
assert.equal((await owner("/account/edit", { ...look, facebook: "https://facebook.com.evil.example/x" })).status, 422);
assert.equal((await owner("/account/edit", look)).status, 200);
const logoAt = (await owner("/account/pic/face", dot)).text;
assert.equal((await owner(biz)).status, 200);
assert.equal((await guest(biz)).status, 404);
ok("customer accounts");

// a listing, with hostile text
const shop = { type: "hotel", name: `<b>Test</b> Hotel ${uid}`, district: "bogura", area: "সাতমাথা", address: "Road 1", loc: "https://www.google.com/maps/place/x/@24.8481,89.3730,17z", phone: "০১৭১২৩৪৫৬৭৮", whatsapp: "", price: "1200", hours: "", about: "</script><script>alert(1)</script> একটা পরীক্ষার হোটেল, দেখার জন্য বানানো হয়েছে।", tags: "এসি রুম" };
assert.equal((await owner("/dashboard/new", { ...shop, phone: "12" })).status, 422);
for (const loc of ["", "somewhere", "51.5, 0.1", "https://maps.app.goo.gl/abc123", "22.36, 91.80"]) assert.equal((await owner("/dashboard/new", { ...shop, loc })).status, 422, `location: ${loc}`);
assert.match((await owner("/dashboard/new", { ...shop, loc: "22.36, 91.80" })).text, /চট্টগ্রাম জেলার কাছে/, "a place far from its district");
const id = (await owner("/dashboard/new", shop)).to.match(/dashboard\/(\d+)\/photos/)[1];
const slug = (await owner("/dashboard")).text.match(/\/place\/([^"]+)/)[1];
assert.equal((await guest("/place/" + slug)).status, 404, "hidden before payment and approval");
assert.equal((await owner("/place/" + slug)).status, 200);
assert.equal((await rival(`/dashboard/${id}/edit`)).status, 404);
assert.equal((await rival(`/dashboard/${id}/pay/free`, {})).status, 404);
assert.equal((await owner(`/dashboard/${id}/pay/free`, {})).status, 422, "no free months without a photo");
assert.equal((await rival(`/dashboard/${id}/delete`, {})).status, 404);

// photos: 3 on Normal
const png = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"));
for (let i = 0; i < 3; i++) assert.equal((await owner(`/dashboard/${id}/photos`, png)).status, 201);
assert.equal((await owner(`/dashboard/${id}/photos`, png)).status, 409);
assert.equal((await owner(`/dashboard/${id}/photos`, new TextEncoder().encode("<svg onload=alert(1)>"))).status, 415);
const img = (await owner(`/dashboard/${id}/photos`)).text.match(/\/img\/\d+/)[0];
assert.equal((await owner(img)).type, "image/png");
assert.equal((await guest(img)).status, 404, "nobody else sees a photo before the place is live");
assert.equal((await rival(img)).status, 404);
assert.equal((await owner(`/dashboard/${id}/photos`, new Uint8Array(700001))).status, 413);
assert.equal((await guest(logoAt)).status, 404, "nor the logo");
ok("listing and photos");

// payment
const pay = { plan: "normal", sender: "01812345678", trxid: ("TRX" + uid).toUpperCase() };
assert.equal((await owner(`/dashboard/${id}/pay`, pay)).to, "/account/bill");
const bills = async (who = owner) => (await who("/account/bill")).text;
assert.ok((await bills()).includes(pay.trxid) && /যাচাই চলছে/.test(await bills()), "a sent bill is seen at once");
assert.ok(!(await bills()).includes(`/dashboard/${id}/pay"`), "no second payment while the first is being checked");
assert.match(await bills(), /এ পর্যন্ত দিয়েছেন<\/dt><dd>৳০</, "not counted before the money is there");
assert.equal((await guest("/account/bill")).to, "/login");
assert.ok(!(await bills(rival)).includes(pay.trxid), "nobody sees the bills of others");
assert.equal((await owner(`/dashboard/${id}/pay`, pay)).status, 422, "same TrxID twice");
assert.equal((await owner(`/admin/listing/${id}/approve`, {})).to, "/admin", "owners are not admins");
assert.equal((await admin("/admin/login", { password: "nope" })).status, 401);
assert.equal((await admin("/admin/login", { password: "local-admin-password" })).status, 303);
const findPay = async () => (await admin("/admin")).text.split("<section").find((s) => s.includes(pay.trxid)).match(/payment\/(\d+)\/approve/)[1];
const p1 = await findPay();
await admin(`/admin/payment/${p1}/approve`, {});
assert.equal((await guest("/place/" + slug)).status, 404, "paid but not yet approved");
await admin(`/admin/listing/${id}/approve`, {});
const live = (await guest("/place/" + slug)).text;
assert.equal((await guest(img)).type, "image/png");
assert.match((await guest(img)).headers.get("cache-control"), /public/);
assert.match(live, /"@type":"Hotel"/);
assert.match(live, /data-way="24\.8481,89\.373"/, "its map is there by itself");
assert.doesNotMatch(live, /<script>alert|<b>Test/);
assert.doesNotMatch(live, /noindex/);
JSON.parse(live.match(/ld\+json">(.*?)<\/script>/s)[1]);
assert.match((await guest("/hotels/bogura")).text, new RegExp(slug));
assert.match((await guest("/hotels/bogura?tag=" + encodeURIComponent("এসি রুম") + "&max=1500")).text, new RegExp(slug));
assert.doesNotMatch((await guest("/hotels/bogura?max=500")).text, new RegExp(slug));
assert.match((await guest("/sitemap.xml")).text, new RegExp(slug));
const shown = await guest(biz);
assert.equal(shown.status, 200);
assert.match(shown.text, new RegExp(slug));
assert.match(shown.text, /href="https:\/\/example\.com\/"/);
assert.doesNotMatch(shown.text, /<b>about|Private Person|01712345678|noindex/);
assert.ok(!shown.text.includes(person("owner").email), "the login email stays private");
assert.equal((await guest(logoAt)).type, "image/png");
assert.ok(live.includes(biz), "the place links to the business");
assert.ok((await guest("/sitemap.xml")).text.includes(biz));
assert.doesNotMatch((await guest("/sitemap.xml")).text, /\/food\//, "only foods that a real restaurant has");
ok("payment, approval, going live and business profile");

// What is left of Normal becomes days of Max of the same worth; approving twice adds nothing
pay.trxid += "B"; pay.plan = "max";
await owner(`/dashboard/${id}/pay`, pay);
const p2 = await findPay();
await admin(`/admin/payment/${p2}/approve`, {});
assert.match((await admin(`/admin/payment/${p2}/approve`, {})).text, /আগেই দেখা/);
const after = (plan) => PLAN_DAYS + Math.round(PLAN_DAYS * PLANS.normal.price / PLANS[plan].price);
const until = new Date(Date.now() + after("max") * 864e5).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });
assert.ok((await owner("/dashboard")).text.includes(until), "the new days and the worth of the old ones");
const money = (n) => `৳${n.toLocaleString("bn-BD")}`, owed = await bills();
assert.ok(owed.includes(`পরের বিল ${until}, ${money(PLANS.max.price)}`), "the next bill");
assert.ok(owed.includes(`এখন মাসে মোট</dt><dd>${money(PLANS.max.price)}<`) && owed.includes(`এ পর্যন্ত দিয়েছেন</dt><dd>${money(PLANS.normal.price + PLANS.max.price)}<`));
assert.equal(owed.match(/টাকা পেয়েছি/g).length, 2, "both payments are listed");
await owner(`/dashboard/${id}/pay`, { ...pay, trxid: pay.trxid + "X" });
await admin(`/admin/payment/${await findPay()}/reject`, {});
assert.match(await bills(), /টাকা মেলেনি[^]*আবার পাঠান/);
assert.ok((await bills()).includes(`এ পর্যন্ত দিয়েছেন</dt><dd>${money(PLANS.normal.price + PLANS.max.price)}<`), "a refused payment is not counted");
assert.match((await guest("/hotels/bogura")).text, /class="flag">স্পনসর্ড</, "Max leads and is marked");
assert.match((await guest("/hotels/bogura")).text, /“স্পনসর্ড” জায়গা টাকা দিয়ে উপরে থাকে/);
assert.doesNotMatch((await guest(biz)).text, /স্পনসর্ড/, "no mark where nobody paid to be first");
assert.match((await guest("/pricing")).text, /প্রথম ২টা জায়গা[^]*৩\.৫ তারার নিচে/, "owners read the rule before they pay");
ok("changing plan, the sponsored place");

// the free months: asked, counted from approval, once
const cafe = { ...shop, name: `Free Cafe ${uid}`, phone: "01711" + String(Date.now()).slice(-6), type: "restaurant", tags: "ক্যাফে" };
const freeId = (await fan("/dashboard/new", { ...cafe, price: "" })).to.match(/dashboard\/(\d+)/)[1];
const offer = (await fan(`/dashboard/${freeId}/pay`)).text;
assert.match(offer, /আসল ছবি[^]*দাম লিখুন/, "says what is missing");
assert.doesNotMatch(offer, /pay\/free/);
await fan(`/dashboard/${freeId}/photos`, png);
await fan(`/dashboard/${freeId}/edit`, cafe);
assert.match((await fan(`/dashboard/${freeId}/pay`)).text, /pay\/free/);
assert.equal((await fan(`/dashboard/${freeId}/pay/free`, {})).to, "/dashboard");
assert.match((await fan("/dashboard")).text, /পেজ চালু হলে সেদিন থেকে/);
const freeSlug = (await fan("/dashboard")).text.match(/\/place\/(free-cafe[^"]+)/)[1];
assert.equal((await guest("/place/" + freeSlug)).status, 404, "not before approval");
assert.match((await admin("/admin")).text, /ফ্রি চেয়েছেন/);
await admin(`/admin/listing/${freeId}/approve`, {});
assert.equal((await guest("/place/" + freeSlug)).status, 200);
const dayIn = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });
const freeDash = (await fan("/dashboard")).text;
assert.ok(freeDash.includes(`Normal ফ্রি, ${dayIn(90)}`), "90 days from today");
assert.match(await bills(fan), /এখন ফ্রি, তারপর মাসে ৳১৫০[^]*আর ৯০ দিন বাকি/);
assert.match(await bills(fan), /এখন মাসে মোট<\/dt><dd>৳০</, "free months cost nothing");
assert.match(freeDash, /facebook\.com\/sharer[^"]*free-cafe/);
await admin(`/admin/listing/${freeId}/approve`, {});
assert.equal((await fan(`/dashboard/${freeId}/pay/free`, {})).status, 422, "only once");
assert.match((await admin(`/admin/listing/${freeId}/more`, {})).text, /ফ্রি দেওয়া হয়েছে/);
assert.match((await admin(`/admin/listing/${freeId}/more`, {})).text, /আর বাড়ানো যাবে না/);
assert.ok((await fan("/dashboard")).text.includes(dayIn(120)));
pay.trxid += "C"; pay.plan = "normal";
await fan(`/dashboard/${freeId}/pay`, pay);
await admin(`/admin/payment/${await findPay()}/approve`, {});
assert.ok((await fan("/dashboard")).text.includes(dayIn(150)), "Normal is added after the free days");
pay.trxid += "D"; pay.plan = "pro";
await fan(`/dashboard/${freeId}/pay`, pay);
await admin(`/admin/payment/${await findPay()}/approve`, {});
assert.ok((await fan("/dashboard")).text.includes(`Pro প্ল্যান, ${dayIn(after("pro"))}`), "free days do not turn into Pro, paid days do by their worth");
// a whole year at once
assert.equal((await fan(`/dashboard/${freeId}/pay`, { ...pay, months: 6 })).status, 422, "only the offered times");
pay.trxid += "E"; pay.months = 12;
await fan(`/dashboard/${freeId}/pay`, pay);
assert.match((await admin("/admin")).text, new RegExp(`Pro ১ বছর, ${money(costOf("pro", 12))}`), "the admin sees what should have come");
await admin(`/admin/payment/${await findPay()}/approve`, {});
assert.ok((await bills(fan)).includes(`পরের বিল ${dayIn(after("pro") + TERMS[12].days)}, ১ বছরের ${money(costOf("pro", 12))}`), "365 days more, and the next bill is for a year too");
assert.match((await fan(`/dashboard/${freeId}/pay`)).text, /name="months" value="12" required checked/);
delete pay.months;
await fan(`/dashboard/${freeId}/delete`, {});
const againId = (await fan("/dashboard/new", cafe)).to.match(/dashboard\/(\d+)/)[1];
assert.match((await admin("/admin")).text, /আগেও ফ্রি নেওয়া হয়েছে: Free Cafe/);
await fan(`/dashboard/${againId}/delete`, {});
assert.match((await guest("/pricing")).text, /৩ মাস ফ্রি/);
assert.ok((await guest("/pricing")).text.includes(`একবারে ১ বছর নিলে ${money(costOf("normal", 12))}`));
ok("free months");

// reviews: customers only, one each, the total always right
const eater = browser(), eater2 = browser(), at = "/place/" + slug, eatMail = `eater-${uid}@example.com`;
await eater("/signup/customer", { name: "<i>Eater", email: eatMail, password: "secret-pass-1" });
await eater2("/signup/customer", { name: "Second", email: "2" + eatMail, password: "secret-pass-1" });
assert.equal((await eater("/account/bill")).to, "/account", "customers have no bills");
assert.equal((await guest(`/review/${id}`, { stars: 5 })).to, "/login");
assert.equal((await owner(`/review/${id}`, { stars: 5 })).status, 403, "not of your own place");
assert.equal((await rival(`/review/${id}`, { stars: 1 })).status, 403, "not by another business");
for (const stars of ["", "0", "6", "4.5", "x"]) assert.equal((await eater(`/review/${id}`, { stars })).status, 422, `stars: ${stars}`);
assert.equal((await eater("/review/999999", { stars: 5 })).status, 404);
assert.equal((await eater(`/review/${id}`, { stars: 1, text: "first" })).to, at + "#reviews");
await eater(`/review/${id}`, { stars: 5, text: "<script>alert(2)</script>ভালো" });
await eater2(`/review/${id}`, { stars: 4 });
const talk = (await guest(at)).text;
assert.match(talk, /৪\.৫<\/b> \(২টি রিভিউ\)/);
assert.match(talk, /&lt;i&gt;Eater/);
assert.doesNotMatch(talk, /<script>alert|first/);
assert.deepEqual(JSON.parse(talk.match(/ld\+json">(.*?)<\/script>/s)[1]).aggregateRating, { "@type": "AggregateRating", ratingValue: 4.5, reviewCount: 2, bestRating: 5, worstRating: 1 });
assert.match((await guest("/hotels/bogura")).text, /৪\.৫ \(২\)/, "stars in the list");

// the owner answers, nobody else can
const said = talk.split('class="said"').length - 1, own = (await owner(at)).text, ofEater = own.split('class="said"').find((x) => x.includes("Eater")).match(/\/reply\/(\d+)/)[1];
assert.equal(said, 2);
assert.equal((await rival(`/reply/${ofEater}`, { text: "bad" })).status, 404);
assert.equal((await owner(`/reply/${ofEater}`, { text: "ধন্যবাদ, আবার আসবেন" })).to, at + "#reviews");
assert.match((await guest(at)).text, /মালিকের উত্তর[^]*আবার আসবেন/);

// a report goes to the admin, who may take the review away; its writer cannot put it back
assert.equal((await guest(`/report/${id}`, { why: "ভুল ঠিকানা" })).to, "/login");
assert.equal((await rival(`/report/${id}`, { why: "x" })).status, 422);
assert.match((await rival(`/report/${id}`, { why: `ঠিকানা ভুল ${uid}` })).text, /ব্যবস্থা নেব/);
await rival(`/report/${id}`, { why: `আবার ${uid}` });
await owner(`/report/${id}`, { why: `মিথ্যা কথা ${uid}`, review: ofEater });
const desk = (await admin("/admin")).text;
assert.ok(desk.includes(`ঠিকানা ভুল ${uid}`) && desk.includes(`মিথ্যা কথা ${uid}`));
assert.ok(!desk.includes(`আবার ${uid}`), "one report each");
assert.equal((await rival(`/admin/review/${ofEater}/hide`, { note: "x" })).to, "/admin");
await admin(`/admin/review/${ofEater}/hide`, { note: "গালি" });
assert.ok(!(await admin("/admin")).text.includes(`মিথ্যা কথা ${uid}`), "the report is done with");
assert.match((await guest(at)).text, /৪<\/b> \(১টি রিভিউ\)/);
assert.match((await eater(at)).text, /সরানো হয়েছে। কারণ: গালি/);
await eater(`/review/${id}`, { stars: 5, text: "again" });
await eater(`/review/${id}/delete`, {});
await eater(`/review/${id}`, { stars: 5, text: "again" });
assert.match((await guest(at)).text, /\(১টি রিভিউ\)/);

// someone who opens a business later cannot review any more, but can still take the old review back
const turned = browser();
await turned("/signup/customer", { name: "Turned", email: `turned-${uid}@example.com`, password: "secret-pass-1" });
await turned(`/review/${id}`, { stars: 1 });
await turned("/account/upgrade", { business: "Turned Hotel", phone: "01912345678" });
const page2 = (await turned(at)).text;
assert.ok(!page2.includes(`action="/review/${id}"`) && page2.includes(`action="/review/${id}/delete"`));
await turned(`/review/${id}/delete`, {});
assert.match((await guest(at)).text, /\(১টি রিভিউ\)/);

// an account can be deleted by its owner; its review and stars go with it
assert.equal((await eater2("/account/delete", { old: "wrong" })).status, 422);
assert.equal((await eater2("/account/delete", { old: "secret-pass-1" })).to, "/");
assert.equal((await eater2("/account")).to, "/login");
assert.equal((await guest("/login", { email: "2" + eatMail, password: "secret-pass-1" })).status, 401);
assert.match((await guest(at)).text, /এখনো কেউ রিভিউ দেননি/);
assert.doesNotMatch((await guest(at)).text, /aggregateRating/);
ok("reviews, answers, reports, deleting an account");

// what a stranger can send
const raw = (path, body, type) => guest(path, new TextEncoder().encode(body), { "content-type": type });
assert.equal((await raw("/login", "x".repeat(70000), "application/x-www-form-urlencoded")).status, 413);
assert.equal((await raw("/login", "{}", "application/json")).status, 400);
assert.equal((await raw("/login", "--broken", "multipart/form-data; boundary=x")).status, 400);
assert.equal((await raw("/api/hit", "[".repeat(5000), "application/json")).status, 204);
assert.equal((await raw("/api/hit", "null", "application/json")).status, 204);
for (const password of ["short", "01712345678", "password123"]) assert.equal((await guest("/signup/customer", { name: "W", email: `w-${uid}@example.com`, password })).status, 422, password);
const front2 = (await guest("/")).headers;
for (const [k, v] of [["x-content-type-options", /nosniff/], ["strict-transport-security", /max-age/], ["permissions-policy", /geolocation=\(self\)/], ["content-security-policy", /frame-ancestors 'none'/]]) assert.match(front2.get(k), v);
assert.equal((await guest("/style.css")).headers.get("x-content-type-options"), "nosniff");
const guesses = [];
for (let i = 0; i < 9; i++) guesses.push((await guest("/login", { email: `nobody-${uid}@example.com`, password: "wrong" })).status);
assert.deepEqual(guesses, [...Array(8).fill(401), 429], "guessing stops after eight");
ok("hostile requests");

// counters, closing, password reset, delete
for (let i = 0; i < 3; i++) await guest("/api/hit", JSON.stringify({ id: +id, kind: "view" }));
assert.match((await owner("/dashboard")).text, /১ বার দেখা/);
await admin(`/admin/listing/${id}/reject`, { note: "পরীক্ষা" });
assert.equal((await guest("/place/" + slug)).status, 404);
assert.equal((await owner(img)).status, 200);
const fresh = (await admin("/admin/reset", { email: person("owner").email })).text.match(/পাসওয়ার্ড: (\w+)/)[1];
const book = (await admin("/admin")).text.split("শেষ ৩০টি কাজ")[1];
assert.match(book, /পাসওয়ার্ড রিসেট: owner-[^]*ব্যবসা বন্ধ বা ফেরত: &lt;b&gt;Test[^]*রিভিউ সরানো[^]*পেমেন্ট অনুমোদন: TRX[^]*লগইন: /, "the log, newest first");
assert.ok(!book.includes(fresh), "without the new password");
assert.equal((await owner("/dashboard")).to, "/login", "old sessions end");
assert.equal((await guest(biz)).status, 404, "nothing live any more");
assert.equal((await guest("/forgot", { email: person("owner").email, code: ownerCode, password: "third-pass-3" })).status, 401, "a reset cancels the code");
assert.equal((await owner("/login", { email: person("owner").email, password: fresh })).to, "/dashboard");
assert.equal((await owner(`/dashboard/${id}/delete`, {})).status, 303);
assert.equal((await owner("/place/" + slug)).status, 404);
ok("counters, closing, password reset, delete");
