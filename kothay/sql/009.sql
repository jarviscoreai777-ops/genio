-- An email that waits to be confirmed; empty: confirmed, or nobody asked (src/guard.js)
ALTER TABLE users ADD COLUMN confirm TEXT NOT NULL DEFAULT '';
CREATE INDEX users_created ON users (created_at);
-- When something last happened: the backup, the alarm about new accounts
CREATE TABLE marks (key TEXT PRIMARY KEY, at INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID;
