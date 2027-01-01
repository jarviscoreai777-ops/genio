// Puts together what the browser may ask for: the files of the first page (home/) and those of the other pages (public/). wrangler runs it
// before every start and deploy. index.html is not among them: src/worker.js serves it, with the account of the visitor in it.
// It also writes that page in English, for the address /en, and the names of the foods in both languages (made/, read by src/ only)
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
cpSync("home", "dist", { recursive: true, filter: (f) => !/index\.html$/.test(f) });
cpSync("public", "dist", { recursive: true });

// The words stand once, in home/app.js, as tables that begin and end at the edge of the page
const app = readFileSync("home/app.js", "utf8"), stop = (why) => { throw new Error(`build.mjs: ${why}`); };
const table = (name) => new Function(`return ${new RegExp(`^const ${name} = ([[{][^]*?\n[\\]}])`, "m").exec(app)?.[1] ?? stop(`no ${name} in home/app.js`)}`)();
const EN = table("EN"), start = table("WAYS")[""].en, title = /^ {4}title: `\$\{BRAND\.en\}([^`$]+)`/m.exec(app)?.[1] ?? stop("no English title in home/app.js");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
let page = readFileSync("home/index.html", "utf8");
const swap = (from, to, times = 1) => { if (page.split(from).length !== times + 1) stop(`home/index.html has not ${times} × ${from}`); page = page.replaceAll(from, () => to); };
const first = {}; // the Bangla words by name, for app.js when somebody changes to Bangla here
const word = (key, bn) => { first[key] ??= bn; return esc(EN[key] ?? stop(`no English for ${key}`)); };
let done = 0;
const has = (tag, name) => new RegExp(` ${name}="([^"]*)"`).exec(tag)?.[1];
page = page.replace(/<[a-z][^<>]* data-t(?:-label|-hint)?="[^<>]*>[^<]*/g, (all) => {
  const end = all.indexOf(">") + 1, tag = all.slice(0, end), text = all.slice(end), t = has(tag, "data-t");
  const attr = (x, key, name) => { const k = has(x, key); if (!k) return x; done++; return x.replace(new RegExp(`( ${name}=)"([^"]*)"`), (_, a, bn) => `${a}"${word(k, bn)}"`); };
  if (t) done++;
  return attr(attr(tag, "data-t-label", "aria-label"), "data-t-hint", "placeholder") + (t ? word(t, text) : text);
});
if (done !== page.match(/ data-t(-label|-hint)?="/g).length) stop("a word of home/index.html was not found");
swap('<html lang="bn">', '<html lang="en">');
page = page.replace(/<title>[^<]*/, () => `<title>Kothay${title}`).replace(/(<h1 data-w="heading">)[^<]*/, (_, a) => a + esc(start.heading)).replace(/(data-places-title>)[^<]*/, (_, a) => a + esc(start.places))
  .replace(/(<meta name="description" content=)"[^"]*"/, '$1"Find restaurants and hotels in the 64 districts of Bangladesh by area, price, reviews and what is open now."');
swap("data-account-name>লগইন<", "data-account-name>Login<");
swap('data-w-hint="hint" placeholder="খাবার, হোটেল বা নাম"', `data-w-hint="hint" placeholder="${esc(start.hint)}"`);
swap('<option value="">সব জেলা<', '<option value="">All districts<');
swap("data-shot-does>ছবি আপলোড হচ্ছে<", "data-shot-does>Uploading the photo<");
swap('href="/privacy"', 'href="/en/privacy"');
swap("data-brand>কোথায়<", "data-brand>Kothay<", 2);
swap('data-lang="bn" lang="bn" aria-pressed="true"', 'data-lang="bn" lang="bn" aria-pressed="false"');
swap('data-lang="en" lang="en" aria-pressed="false"', 'data-lang="en" lang="en" aria-pressed="true"');
swap('<link rel="preload" href="fonts/noto-bn.woff2" as="font" type="font/woff2" crossorigin>', ["bebas", "albert"].map((f) => `<link rel="preload" href="fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join("\n"));
swap("</head>", `<script type="application/json" data-words>${JSON.stringify(first).replace(/</g, "\\u003c")}</script>\n</head>`);

mkdirSync("made", { recursive: true });
const write = (file, text) => { if (!existsSync(file) || readFileSync(file, "utf8") !== text) writeFileSync(file, text); }; // the same again would only wake up `wrangler dev`
write("made/en.html", page);
write("made/dishes.js", `export const DISHES = ${JSON.stringify(table("DISHES").map(([, bn, en]) => [bn, en]))};\n`);
