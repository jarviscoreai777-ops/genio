-- The hours an owner has given: opens and closes may be half hours. No hours: the owner has not said, and then nobody is told that it is open.
-- 0 to 24 is the whole day. days_off: the days of the week it stays shut, 0 is Sunday, such as "5" or "5,6"
ALTER TABLE listings ADD COLUMN days_off TEXT NOT NULL DEFAULT '';
