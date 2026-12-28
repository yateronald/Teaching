-- 056 · Welcome voucher: a discount offered to every new website account, set by an
-- administrator (services/learnWelcome.js). Needs 052 (special offers).
--
--   learn_vouchers.kind         'code' (a voucher made by hand, as before) or 'welcome'.
--                               A welcome voucher is one line per version of the settings
--                               (percentage + plans): people who already have one keep
--                               exactly what they were shown when the settings change.
--   learn_vouchers.plan_tiers   the plans a welcome voucher applies to (standard, exam,
--                               premium), whatever the duration. NULL: every plan.
--   learn_welcome_vouchers      the welcome voucher of one person, made when their account
--                               is made: which version, and until when (their own end
--                               date: a number of days after sign-up).
--                                 person_key   keyed fingerprint of the email inbox, never the
--                                              address. One welcome voucher per person: the
--                                              line stays when the account is deleted (user_id
--                                              becomes empty), so signing up again gives no
--                                              second one
--                                 seen_at, last_day_seen_at   the two windows were closed
--
-- The settings themselves are one line of learn_settings: welcome_voucher.
-- Additive and safe to run more than once: vouchers already made are of kind 'code'.
-- Run with backend/database/run-welcome-voucher-migration.js.

ALTER TABLE learn_vouchers ADD COLUMN IF NOT EXISTS kind VARCHAR(10) NOT NULL DEFAULT 'code';
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_kind_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_kind_check CHECK (kind IN ('code', 'welcome'));
ALTER TABLE learn_vouchers ADD COLUMN IF NOT EXISTS plan_tiers TEXT[];
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_tiers_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_tiers_check CHECK (
    plan_tiers IS NULL OR (cardinality(plan_tiers) BETWEEN 1 AND 3 AND plan_tiers <@ ARRAY['standard', 'exam', 'premium']::text[]));

CREATE TABLE IF NOT EXISTS learn_welcome_vouchers (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE SET NULL,
    person_key CHAR(64) NOT NULL UNIQUE,
    voucher_id INTEGER NOT NULL REFERENCES learn_vouchers(id) ON DELETE CASCADE,
    starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    ends_at TIMESTAMPTZ NOT NULL,
    last_day_popup BOOLEAN NOT NULL DEFAULT true,
    seen_at TIMESTAMPTZ,
    last_day_seen_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE learn_welcome_vouchers DROP CONSTRAINT IF EXISTS learn_welcome_vouchers_dates_check;
ALTER TABLE learn_welcome_vouchers ADD CONSTRAINT learn_welcome_vouchers_dates_check CHECK (ends_at > starts_at);
CREATE INDEX IF NOT EXISTS idx_learn_welcome_vouchers_voucher ON learn_welcome_vouchers (voucher_id);
