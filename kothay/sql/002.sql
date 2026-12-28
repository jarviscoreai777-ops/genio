-- Reviews, reports, the admin's log, a cheaper way to count tries, and the indexes that were missing

-- One review for each person and place. hidden holds the admin's reason once a review is taken off the page;
-- the row stays, so that the same person cannot simply write it again
CREATE TABLE reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
  text TEXT NOT NULL DEFAULT '',
  reply TEXT NOT NULL DEFAULT '', -- what the owner of the place answers
  hidden TEXT NOT NULL DEFAULT '',
  at INTEGER NOT NULL,
  UNIQUE (listing_id, user_id)
);
CREATE INDEX reviews_user ON reviews (user_id);

-- The sum of all stars and the number of reviews, so that a list of places never has to read the reviews
ALTER TABLE listings ADD COLUMN stars INTEGER NOT NULL DEFAULT 0;
ALTER TABLE listings ADD COLUMN reviews INTEGER NOT NULL DEFAULT 0;

-- What visitors tell the admin about a place, or about one review of it. The row goes once the admin has seen it
CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  review_id INTEGER REFERENCES reviews(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  why TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE UNIQUE INDEX reports_once ON reports (listing_id, IFNULL(review_id, 0), user_id);
CREATE INDEX reports_review ON reports (review_id);
CREATE INDEX reports_user ON reports (user_id);

-- What was done on the admin page, and when
CREATE TABLE log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at INTEGER NOT NULL,
  what TEXT NOT NULL,
  target TEXT NOT NULL DEFAULT ''
);

-- Counting tries: one row for each key instead of one row for each try
DROP TABLE attempts;
CREATE TABLE tries (
  key TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  until INTEGER NOT NULL
) WITHOUT ROWID;

CREATE INDEX sessions_user ON sessions (user_id);
CREATE INDEX saved_listing ON saved (listing_id);
CREATE INDEX payments_status ON payments (status, created_at);
CREATE INDEX payments_listing ON payments (listing_id);
CREATE INDEX payments_user ON payments (user_id);
CREATE INDEX listings_status ON listings (status, paid_until);
CREATE INDEX listings_near ON listings (type, lat);
