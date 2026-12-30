// Puts together what the browser may ask for: the files of the first page (home/) and those of the other pages (public/). wrangler runs it
// before every start and deploy. index.html is not among them: src/worker.js serves it, with the account of the visitor in it
import { cpSync, rmSync } from "node:fs";
rmSync("dist", { recursive: true, force: true });
cpSync("home", "dist", { recursive: true, filter: (f) => !/index\.html$/.test(f) });
cpSync("public", "dist", { recursive: true });
