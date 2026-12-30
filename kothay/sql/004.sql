-- The new design: a business page is free, a plan adds to it. Posts, likes, videos, offers, the location from the phone, names that
-- belong to one account, counts by the hour, and what waits for a look of the admin

-- One name for one account, whatever its capitals, spaces and signs (nameKey in src/lib.js)
CREATE TABLE names (
  key TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('name', 'shop')),
  UNIQUE (user_id, kind)
) WITHOUT ROWID;

ALTER TABLE listings ADD COLUMN area_en TEXT NOT NULL DEFAULT '';
ALTER TABLE listings ADD COLUMN acc INTEGER NOT NULL DEFAULT 0; -- metres the location can be off
ALTER TABLE listings ADD COLUMN spot_at INTEGER NOT NULL DEFAULT 0; -- when the location was saved: it stays for 30 days
ALTER TABLE listings ADD COLUMN foods TEXT NOT NULL DEFAULT ''; -- what the owner typed, one name between two bars
ALTER TABLE listings ADD COLUMN opens INTEGER; -- hours of the day; closes may go past 24. None: always open
ALTER TABLE listings ADD COLUMN closes INTEGER;
ALTER TABLE listings ADD COLUMN offer TEXT NOT NULL DEFAULT '';
ALTER TABLE listings ADD COLUMN offer_at INTEGER NOT NULL DEFAULT 0; -- which of the OFFER_HOURS
ALTER TABLE listings ADD COLUMN likes INTEGER NOT NULL DEFAULT 0;
ALTER TABLE listings ADD COLUMN posted_at INTEGER NOT NULL DEFAULT 0; -- the last post, also after it was taken away
ALTER TABLE listings ADD COLUMN start_until INTEGER NOT NULL DEFAULT 0; -- the end of the help at the start, once for each business
ALTER TABLE listings ADD COLUMN wants TEXT NOT NULL DEFAULT ''; -- the plan the owner has asked for, "pro 12"
ALTER TABLE listings ADD COLUMN asks TEXT NOT NULL DEFAULT ''; -- a new name, phone or place that waits for approval, as JSON

ALTER TABLE photos ADD COLUMN at INTEGER NOT NULL DEFAULT 0;
ALTER TABLE photos ADD COLUMN post INTEGER NOT NULL DEFAULT 0; -- 1: belongs to a post, not to the gallery

CREATE TABLE films (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  href TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX films_listing ON films (listing_id);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT '',
  text TEXT NOT NULL DEFAULT '',
  photo INTEGER REFERENCES photos(id) ON DELETE SET NULL,
  likes INTEGER NOT NULL DEFAULT 0,
  at INTEGER NOT NULL, -- from when people see it
  made INTEGER NOT NULL -- when it was written
);
CREATE INDEX posts_listing ON posts (listing_id, at);
CREATE INDEX posts_at ON posts (at);

-- One like of one account for one thing: p12 is a place, n7 a post
CREATE TABLE likes (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  thing TEXT NOT NULL,
  PRIMARY KEY (user_id, thing)
) WITHOUT ROWID;
CREATE INDEX likes_thing ON likes (thing);

-- A review of a new account is seen by everyone after a day
ALTER TABLE reviews ADD COLUMN held INTEGER NOT NULL DEFAULT 0;
CREATE INDEX reviews_held ON reviews (held, at);

-- How often a page was looked at, called and written to, by the hour. hour: unix time / 3600
CREATE TABLE visits (
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  hour INTEGER NOT NULL,
  viewed INTEGER NOT NULL DEFAULT 0,
  chatted INTEGER NOT NULL DEFAULT 0,
  called INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (listing_id, hour)
) WITHOUT ROWID;

-- The place among the same kind in the district when a month began
CREATE TABLE ranks (
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  month TEXT NOT NULL,
  place INTEGER NOT NULL,
  PRIMARY KEY (listing_id, month)
) WITHOUT ROWID;
