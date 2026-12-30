-- Short videos from the phone of the owner. The file itself lies in Workers KV under the number of its row (FILMS in wrangler.jsonc)
CREATE TABLE clips (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  sheet BLOB NOT NULL, -- six moments of it in one JPG, for the program that looks at it and for the admin
  mime TEXT NOT NULL DEFAULT '',
  size INTEGER NOT NULL DEFAULT 0, -- 0 until the file has come
  at INTEGER NOT NULL,
  checked INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX clips_listing ON clips (listing_id);
CREATE INDEX clips_unchecked ON clips (id) WHERE checked = 0;
ALTER TABLE posts ADD COLUMN clip INTEGER;
CREATE INDEX posts_clip ON posts (clip) WHERE clip IS NOT NULL;

-- Whichever way a post goes, its video goes too; the file is then taken away by the hourly job
CREATE TABLE gone (id INTEGER PRIMARY KEY);
CREATE TRIGGER post_gone AFTER DELETE ON posts WHEN OLD.clip IS NOT NULL BEGIN DELETE FROM clips WHERE id = OLD.clip; END;
CREATE TRIGGER clip_gone AFTER DELETE ON clips BEGIN INSERT INTO gone (id) VALUES (OLD.id); END;
