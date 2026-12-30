// What the pages (worker.js) and the page at / (api.js) both need
import { randomHex, Stop, readBody } from "./lib.js";

// A business the public can see: approved, and its owner has said where it is. It costs nothing; a plan only adds to it
export const LIVE = "l.status = 'approved' AND l.lat IS NOT NULL";
// The photo that stands for a place: the one of its newest post
export const COVER = "(SELECT photo FROM posts WHERE listing_id = l.id AND photo IS NOT NULL AND at <= unixepoch() ORDER BY at DESC LIMIT 1) AS photo";
export const COLS = `l.*, ${COVER}`;

export const mobile = (s) => {
  const digits = String(s || "").replace(/[০-৯]/g, (c) => "০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g, "").replace(/^(00)?88/, "");
  return /^01[3-9]\d{8}$/.test(digits) ? "88" + digits : null;
};
export const inCountry = (lat, lng) => lat > 20.4 && lat < 26.8 && lng > 87.9 && lng < 92.8;
export const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export const makeSlug = (name, type, district) => {
  const latin = name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50);
  return `${latin.length > 2 ? latin : type}-${district}-${randomHex(3)}`;
};

const imageType = (b) =>
  b[0] === 0xff && b[1] === 0xd8 ? "image/jpeg"
    : b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 ? "image/png"
      : String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP" ? "image/webp" : null;

// A full database stops every write, logins too. So photos stop first, with room left for the rest
const PHOTO_ROOM = 400; // MB of the 500 on the free plan; MAX_DB_MB in the settings changes it, for a paid plan 8000
export const noRoom = async ({ db, env }) => ((await db.prepare("SELECT 1").run()).meta?.size_after || 0) > (+env.MAX_DB_MB || PHOTO_ROOM) * 1e6;

export async function readImage(req) {
  const data = await readBody(req, 700000, "ছবিটি বেশি বড়।");
  const mime = data.byteLength > 12 && imageType(new Uint8Array(data, 0, 12));
  if (!mime) throw new Stop(415, "এটা ছবি নয়।");
  return { mime, data };
}

// Sets the star total and the number of reviews of these places again, always together with the change that made it necessary
export const recount = (db, ids) => db.prepare(
  `UPDATE listings SET reviews = (SELECT COUNT(*) FROM reviews r WHERE r.listing_id = listings.id AND r.hidden = '' AND r.held = 0),
   stars = (SELECT COALESCE(SUM(r.stars), 0) FROM reviews r WHERE r.listing_id = listings.id AND r.hidden = '' AND r.held = 0) WHERE id IN (SELECT value FROM json_each(?))`,
).bind(JSON.stringify(ids));

export const liveById = (db, id) => db.prepare(`SELECT l.id, l.slug, l.user_id FROM listings l WHERE l.id = ? AND ${LIVE}`).bind(id).first();

