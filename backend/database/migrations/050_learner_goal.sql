-- Migration 050: the learner's goal in their own words, asked on the sign-up form, and the
-- last name of a sign-up waiting for its email code (the form now asks for the full name
-- in one field). Additive and safe to run twice. Requires migration 030 (learn_pending_signups).

ALTER TABLE users ADD COLUMN IF NOT EXISTS learning_goal VARCHAR(300);

ALTER TABLE learn_pending_signups ADD COLUMN IF NOT EXISTS last_name VARCHAR(50);
ALTER TABLE learn_pending_signups ADD COLUMN IF NOT EXISTS learning_goal VARCHAR(300);
