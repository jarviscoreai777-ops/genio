-- Photos and videos live in the posts: there is no gallery beside them any more, and each post counts how many people saw it
ALTER TABLE posts ADD COLUMN film TEXT NOT NULL DEFAULT ''; -- a link to YouTube or Facebook
ALTER TABLE posts ADD COLUMN seen INTEGER NOT NULL DEFAULT 0;
CREATE INDEX posts_photo ON posts (photo) WHERE photo IS NOT NULL;

-- What was in the gallery becomes a post of its own
INSERT INTO posts (listing_id, photo, at, made) SELECT p.listing_id, p.id, MAX(p.at, l.created_at), MAX(p.at, l.created_at) FROM photos p JOIN listings l ON l.id = p.listing_id WHERE p.post = 0;
INSERT INTO posts (listing_id, film, at, made) SELECT listing_id, href, at, at FROM films;
DROP TABLE films;
ALTER TABLE photos DROP COLUMN post;
