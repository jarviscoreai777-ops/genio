// Puts a saved copy back. Two kinds of copies:
//   node restore.mjs "Kothay backup"      the folder from Google Drive (google/kothay.gs), unpacked: makes ready.sql and films-1.json, films-2.json ...
//   node restore.mjs kothay.sql ready.sql a file of `wrangler d1 export`
// D1 takes no command longer than 100 KB, but a photo in a copy is one long command. Here it goes in as a first piece, with the rest behind it
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
const PIECE = 60000; // hex digits, two for every byte
export const split = (sql) => sql.replace(/^(INSERT INTO ("\w+") \(("\w+"),[^\n]*?\) VALUES\((\d+),[^\n]*?)X'([0-9a-fA-F]+)'([^\n]*;)$/gm, (all, before, table, key, id, hex, after) => {
  if (all.length < 95000) return all;
  const col = /"(data|sheet)"/.exec(before)[0], rest = hex.slice(PIECE).match(new RegExp(`.{1,${PIECE}}`, "g")) || [];
  return [`${before}X'${hex.slice(0, PIECE)}'${after}`, ...rest.map((h) => `UPDATE ${table} SET ${col} = CAST(${col} || X'${h}' AS BLOB) WHERE ${key} = ${id};`)].join("\n");
});

// data: what /backup/data gave; file(name): the bytes of "photos-7", or null. The tables must be there and empty: open the new site once before
export function toSql({ tables, numbers }, file) {
  const lost = { photos: new Set(), pictures: new Set(), clips: new Set() }, col = { photos: "data", pictures: "data", clips: "sheet" };
  const word = (v) => v == null ? "NULL" : typeof v === "number" ? String(v) : `'${String(v).replaceAll("'", "''")}'`;
  const line = (table, row, bytes) => {
    const all = [...Object.entries(row).map(([k, v]) => [k, word(v)]), ...(bytes ? [[col[table], `X'${Buffer.from(bytes).toString("hex")}'`]] : [])];
    return `INSERT INTO "${table}" (${all.map(([k]) => `"${k}"`).join(",")}) VALUES(${all.map(([, v]) => v).join(",")});`;
  };
  // The files first, so that a post whose photo is not in the copy goes in without it
  const pieces = Object.keys(col).map((t) => [t, (tables[t] || []).flatMap((r) => { const bytes = file(`${t}-${r.id}`); if (bytes) return [line(t, r, bytes)]; lost[t].add(r.id); return []; })]);
  const made = new Map(pieces), out = ["PRAGMA defer_foreign_keys = true;"];
  for (const [t, rows] of Object.entries(tables)) out.push(...(made.get(t) || rows.map((r) => line(t, t !== "posts" ? r : { ...r, photo: lost.photos.has(r.photo) ? null : r.photo, clip: lost.clips.has(r.clip) ? null : r.clip }))));
  // Numbers that were used once are not given again: phones keep a photo under its number for a week
  out.push("DELETE FROM sqlite_sequence;", ...numbers.map((n) => `INSERT INTO sqlite_sequence (name, seq) VALUES(${word(n.name)},${n.seq});`));
  return { sql: split(out.join("\n") + "\n"), lost: Object.values(lost).reduce((n, s) => n + s.size, 0) };
}

const [, me, from, to = "ready.sql"] = process.argv;
if (me?.endsWith("restore.mjs") && from) {
  const long = (sql) => sql.split("\n").filter((l) => Buffer.byteLength(l) > 99000).length;
  if (statSync(from).isDirectory()) {
    const last = readdirSync(`${from}/data`).filter((f) => /\.json(\.gz)?$/.test(f)).sort().at(-1), bytes = readFileSync(`${from}/data/${last}`);
    const data = JSON.parse(last.endsWith(".gz") ? gunzipSync(bytes) : bytes), file = (name) => (existsSync(`${from}/files/${name}`) ? readFileSync(`${from}/files/${name}`) : null);
    const { sql, lost } = toSql(data, file);
    writeFileSync(to, sql);
    // The videos go into Workers KV, in parts of about 40 MB
    let part = [], size = 0, n = 0;
    const put = () => { if (part.length) writeFileSync(`films-${++n}.json`, JSON.stringify(part)); part = []; size = 0; };
    for (const { id } of data.tables.clips) { const film = file(`films-${id}`); if (!film) continue; part.push({ key: `${id}`, value: film.toString("base64"), base64: true }); if ((size += film.length) > 40e6) put(); }
    put();
    console.log(`${last}: ${to}${n ? `, films-1 … films-${n}.json` : ""}. ${lost ? `${lost} files were not in the copy (sent in the last day). ` : ""}${long(sql) ? `${long(sql)} commands are too long` : "Ready"}`);
  } else {
    const out = split(readFileSync(from, "utf8"));
    writeFileSync(to, out);
    console.log(long(out) ? `${long(out)} commands are still too long` : "Ready");
  }
}
