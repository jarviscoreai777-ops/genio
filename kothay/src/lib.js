// Small helpers: safe HTML, reading requests, passwords, sessions, throttling
import { CONFIRM } from "./config.js";

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

class Raw {
  constructor(s) { this.s = s; }
  toString() { return this.s; }
}
export const raw = (s) => new Raw(String(s));

const put = (v) =>
  v instanceof Raw ? v.s : Array.isArray(v) ? v.map(put).join("") : v === false || v == null ? "" : esc(v);

// Every ${value} is escaped unless it is itself html`` or raw()
export const html = (parts, ...vals) =>
  new Raw(parts.reduce((out, p, i) => out + p + (i < vals.length ? put(vals[i]) : ""), ""));

// "<" is escaped so that owner text can never close the script tag
export const jsonLd = (data) =>
  raw(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);

export const now = () => Math.floor(Date.now() / 1000);
export const bnNum = (n) => Number(n).toLocaleString("bn-BD");
export const taka = (n) => `৳${bnNum(n)}`;
export const bnDate = (t) =>
  new Date(t * 1000).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });

export const bnTime = (t) =>
  new Date(t * 1000).toLocaleString("bn-BD", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" });

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const unhex = (s) => Uint8Array.from(s.match(/../g), (h) => parseInt(h, 16));
export const randomHex = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
export const sha256 = async (s) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));

// Thrown anywhere below the router to answer at once
export class Stop {
  constructor(status, words) { Object.assign(this, { status, words }); }
}

// A request body, but never more of it than max bytes, whatever its headers say
export async function readBody(req, max, tooBig = "যা পাঠিয়েছেন তা বেশি বড়।") {
  if (+req.headers.get("content-length") > max) throw new Stop(413, tooBig);
  const parts = [];
  let size = 0;
  if (req.body) for await (const part of req.body) {
    size += part.byteLength;
    if (size > max) throw new Stop(413, tooBig);
    parts.push(part);
  }
  return new Blob(parts).arrayBuffer();
}

// The largest form is a business with 1,500 letters about itself; 64 KB is several times that
export async function readForm(req) {
  const body = await readBody(req, 65536);
  try {
    return await new Response(body, { headers: { "content-type": req.headers.get("content-type") || "" } }).formData();
  } catch { throw new Stop(400, "ফর্মটা পড়া যায়নি। আবার চেষ্টা করুন।"); }
}

// One field as plain text: no control characters, no outer spaces, not longer than max
export const clean = (value, max = 80) => String(value ?? "").normalize("NFC").replace(/[\0-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "").trim().slice(0, max);

// Why a new password will not do, or "". Digits alone (a phone number, a birthday) and well-known words are what others try first
// The password is the only step of the login, so it is long: a few words are easier to remember than signs
export const PASS_MIN = 15;
export const LOCAL_ADMIN = "local-admin-password"; // for tests on the own computer (README.md)
// Nothing but such words, with any signs and digits between them; or one piece again and again
const COMMON = /^([^\p{L}\p{M}]*(password|passw0rd|qwerty|asdfgh|zxcvbn|iloveyou|bangladesh|dhaka|abcd?|admin|welcome|kothay|local))+[^\p{L}\p{M}]*$/iu, AGAIN = /^(.{1,20}?)[^\p{L}\p{M}\p{N}]*(\1[^\p{L}\p{M}\p{N}]*)+$/iu;
export function badPassword(p, email = "") {
  if (p.length < PASS_MIN || p.length > 100) return `পাসওয়ার্ড কমপক্ষে ${bnNum(PASS_MIN)} অক্ষরের দিন। পাশাপাশি চারটা শব্দ দিলে মনে রাখা সহজ।`;
  if (/^[\p{Nd}\s+-]+$/u.test(p) || new Set(p).size < 4 || COMMON.test(p) || AGAIN.test(p) || p.toLowerCase() === email || p.toLowerCase() === email.split("@")[0]) {
    return "এই পাসওয়ার্ড সহজে অনুমান করা যায়। শুধু সংখ্যা, চেনা শব্দ বা নিজের ইমেইল দেবেন না।";
  }
  return "";
}

export async function hashPassword(password, salt = randomHex(16)) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: unhex(salt), iterations: 100000 }, key, 256);
  return `${salt}:${hex(bits)}`;
}

export function sameText(a, b) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i % (b.length || 1));
  return diff === 0;
}

export const checkPassword = async (password, stored) =>
  sameText(await hashPassword(password, stored.split(":")[0]), stored);

// The same name whatever its capitals, spaces and signs; ২ is the same as 2. Also in home/app.js
export const nameKey = (t) => String(t ?? "").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).slice(0, 80);

// Bangladesh is 6 hours ahead, all year. The week turns on Saturday
export const dayStart = (t = now()) => Math.floor((t + 21600) / 86400) * 86400 - 21600;
export const weekStart = (t = now()) => { const day = Math.floor((t + 21600) / 86400); return (day - ((day + 5) % 7)) * 86400 - 21600; };

// Two cookies, so that the admin can also be signed in as an owner
export const OWNER = "k_owner";
export const ADMIN = "k_admin";
// People stay signed in on their own phone: a year, counted again from their visits
const YEAR = 365 * 86400;

