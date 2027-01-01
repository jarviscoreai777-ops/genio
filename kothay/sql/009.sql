-- An email that waits to be confirmed; empty: confirmed, or nobody asked (src/guard.js)
ALTER TABLE users ADD COLUMN confirm TEXT NOT NULL DEFAULT '';
-- The code that somebody who forgot the password asked for by mail: until when it is good, and its hash
ALTER TABLE users ADD COLUMN reset TEXT NOT NULL DEFAULT '';
CREATE INDEX users_created ON users (created_at);
-- When something last happened: the backup, the alarm about new accounts
CREATE TABLE marks (key TEXT PRIMARY KEY, at INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID;
-- The reviews that everybody sees, place by place. Without it the page of a place reads all reviews of the site
CREATE INDEX reviews_shown ON reviews (listing_id, at) WHERE hidden = '' AND held = 0;
