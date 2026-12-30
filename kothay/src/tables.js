// Builds the database and brings an older one up to date. Every file in sql/ is one step and runs exactly once, in order.
// Once the site is live a step is never edited: a change to the tables is a new file at the end.
import { now } from "./lib.js";

// A statement ends with a line; the ; inside a trigger stands in the middle of one
const statements = (file) => file.replace(/--.*$/gm, "").split(/;\s*$/m).map((s) => s.trim()).filter(Boolean);
const last = async (db) => (await db.prepare("SELECT COALESCE(MAX(n), 0) AS n FROM steps").first()).n;

export async function build(db, steps) {
  await db.prepare("CREATE TABLE IF NOT EXISTS steps (n INTEGER PRIMARY KEY, at INTEGER NOT NULL)").run();
  for (let n = await last(db); n < steps.length; n = await last(db)) {
    try {
      // A batch is all or nothing: a step that fails half-way leaves the tables and what is in them as they were
      await db.batch([db.prepare("INSERT INTO steps (n, at) VALUES (?, ?)").bind(n + 1, now()), ...statements(steps[n]).map((s) => db.prepare(s))]);
    } catch (e) {
      // Two copies of the site may start at the same moment; the slower one finds the step done
      if (await last(db) <= n) throw e;
    }
  }
}
