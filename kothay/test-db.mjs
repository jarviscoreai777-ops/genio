// The database on its own, no running site needed:  node test-db.mjs
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { build } from "./src/tables.js";
import { score, BEST, mayLead, arrange } from "./src/order.js";
import { badPassword, network, tooMany, cleanUp, now } from "./src/lib.js";
const steps = ["001", "002", "003"].map((n) => readFileSync(new URL(`./sql/${n}.sql`, import.meta.url), "utf8"));
const ok = (name) => console.log("ok  " + name);

// The few calls of Cloudflare D1 that the site uses, over SQLite; a batch is one transaction, as it is there
function d1(db = new DatabaseSync(":memory:")) {
  const call = (q, a = []) => ({
    bind: (...b) => call(q, b),
    first: async () => db.prepare(q).get(...a) ?? null,
    all: async () => ({ results: db.prepare(q).all(...a) }),
    run: async () => ({ meta: { changes: Number(db.prepare(q).run(...a).changes) } }),
    now: () => ({ results: /RETURNING|^\s*SELECT/i.test(q) ? db.prepare(q).all(...a) : (db.prepare(q).run(...a), []) }),
  });
  return {
    db, prepare: (q) => call(q),
    batch: async (list) => {
      db.exec("BEGIN");
      try { const out = list.map((s) => s.now()); db.exec("COMMIT"); return out; } catch (e) { db.exec("ROLLBACK"); throw e; }
    },
  };
}
const one = (d, q) => Object.values(d.db.prepare(q).get())[0];

// a new site
const fresh = d1();
await build(fresh, steps);
await build(fresh, steps);
assert.equal(one(fresh, "SELECT COUNT(*) FROM steps"), steps.length, "every step once");
ok("a new database");

// a site from before the steps, with people on it
const old = d1();
old.db.exec(steps[0]);
old.db.exec("INSERT INTO users (email, name, pass, created_at) VALUES ('a@example.com', 'A', 'x', 1); INSERT INTO listings (user_id, type, slug, name, district, area, address, phone, about, created_at, updated_at) VALUES (1, 'hotel', 's', 'Old Hotel', 'dhaka', 'a', 'b', '1', 'c', 1, 1); INSERT INTO attempts VALUES ('k', 1);");
await build(old, steps);
assert.equal(one(old, "SELECT name || reviews || stars FROM listings"), "Old Hotel00", "what was there stays, with the new columns");
assert.equal(one(old, "SELECT email FROM users"), "a@example.com");
ok("an older database is brought up to date");

// two copies of the site at the same moment
const both = d1();
await Promise.all([build(both, steps), build(both, steps), build(both, steps)]);
assert.equal(one(both, "SELECT COUNT(*) FROM steps"), steps.length);
ok("two starts at once");

// a step with a mistake in its last line changes nothing, and the repaired step then works
await assert.rejects(build(old, [...steps, "ALTER TABLE users ADD COLUMN extra TEXT; INSERT INTO nowhere VALUES (1);"]));
assert.equal(one(old, "SELECT COUNT(*) FROM steps"), steps.length);
assert.throws(() => old.db.prepare("SELECT extra FROM users"));
await build(old, [...steps, "ALTER TABLE users ADD COLUMN extra TEXT;"]);
assert.equal(one(old, "SELECT COUNT(*) FROM pragma_table_info('users') WHERE name = 'extra'"), 1);
ok("a broken step leaves no trace");

// questions that are asked all the time never read a whole table
for (const q of [
  "DELETE FROM sessions WHERE user_id = 1",
  "SELECT * FROM payments WHERE status = 'pending' ORDER BY id LIMIT 50",
  "SELECT 1 FROM payments WHERE listing_id = 1 AND status = 'pending'",
  "SELECT * FROM listings l WHERE l.type = 'hotel' AND l.district = 'dhaka' AND l.status = 'approved' AND l.paid_until > 1",
  "SELECT * FROM listings l WHERE l.type = 'hotel' AND l.status = 'approved' AND l.paid_until > 1 AND l.lat BETWEEN 23 AND 24",
  "SELECT * FROM listings l WHERE l.status = 'approved' AND l.paid_until > 1 AND l.plan = 'max'",
  "SELECT * FROM listings WHERE status = 'pending' ORDER BY id LIMIT 50",
  "SELECT * FROM reviews WHERE listing_id = 1 AND hidden = '' ORDER BY id DESC",
  "SELECT listing_id FROM reviews WHERE user_id = 1",
  "SELECT p.*, l.name FROM payments p LEFT JOIN listings l ON l.id = p.listing_id WHERE p.user_id = 1 ORDER BY p.created_at DESC, p.id DESC LIMIT 60",
  "SELECT l.id, EXISTS (SELECT 1 FROM payments p WHERE p.listing_id = l.id AND p.status = 'pending') AS waiting, (SELECT p.months FROM payments p WHERE p.listing_id = l.id AND p.status = 'approved' ORDER BY p.id DESC LIMIT 1) AS months FROM listings l WHERE l.user_id = 1 ORDER BY l.paid_until, l.id",
  "UPDATE tries SET n = 1 WHERE key = 'x'",
]) {
  const plan = fresh.db.prepare("EXPLAIN QUERY PLAN " + q).all().map((r) => r.detail).join("; ");
  assert.doesNotMatch(plan, /SCAN/, `${q}\n${plan}`);
}
assert.match(fresh.db.prepare("EXPLAIN QUERY PLAN SELECT * FROM listings l WHERE l.type = 'hotel' AND l.status = 'approved' AND l.paid_until > 1 AND l.lat BETWEEN 23 AND 24").all()[0].detail, /listings_near/);
ok("no slow questions");

