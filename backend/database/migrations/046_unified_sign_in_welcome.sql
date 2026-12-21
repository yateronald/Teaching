-- One sign-in for everyone, and the one-time welcome to the new learning space.
--
-- users.learn_welcome says whether the account has seen that welcome:
--   'new_ui'  an account that existed before this change: "welcome to the new design"
--   'first'   an account created afterwards: "welcome to your learning space"
--   'done'    seen (tour finished, or closed): never shown again
--
-- Every account that exists when this runs gets 'new_ui' (the default of the
-- new column); the default then becomes 'first' for the accounts created later.
-- Safe to run more than once. Until it has run, the welcome simply does not show.

ALTER TABLE users ADD COLUMN IF NOT EXISTS learn_welcome VARCHAR(10) NOT NULL DEFAULT 'new_ui';
ALTER TABLE users ALTER COLUMN learn_welcome SET DEFAULT 'first';
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_learn_welcome_check;
ALTER TABLE users ADD CONSTRAINT users_learn_welcome_check CHECK (learn_welcome IN ('new_ui', 'first', 'done'));

-- When it was marked done (kept for support: "did this person see the tour?").
ALTER TABLE users ADD COLUMN IF NOT EXISTS learn_welcome_done_at TIMESTAMPTZ;
