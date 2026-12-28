-- A bill is for one month or for a whole year (12)
ALTER TABLE payments ADD COLUMN months INTEGER NOT NULL DEFAULT 1;
