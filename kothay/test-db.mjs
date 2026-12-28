// The database on its own, no running site needed:  node test-db.mjs
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { build } from "./src/tables.js";
import { badPassword, network, tooMany, cleanUp, now } from "./src/lib.js";
const steps = ["001", "002"].map((n) => readFileSync(new URL(`./sql/${n}.sql`, import.meta.url), "utf8"));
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
assert.equal(one(fresh, "SELECT COUNT(*) FROM steps"), 2, "every step once");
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
assert.equal(one(both, "SELECT COUNT(*) FROM steps"), 2);
ok("two starts at once");

// a step with a mistake in its last line changes nothing, and the repaired step then works
await assert.rejects(build(old, [...steps, "ALTER TABLE users ADD COLUMN extra TEXT; INSERT INTO nowhere VALUES (1);"]));
assert.equal(one(old, "SELECT COUNT(*) FROM steps"), 2);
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
  "UPDATE tries SET n = 1 WHERE key = 'x'",
]) {
  const plan = fresh.db.prepare("EXPLAIN QUERY PLAN " + q).all().map((r) => r.detail).join("; ");
  assert.doesNotMatch(plan, /SCAN/, `${q}\n${plan}`);
}
assert.match(fresh.db.prepare("EXPLAIN QUERY PLAN SELECT * FROM listings l WHERE l.type = 'hotel' AND l.status = 'approved' AND l.paid_until > 1 AND l.lat BETWEEN 23 AND 24").all()[0].detail, /listings_near/);
ok("no slow questions");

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