// who comes first in a list
const spotOf = (id, plan, stars, reviews, km) => ({ id, plan, stars, reviews, ...(km != null && { km }) });
const ids = (list) => list.map((l) => l.id).join(), ads = (list) => list.filter((l) => l.ad).map((l) => l.id).join();
assert.ok(score(spotOf(1, "normal", 188, 40)) > score(spotOf(2, "normal", 5, 1)), "4.7 from forty people beats one 5");
assert.ok(score(spotOf(1, "normal", 5, 1)) > score(spotOf(2, "normal", 0, 0)) && score(spotOf(2, "normal", 0, 0)) > score(spotOf(3, "normal", 10, 5)), "a new place starts in the middle");
assert.equal(ids(arrange([spotOf(1, "normal", 188, 40), spotOf(2, "pro", 0, 0), spotOf(3, "normal", 0, 0), spotOf(4, "max", 0, 0), spotOf(5, "normal", 5, 5)])), "4,1,2,3,5", "sponsored, reviews, then plan between equals");
assert.equal(ads(arrange([spotOf(1, "pro", 50, 10), spotOf(2, "max", 17, 5)])), "", "a bad place cannot lead");
assert.equal(ids(arrange([spotOf(1, "pro", 50, 10), spotOf(2, "max", 17, 5)])), "1,2");
assert.ok(mayLead(spotOf(1, "max", 4, 4)) && mayLead(spotOf(1, "max", 35, 10)) && !mayLead(spotOf(1, "pro", 50, 10)), "four reviews are too few to judge; exactly 3.5 is enough");
for (const n of [1, 2, 3, 5, 8]) {
  const many = Array.from({ length: n }, (_, i) => spotOf(i + 1, "max", 0, 0)), seen = {};
  for (let t = 0; t < n * 6; t++) { const l = arrange(many, { at: t * 600 }); assert.equal(new Set(ids(l).split(",")).size, n, "nobody twice, nobody lost"); for (const id of ads(l).split(",")) seen[id] = (seen[id] || 0) + 1; }
  assert.deepEqual([Object.keys(seen).length, new Set(Object.values(seen)).size], [n, 1], `${n} sponsored places take equal turns`);
}
assert.equal(ads(arrange([spotOf(1, "normal", 0, 0)], { more: [spotOf(9, "max", 0, 0)] })), "9", "a sponsored place that the list was too short for");
assert.equal(ids(arrange([spotOf(1, "normal", 188, 40, 9), spotOf(2, "normal", 0, 0, 1), spotOf(3, "max", 0, 0, 25), spotOf(4, "max", 0, 0, 8)])), "4,2,1,3", "near: distance and reviews together, a far Max does not lead");
const many = Array.from({ length: 300 }, (_, i) => { const n = (i * 7) % 23; return [["normal", "pro", "max"][i % 3], Math.round(n * (2.5 + ((i * 13) % 26) / 10)), n]; });
const other = d1(); await build(other, steps);
for (const [i, [plan, stars, n]] of many.entries()) other.db.prepare("INSERT INTO listings (type, slug, name, district, area, address, phone, about, status, plan, paid_until, stars, reviews, created_at, updated_at) VALUES ('hotel', ?, 'x', 'dhaka', 'x', 'x', '', '', 'approved', ?, 9e9, ?, ?, 1, 1)").run(`s${i}`, plan, stars, n);
const byDb = other.db.prepare(`SELECT l.* FROM listings l ORDER BY ${BEST}`).all();
assert.equal(ids(byDb), ids(arrange(byDb.map((l) => ({ ...l, km: 99 }))).map((l) => l)), "the database and the site sort alike");
ok("the order of a list");

// counting tries
for (let i = 1; i <= 4; i++) assert.equal(await tooMany(fresh, "k", 3, 60), i > 3, `try ${i}`);
assert.equal(await tooMany(fresh, "other", 3, 60), false);
assert.equal(one(fresh, "SELECT COUNT(*) FROM tries"), 2, "one row for each key");
assert.equal(one(fresh, "SELECT COUNT(*) FROM tries WHERE key = 'k'"), 0, "kept as a hash");
fresh.db.exec("UPDATE tries SET until = 1");
assert.equal(await tooMany(fresh, "k", 3, 60), false, "a new window");
fresh.db.exec(`INSERT INTO sessions VALUES ('gone', NULL, 1), ('here', NULL, ${now() + 99}); INSERT INTO log (at, what) VALUES (1, 'x'), (${now()}, 'y')`);
await cleanUp(fresh);
assert.equal(one(fresh, "SELECT (SELECT COUNT(*) FROM sessions) || (SELECT COUNT(*) FROM tries) || (SELECT COUNT(*) FROM log)"), "111");
ok("counting tries, nightly cleaning");

// one line, one visitor
assert.equal(network("103.1.2.3"), "103.1.2.3");
assert.equal(network("2400:c600:1:2:aaaa::1"), network("2400:c600:1:2:bbbb:1:2:3"));
assert.equal(network("2400:c600::1"), network("2400:c600:0:0:9::"));
assert.notEqual(network("2400:c600:1:2::1"), network("2400:c600:1:3::1"));
ok("addresses");

for (const p of ["short", "12345678", "01712345678", "০১৭১২৩৪৫৬৭৮", "aaaaaaaa", "password123", "Bangladesh@2026", "rahim.uddin", "rahim.uddin@example.com"]) assert.ok(badPassword(p, "rahim.uddin@example.com"), p);
for (const p of ["secret-pass-1", "আমার নীল ছাতা", "passwordless cow 9", "tin bondhu 71"]) assert.equal(badPassword(p, "rahim.uddin@example.com"), "", p);
ok("passwords");
