// What stands between the site and strangers: is it a person (Cloudflare Turnstile), has the password leaked somewhere before
// (haveibeenpwned.com), does the email belong to them, and are there suddenly far more new accounts than usual.
// Turnstile and mail work once their keys are set (KEYS.md); without them the site runs as before and the admin page says what is missing
import { now, bnNum, badPassword, hashCode, tooMany, PASS_MIN, LOCAL_ADMIN } from "./lib.js";
import { ALARM, CONFIRM } from "./config.js";

const failed = (what, e) => console.error(JSON.stringify({ what, error: String(e?.message || e).slice(0, 200) }));

/* ---------- a person or a program ---------- */

export const siteKey = (env) => (env.TURNSTILE_KEY && env.TURNSTILE_SECRET ? env.TURNSTILE_KEY : "");
export const ROBOT = ["আপনি রোবট নন, সেটা যাচাই করা যায়নি। একটু অপেক্ষা করে আবার চাপুন।", "We could not check that you are not a robot. Wait a moment and press again."];
// The browser brings a token; only Cloudflare can say whether it is real, for this site and this form. Each token counts once.
// Without an answer nobody gets in: whoever is signed in stays signed in
export async function isPerson({ env, url }, token, action) {
  if (!siteKey(env)) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: token }), signal: AbortSignal.timeout(8000),
    });
    const got = await res.json();
    if (!got.success && !(got["error-codes"] || []).every((x) => /timeout-or-duplicate|invalid-input-response/.test(x))) failed("turnstile", got["error-codes"]);
    return got.success === true && got.hostname === url.hostname && got.action === action;
  } catch (e) { failed("turnstile", e); return false; }
}

/* ---------- passwords ---------- */

// Only the first five letters of a fingerprint leave the site; the rest is compared here. Made-up lines in the answer (Add-Padding) have a
// count of 0, so nobody can guess from its length what was asked. When the list does not answer, the password is taken
export async function hasLeaked(password) {
  try {
    const mark = [...new Uint8Array(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(password)))].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    const res = await fetch(`https://api.pwnedpasswords.com/range/${mark.slice(0, 5)}`, { headers: { "Add-Padding": "true" }, signal: AbortSignal.timeout(2500) });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return (await res.text()).split(/\r?\n/).some((l) => { const [rest, n] = l.split(":"); return rest === mark.slice(5) && +n > 0; });
  } catch (e) { failed("leaked passwords", e); return false; }
}
// Why a new password will not do, in both languages, or null
export async function weakPassword(password, email) {
  const bn = badPassword(password, email);
  if (bn) return [bn, `Use at least ${PASS_MIN} characters, such as four words. Not only digits, a common word or your email.`];
  if (await hasLeaked(password)) return ["এই পাসওয়ার্ড আগে অন্য কোনো সাইট থেকে ফাঁস হয়েছে। আরেকটা দিন।", "This password has leaked from another site before. Use another one."];
  return null;
}
// The password of the admin opens everything. The one of the tests stands in this public repository, so it is good for a local site only
export const adminReady = ({ env, url }) => (env.ADMIN_PASSWORD || "").length >= PASS_MIN && (env.ADMIN_PASSWORD !== LOCAL_ADMIN || /^(localhost|127\.0\.0\.1)$/.test(url.hostname));

/* ---------- mail ---------- */

// Goes through a small script in the owner's own Google account (google/kothay.gs)
export const mailReady = (env) => !!(env.MAIL_URL && env.MAIL_KEY);
export async function sendMail(env, to, subject, text) {
  if (!mailReady(env)) return false;
  try {
    const res = await fetch(env.MAIL_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: env.MAIL_KEY, to, subject, text }), signal: AbortSignal.timeout(20000) });
    const said = (await res.text()).trim();
    if (said !== "ok") throw new Error(said.slice(0, 120));
    return true;
  } catch (e) { failed("mail", e); return false; }
}

