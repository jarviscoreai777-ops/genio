// Small helpers: safe HTML, passwords, sessions, throttling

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

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const unhex = (s) => Uint8Array.from(s.match(/../g), (h) => parseInt(h, 16));
export const randomHex = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
export const sha256 = async (s) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));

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

// Two cookies, so that the admin can also be signed in as an owner
export const OWNER = "k_owner";
export const ADMIN = "k_admin";
const DAYS = { [OWNER]: 30, [ADMIN]: 1 };

export const readCookie = (req, name) =>
  (req.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(name + "="))?.slice(name.length + 1);

const cookie = (req, name, value, age) =>
  `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${new URL(req.url).protocol === "https:" ? "; Secure" : ""}`;

// Only a hash of the token is stored, so a leaked database gives nobody a session
export async function startSession(req, db, name, userId) {
  const token = randomHex(32);
  const age = DAYS[name] * 86400;
  await db.batch([
    db.prepare("DELETE FROM sessions WHERE expires < ?").bind(now()),
    db.prepare("INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)").bind(await sha256(token), userId, now() + age),
  ]);
  return cookie(req, name, token, age);
}

export async function endSession(req, db, name) {
  const token = readCookie(req, name);
  if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(await sha256(token)).run();
  return cookie(req, name, "", 0);
}

// The parts of an account that a page may show; never the password or the recovery code
export const PERSON = `u.id, u.role, u.name, u.email, u.phone, u.business, u.handle, u.color, u.about, u.district, u.website, u.facebook,
  (SELECT id FROM pictures WHERE user_id = u.id AND kind = 'face') AS face, (SELECT id FROM pictures WHERE user_id = u.id AND kind = 'cover') AS cover`;

// 60 random bits, without letters that look alike. Only a hash is stored.
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const newCode = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => LETTERS[b & 31]).join("").replace(/(....)(?=.)/g, "$1-");
export const hashCode = (s) => sha256("recovery:" + String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""));

export async function currentUser(req, db) {
  const token = readCookie(req, OWNER);
  if (!token) return null;
  return db.prepare(
    `SELECT ${PERSON} FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?`,
  ).bind(await sha256(token), now()).first();
}

export async function isAdmin(req, db) {
  const token = readCookie(req, ADMIN);
  if (!token) return false;
  return !!(await db.prepare("SELECT 1 FROM sessions WHERE token = ? AND user_id IS NULL AND expires > ?")
    .bind(await sha256(token), now()).first());
}

// Records one try; true when there have been more than `max` in the window
export async function tooMany(db, key, max, seconds) {
  const t = now();
  const res = await db.batch([
    db.prepare("DELETE FROM attempts WHERE at < ?").bind(t - 86400),
    db.prepare("INSERT INTO attempts (key, at) VALUES (?, ?)").bind(key, t),
    db.prepare("SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?").bind(key, t - seconds),
  ]);
  return res[2].results[0].n > max;
}
