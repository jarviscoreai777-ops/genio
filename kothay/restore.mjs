// Makes a saved copy of the database fit to be read in again:  node restore.mjs kothay.sql ready.sql
// D1 takes no command longer than 100 KB, but a photo in a copy is one long command. Here it goes in as a first piece, with the rest behind it
import { readFileSync, writeFileSync } from "node:fs";
const PIECE = 60000; // hex digits, two for every byte
export const split = (sql) => sql.replace(/^(INSERT INTO ("\w+") \(("\w+"),[^\n]*?\) VALUES\((\d+),[^\n]*?)X'([0-9a-fA-F]+)'([^\n]*;)$/gm, (all, before, table, key, id, hex, after) => {
  if (all.length < 95000) return all;
  const col = /"(data|sheet)"/.exec(before)[0], rest = hex.slice(PIECE).match(new RegExp(`.{1,${PIECE}}`, "g")) || [];
  return [`${before}X'${hex.slice(0, PIECE)}'${after}`, ...rest.map((h) => `UPDATE ${table} SET ${col} = CAST(${col} || X'${h}' AS BLOB) WHERE ${key} = ${id};`)].join("\n");
});
if (process.argv[2]?.endsWith(".sql")) {
  const out = split(readFileSync(process.argv[2], "utf8")), long = out.split("\n").filter((l) => Buffer.byteLength(l) > 99000).length;
  writeFileSync(process.argv[3] || "ready.sql", out);
  console.log(long ? `${long} commands are still too long` : "Ready");
}
