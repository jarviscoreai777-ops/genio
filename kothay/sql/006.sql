-- A program looks at every photo of a business before people see it (src/look.js). checked = 0: it could not say yet, the hourly job asks again.
ALTER TABLE photos ADD COLUMN checked INTEGER NOT NULL DEFAULT 0;
CREATE INDEX photos_unchecked ON photos (id) WHERE checked = 0;

-- One line for each photo that was taken away: sexual, violence, hate, drugs, or rules when the admin did it. The photo itself is not kept
CREATE TABLE warnings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  why TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX warnings_listing ON warnings (listing_id, at);
CREATE INDEX warnings_at ON warnings (at);
