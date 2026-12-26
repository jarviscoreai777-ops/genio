// Walks through the whole business flow against a running local site:
//   npm run db:local && npm run demo:local && npm run dev     then, in another window:  npm test
// .dev.vars must hold ADMIN_PASSWORD="local-admin-password" and BKASH_NUMBER="01700000000"
import assert from "node:assert/strict";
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
    return { status: res.status, to: res.headers.get("location"), type: res.headers.get("content-type"), text: await res.text() };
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
assert.equal((await owner("/signup/business", person("owner"))).to, "/dashboard/new");
assert.match((await owner("/dashboard")).text, /owner group/);
assert.equal((await rival("/signup/business", person("rival"))).status, 303);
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
assert.equal((await fan("/signup/customer", { name: "Fan", email: mail, password: "secret-pass-1", next: "//evil.example" })).to, "/account");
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
assert.equal((await fan("/account/password", { old: "secret-pass-1", password: "another-pass-2" })).to, "/account");
assert.match((await fan("/account/profile", { name: "<i>New" })).text, /&lt;i&gt;New/);
assert.match((await fan("/dashboard/new", {})).text, /account\/upgrade/, "customers cannot add a business");
assert.equal((await fan("/account/upgrade", { business: "Fan Hotel", phone: "123" })).status, 422);
assert.equal((await fan("/account/upgrade", { business: "Fan Hotel", phone: "01912345678" })).to, "/dashboard");
assert.match((await fan("/dashboard")).text, /Fan Hotel/);
ok("customer accounts");

// a listing, with hostile text
const shop = { type: "hotel", name: `<b>Test</b> Hotel ${uid}`, district: "bogura", area: "সাতমাথা", address: "Road 1", loc: "https://www.google.com/maps/place/x/@24.8481,89.3730,17z", phone: "০১৭১২৩৪৫৬৭৮", whatsapp: "", price: "1200", hours: "", about: "</script><script>alert(1)</script> একটা পরীক্ষার হোটেল, দেখার জন্য বানানো হয়েছে।", tags: "এসি রুম" };
assert.equal((await owner("/dashboard/new", { ...shop, phone: "12" })).status, 422);
const id = (await owner("/dashboard/new", shop)).to.match(/dashboard\/(\d+)\/photos/)[1];
const slug = (await owner("/dashboard")).text.match(/\/place\/([^"]+)/)[1];
assert.equal((await guest("/place/" + slug)).status, 404, "hidden before payment and approval");
assert.equal((await owner("/place/" + slug)).status, 200);
assert.equal((await rival(`/dashboard/${id}/edit`)).status, 404);
assert.equal((await rival(`/dashboard/${id}/delete`, {})).status, 404);

// photos: 3 on Normal
const png = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"));
for (let i = 0; i < 3; i++) assert.equal((await owner(`/dashboard/${id}/photos`, png)).status, 201);
assert.equal((await owner(`/dashboard/${id}/photos`, png)).status, 409);
assert.equal((await owner(`/dashboard/${id}/photos`, new TextEncoder().encode("<svg onload=alert(1)>"))).status, 415);
const img = (await owner(`/dashboard/${id}/photos`)).text.match(/\/img\/\d+/)[0];
assert.equal((await guest(img)).type, "image/png");
ok("listing and photos");

// payment
const pay = { plan: "normal", sender: "01812345678", trxid: ("TRX" + uid).toUpperCase() };
assert.equal((await owner(`/dashboard/${id}/pay`, pay)).to, "/dashboard");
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
assert.match(live, /"@type":"Hotel"/);
assert.doesNotMatch(live, /<script>alert|<b>Test/);
assert.doesNotMatch(live, /noindex/);
JSON.parse(live.match(/ld\+json">(.*?)<\/script>/s)[1]);
assert.match((await guest("/hotels/bogura")).text, new RegExp(slug));
assert.match((await guest("/hotels/bogura?tag=" + encodeURIComponent("এসি রুম") + "&max=1500")).text, new RegExp(slug));
assert.doesNotMatch((await guest("/hotels/bogura?max=500")).text, new RegExp(slug));
assert.match((await guest("/sitemap.xml")).text, new RegExp(slug));
ok("payment, approval and going live");

// 30 days of Normal are worth 10 days of Max; approving twice adds nothing
pay.trxid += "B"; pay.plan = "max";
await owner(`/dashboard/${id}/pay`, pay);
const p2 = await findPay();
await admin(`/admin/payment/${p2}/approve`, {});
assert.match((await admin(`/admin/payment/${p2}/approve`, {})).text, /আগেই দেখা/);
const until = new Date(Date.now() + 40 * 864e5).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });
assert.ok((await owner("/dashboard")).text.includes(until), "40 days in total");
ok("changing plan");

// counters, closing, password reset, delete
for (let i = 0; i < 3; i++) await guest("/api/hit", JSON.stringify({ id: +id, kind: "view" }));
assert.match((await owner("/dashboard")).text, /১ বার দেখা/);
await admin(`/admin/listing/${id}/reject`, { note: "পরীক্ষা" });
assert.equal((await guest("/place/" + slug)).status, 404);
const fresh = (await admin("/admin/reset", { email: person("owner").email })).text.match(/পাসওয়ার্ড: (\w+)/)[1];
assert.equal((await owner("/dashboard")).to, "/login", "old sessions end");
assert.equal((await owner("/login", { email: person("owner").email, password: fresh })).to, "/dashboard");
assert.equal((await owner(`/dashboard/${id}/delete`, {})).status, 303);
assert.equal((await owner("/place/" + slug)).status, 404);
ok("counters, closing, password reset, delete");