// users.confirm: "" when the email is confirmed, otherwise who waits, until when the code is good, and its hash. "new" is an account that was never confirmed,
// "old" one whose email was changed
export const sixDigits = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
export const waiting = async (kind, code) => `${kind}|${now() + CONFIRM.minutes * 60}|${await hashCode(code)}`;
export const sendCode = (env, email, code) => sendMail(env, email, `${code} আপনার কোড, কোথায়`,
  `কোথায়-এ আপনার ইমেইল যাচাইয়ের কোড: ${code}\n\nকোডটা ${bnNum(CONFIRM.minutes)} মিনিট কাজ করবে। কাউকে দেবেন না, আমরাও কখনো চাইব না।\nআপনি অ্যাকাউন্ট না খুলে থাকলে কিছু করতে হবে না।\n\nYour Kothay code is ${code}. If you did not ask for it, ignore this mail.`);
// The recovery code goes to a confirmed address only: at a mistyped one a stranger would get it
export const sendRecovery = (env, email, code) => sendMail(env, email, "আপনার রিকভারি কোড, কোথায়",
  `আপনার রিকভারি কোড: ${code}\n\nপাসওয়ার্ড ভুলে গেলে এই কোড দিয়ে নতুন পাসওয়ার্ড বানাবেন। ইমেইলটা রেখে দিন।\nকোডটা কাউকে দেবেন না, আমরাও কখনো চাইব না।\n\nYour Kothay recovery code is ${code}. Keep this mail: with the code you can set a new password. Never give it to anybody.`);
export const sendReset = (env, email, code) => sendMail(env, email, "নতুন পাসওয়ার্ড বানানোর কোড, কোথায়",
  `নতুন পাসওয়ার্ড বানানোর কোড: ${code}\n\nকোডটা ${bnNum(CONFIRM.minutes)} মিনিট কাজ করবে। কাউকে দেবেন না, আমরাও কখনো চাইব না।\nআপনি না চেয়ে থাকলে কিছু করতে হবে না, পাসওয়ার্ড আগেরটাই আছে।\n\nYour code for a new Kothay password is ${code}. If you did not ask for it, ignore this mail: your password has not changed.`);
// Nobody fills the mailbox of a stranger, and one day has only so many mails
export const maySend = async (db, email) => !(await tooMany(db, `mail:${email}`, CONFIRM.mails, 86400));

/* ---------- far more new accounts than usual ---------- */

// Every hour. The usual number is the average of the week before
export async function watchSignups(env) {
  const { DB: db } = env, t = now();
  const { hour, week } = await db.prepare("SELECT COUNT(*) FILTER (WHERE created_at > ?1 - 3600) AS hour, COUNT(*) FILTER (WHERE created_at <= ?1 - 3600) AS week FROM users WHERE created_at > ?1 - 604800").bind(t).first();
  if (hour < ALARM.least || hour < (week / 167) * ALARM.times) return;
  const last = await db.prepare("SELECT at FROM marks WHERE key = 'alarm'").first();
  if (last && last.at > t - ALARM.quiet * 3600) return;
  await db.batch([
    db.prepare("INSERT OR REPLACE INTO marks (key, at, n) VALUES ('alarm', ?, ?)").bind(t, hour),
    db.prepare("INSERT INTO log (at, what, target) VALUES (?, 'alarm', ?)").bind(t, `এক ঘণ্টায় ${bnNum(hour)}টি`),
  ]);
  const to = env.ALERT_EMAIL || env.CONTACT_EMAIL;
  if (to) await sendMail(env, to, `সতর্কতা: এক ঘণ্টায় ${bnNum(hour)}টি নতুন অ্যাকাউন্ট`, `গত এক ঘণ্টায় ${bnNum(hour)}টি অ্যাকাউন্ট খুলেছে। সাধারণত খোলে ঘণ্টায় ${bnNum(Math.round(week / 167))}টির মতো।\n\nকেউ প্রোগ্রাম দিয়ে ভুয়া অ্যাকাউন্ট খুলছে কি না দেখুন। Cloudflare Turnstile চালু আছে তো?`);
}