// What the database keeps of a session. For the admin the password is part of it: a new ADMIN_PASSWORD signs out every phone
const kept = (token, pass) => sha256(pass ? `${token}|${pass}` : token);

// On https the __Host- name makes the browser refuse this cookie from any other address, a subdomain included
const secure = (req) => new URL(req.url).protocol === "https:";
const label = (req, name) => (secure(req) ? `__Host-${name}` : name);

const readCookie = (req, name) =>
  (req.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(label(req, name) + "="))?.slice(label(req, name).length + 1);

const cookie = (req, name, value, age) =>
  `${label(req, name)}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure(req) ? "; Secure" : ""}`;

// Only a hash of the token is stored, so a leaked database gives nobody a session
export async function startSession(req, db, name, userId, pass) {
  const token = randomHex(32);
  await db.prepare("INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)").bind(await kept(token, pass), userId, now() + YEAR).run();
  return cookie(req, name, token, YEAR);
}

// Once a month the year of a visitor who is still coming starts again. Gives the new cookie, or nothing
export async function renewSession(req, db, name, ends, pass) {
  const token = readCookie(req, name);
  if (!token || !ends || ends > now() + YEAR - 30 * 86400) return;
  const { meta } = await db.prepare("UPDATE sessions SET expires = ? WHERE token = ? AND expires > ?").bind(now() + YEAR, await kept(token, pass), now()).run();
  if (meta.changes) return cookie(req, name, token, YEAR);
}

export async function endSession(req, db, name, pass) {
  const token = readCookie(req, name);
  if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(await kept(token, pass)).run();
  return cookie(req, name, "", 0);
}

// The parts of an account that a page may show; never the password or the recovery code
export const PERSON = `u.id, u.role, u.name, u.email, u.phone, u.business, u.handle, u.color, u.about, u.district, u.website, u.facebook, u.confirm,
  (SELECT id FROM pictures WHERE user_id = u.id AND kind = 'face') AS face, (SELECT id FROM pictures WHERE user_id = u.id AND kind = 'cover') AS cover`;

// 60 random bits, without letters that look alike. Only a hash is stored.
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const newCode = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => LETTERS[b & 31]).join("").replace(/(....)(?=.)/g, "$1-");
export const hashCode = (s) => sha256("recovery:" + String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""));

export async function currentUser(req, db) {
  const token = readCookie(req, OWNER);
  if (!token) return null;
  return db.prepare(
    `SELECT ${PERSON}, s.expires AS session_ends FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?`,
  ).bind(await sha256(token), now()).first();
}

// When the session of the admin ends; 0 for anybody else
export async function isAdmin(req, db, pass) {
  const token = readCookie(req, ADMIN);
  if (!token || !pass) return 0;
  return (await db.prepare("SELECT expires FROM sessions WHERE token = ? AND user_id IS NULL AND expires > ?")
    .bind(await kept(token, pass), now()).first())?.expires || 0;
}

// Who is asking, for counting tries. One phone line can use any address of its IPv6 /64, so that whole block counts as one
export function network(ip) {
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [a, b] = ip.split("::").map((s) => s.split(":").filter(Boolean));
  return (b ? [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill("0"), ...b] : a).slice(0, 4).join(":");
}

// Counts one try; true when there have been more than `max` since the window opened.
// It touches one row, however many visitors there are. Emails and addresses are kept only as a hash, for a day at most
export async function tooMany(db, key, max, seconds) {
  const { n } = await db.prepare(
    `INSERT INTO tries (key, n, until) VALUES (?1, 1, ?2) ON CONFLICT (key) DO UPDATE SET
     n = CASE WHEN until > ?3 THEN n + 1 ELSE 1 END, until = CASE WHEN until > ?3 THEN until ELSE ?2 END RETURNING n`,
  ).bind(await sha256(key), now() + seconds, now()).first();
  return n > max;
}

// Runs every hour, so that no visitor has to wait for it
export const cleanUp = (db, mail) => db.batch([
  db.prepare("DELETE FROM sessions WHERE expires < ?").bind(now()),
  db.prepare("DELETE FROM tries WHERE until < ?").bind(now()),
  // An account whose email was never confirmed gives the email and the name free again. While no mail can go out, nobody could confirm
  db.prepare("DELETE FROM users WHERE confirm LIKE 'new|%' AND created_at < ?").bind(mail ? now() - CONFIRM.days * 86400 : 0),
  db.prepare("DELETE FROM log WHERE at < ?").bind(now() - 365 * 86400),
  db.prepare("DELETE FROM warnings WHERE at < ?").bind(now() - 365 * 86400),
  db.prepare("DELETE FROM visits WHERE hour < ?").bind(Math.floor(now() / 3600) - 24 * 60),
  // A photo that was sent for a post which was never written
  db.prepare("DELETE FROM photos WHERE at < ? AND id NOT IN (SELECT photo FROM posts WHERE photo IS NOT NULL)").bind(now() - 86400),
  db.prepare("DELETE FROM clips WHERE at < ? AND id NOT IN (SELECT clip FROM posts WHERE clip IS NOT NULL)").bind(now() - 86400),
]);
