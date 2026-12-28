-- AUTOINCREMENT: a deleted number is never given out again, so old cached photos and counts cannot reach a new owner
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'business')),
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  -- phone and business are only filled in for business accounts
  phone TEXT NOT NULL DEFAULT '',
  business TEXT NOT NULL DEFAULT '',
  -- hash of the code that lets someone set a new password on their own
  recovery TEXT NOT NULL DEFAULT '',
  -- how the profile looks; handle is the address of a business page
  handle TEXT UNIQUE,
  color TEXT NOT NULL DEFAULT 'olive',
  about TEXT NOT NULL DEFAULT '',
  district TEXT NOT NULL DEFAULT '',
  website TEXT NOT NULL DEFAULT '',
  facebook TEXT NOT NULL DEFAULT '',
  pass TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

-- user_id is NULL for the site admin
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS listings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('restaurant', 'hotel')),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  district TEXT NOT NULL,
  area TEXT NOT NULL,
  address TEXT NOT NULL,
  lat REAL,
  lng REAL,
  phone TEXT NOT NULL,
  whatsapp TEXT NOT NULL DEFAULT '',
  about TEXT NOT NULL,
  tags TEXT NOT NULL DEFAULT '',
  price INTEGER,
  hours TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  note TEXT NOT NULL DEFAULT '',
  plan TEXT,
  paid_until INTEGER NOT NULL DEFAULT 0, -- the last day of the page, free days included
  free INTEGER NOT NULL DEFAULT 0, -- 0 not asked, 1 asked and waiting for approval, 2 given, 3 given and made longer
  free_until INTEGER NOT NULL DEFAULT 0,
  views INTEGER NOT NULL DEFAULT 0,
  contacts INTEGER NOT NULL DEFAULT 0,
  demo INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS listings_find ON listings (type, district, status, paid_until);
CREATE INDEX IF NOT EXISTS listings_owner ON listings (user_id);

CREATE TABLE IF NOT EXISTS photos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  mime TEXT NOT NULL,
  data BLOB NOT NULL
);
CREATE INDEX IF NOT EXISTS photos_listing ON photos (listing_id);

-- Profile pictures: one face (or logo) and one cover for each account
CREATE TABLE IF NOT EXISTS pictures (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('face', 'cover')),
  mime TEXT NOT NULL,
  data BLOB NOT NULL,
  UNIQUE (user_id, kind)
);

-- Places a signed-in person keeps for later
CREATE TABLE IF NOT EXISTS saved (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  at INTEGER NOT NULL,
  PRIMARY KEY (user_id, listing_id)
);

-- Who has had the free months, also after the business is deleted: shown to the admin before a second time
CREATE TABLE IF NOT EXISTS free_given (
  phone TEXT NOT NULL,
  name TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS free_given_phone ON free_given (phone);

CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER REFERENCES listings(id) ON DELETE SET NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  plan TEXT NOT NULL,
  amount INTEGER NOT NULL,
  sender TEXT NOT NULL,
  trxid TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at INTEGER NOT NULL
);

-- Slows down password guessing and bulk sign-ups
CREATE TABLE IF NOT EXISTS attempts (
  key TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_key ON attempts (key, at);
