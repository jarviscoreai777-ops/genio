// Gives a copy of everything to a script in the owner's Google account (google/kothay.gs), which keeps it in Google Drive: outside Cloudflare, so that
// it is still there when the account here is lost. It asks with BACKUP_KEY, a long secret; without that secret in the settings these addresses do not exist.
//   /backup/data       every table as JSON, without the pictures themselves and without the logins of phones
//   /backup/photos/7   one photo; pictures/7 the face of an account; clips/7 the six moments of a video; films/7 the video
//   /backup/done       the script says that all is saved: the admin page shows when that was
import { now, sameText, sha256, tooMany } from "./lib.js";

const SKIP = ["sessions", "tries", "steps"], PIECE = { photos: "data", pictures: "data", clips: "sheet" };
const answer = (body, type) => new Response(body, { headers: { "content-type": type, "cache-control": "private, no-store", "x-content-type-options": "nosniff" } });
const nothing = () => new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });

export async function backup({ req, env, db, ip }, what, id) {
  const key = env.BACKUP_KEY || "", given = (req.headers.get("authorization") || "").replace(/^Bearer /, "");
  if (key.length < 32) return nothing();
  if (!sameText(await sha256(given), await sha256(key))) return (await tooMany(db, `backup:${ip}`, 20, 3600), nothing());
  if (what === "data") return answer(JSON.stringify(await everything(db)), "application/json; charset=utf-8");
  if (what === "done") {
    await db.prepare("INSERT OR REPLACE INTO marks (key, at) VALUES ('backup', ?)").bind(now()).run();
    return answer("ok", "text/plain; charset=utf-8");
  }
  if (!/^\d+$/.test(id || "")) return nothing();
  if (what === "films") {
    const film = await env.FILMS.get(id, { type: "stream" });
    return film ? answer(film, "application/octet-stream") : nothing();
  }
  if (!Object.hasOwn(PIECE, what)) return nothing();
  const row = await db.prepare(`SELECT ${PIECE[what]} AS data FROM ${what} WHERE id = ?`).bind(+id).first();
  return row ? answer(new Uint8Array(row.data), "application/octet-stream") : nothing();
}

// All tables as they are at one moment, in the order in which they were made: what others point to comes first
async function everything(db) {
  const { results } = await db.prepare("SELECT m.name, (SELECT json_group_array(c.name) FROM pragma_table_info(m.name) c) AS cols FROM sqlite_master m WHERE m.type = 'table' AND m.name NOT GLOB 'sqlite_*' AND m.name NOT GLOB '_cf_*' AND m.name NOT GLOB 'd1_*' ORDER BY m.rowid").all();
  const tables = results.filter((t) => !SKIP.includes(t.name));
  const [steps, numbers, ...rows] = await db.batch([
    db.prepare("SELECT MAX(n) AS n FROM steps"), db.prepare("SELECT name, seq FROM sqlite_sequence"),
    ...tables.map((t) => db.prepare(`SELECT ${JSON.parse(t.cols).filter((c) => c !== PIECE[t.name]).map((c) => `"${c}"`).join(", ")} FROM "${t.name}"`)),
  ]);
  return { made: now(), steps: steps.results[0].n, numbers: numbers.results, tables: Object.fromEntries(tables.map((t, i) => [t.name, rows[i].results])) };
}
