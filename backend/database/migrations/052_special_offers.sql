-- 052 · Special offers: vouchers (a code that lowers the price of one payment) and
-- gifts of days (free access for a free account, more days on a plan for a holder).
-- Additive and safe to run more than once. See backend/services/learnOffers.js.

-- ── Vouchers ────────────────────────────────────────────────────────────────
-- A code typed on the plans page, worked out by the server only. For everyone, or
-- for chosen people only (learn_voucher_people). Percentages or an amount in US
-- dollar cents, on some plans (plan_codes = learn_offers.code) or all of them.
CREATE TABLE IF NOT EXISTS learn_vouchers (
    id SERIAL PRIMARY KEY,
    code VARCHAR(24) NOT NULL,
    name VARCHAR(80) NOT NULL,
    message TEXT,
    discount_type VARCHAR(10) NOT NULL,
    percent_off INTEGER,
    amount_off BIGINT,
    plan_codes TEXT[],
    audience VARCHAR(10) NOT NULL DEFAULT 'everyone',
    max_uses INTEGER,
    per_person INTEGER NOT NULL DEFAULT 1,
    starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    ends_at TIMESTAMPTZ,
    status VARCHAR(10) NOT NULL DEFAULT 'active',
    -- Its discount on Polar (made without a code: only our server can apply it).
    polar_discount_id VARCHAR(64),
    polar_env VARCHAR(12),
    polar_synced_at TIMESTAMPTZ,
    polar_error VARCHAR(200),
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL
);
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_code_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_code_check CHECK (code ~ '^[A-Z0-9][A-Z0-9-]{3,23}$');
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_discount_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_discount_check CHECK (
    (discount_type = 'percent' AND percent_off BETWEEN 1 AND 95 AND amount_off IS NULL)
    OR (discount_type = 'fixed' AND amount_off BETWEEN 1 AND 100000000 AND percent_off IS NULL));
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_audience_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_audience_check CHECK (audience IN ('everyone', 'people'));
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_status_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_status_check CHECK (status IN ('active', 'paused', 'ended'));
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_limits_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_limits_check CHECK (
    (max_uses IS NULL OR max_uses BETWEEN 1 AND 1000000) AND per_person BETWEEN 1 AND 20);
ALTER TABLE learn_vouchers DROP CONSTRAINT IF EXISTS learn_vouchers_dates_check;
ALTER TABLE learn_vouchers ADD CONSTRAINT learn_vouchers_dates_check CHECK (ends_at IS NULL OR ends_at > starts_at);
CREATE UNIQUE INDEX IF NOT EXISTS learn_vouchers_code_key ON learn_vouchers (upper(code));

-- The people a voucher is for (audience = 'people'), and when they were told.
CREATE TABLE IF NOT EXISTS learn_voucher_people (
    voucher_id INTEGER NOT NULL REFERENCES learn_vouchers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    added_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    added_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    emailed_at TIMESTAMPTZ,
    PRIMARY KEY (voucher_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_learn_voucher_people_user ON learn_voucher_people (user_id);

-- Each payment opened with a voucher: held while the payment page is open
-- (reserved, until expires_at), used once paid, released when it was not.
-- Held and used ones count toward the limits.
CREATE TABLE IF NOT EXISTS learn_voucher_uses (
    id SERIAL PRIMARY KEY,
    voucher_id INTEGER NOT NULL REFERENCES learn_vouchers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    payment_reference VARCHAR(80) NOT NULL,
    offer_code VARCHAR(40),
    provider VARCHAR(12),
    amount_before BIGINT NOT NULL,
    discount BIGINT NOT NULL,
    amount_after BIGINT NOT NULL,
    status VARCHAR(10) NOT NULL DEFAULT 'reserved',
    expires_at TIMESTAMPTZ,
    over_limit BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    used_at TIMESTAMPTZ
);
ALTER TABLE learn_voucher_uses DROP CONSTRAINT IF EXISTS learn_voucher_uses_status_check;
ALTER TABLE learn_voucher_uses ADD CONSTRAINT learn_voucher_uses_status_check CHECK (status IN ('reserved', 'used', 'released'));
CREATE UNIQUE INDEX IF NOT EXISTS learn_voucher_uses_reference_key ON learn_voucher_uses (payment_reference);
CREATE INDEX IF NOT EXISTS idx_learn_voucher_uses_voucher ON learn_voucher_uses (voucher_id, status);
CREATE INDEX IF NOT EXISTS idx_learn_voucher_uses_user ON learn_voucher_uses (user_id, voucher_id);

-- What a payment opened with a voucher expects: the price before it, the discount,
-- and with Polar the discount it carries (checked again on the paid order).
ALTER TABLE learn_payments ADD COLUMN IF NOT EXISTS voucher_id INTEGER REFERENCES learn_vouchers(id) ON DELETE SET NULL;
ALTER TABLE learn_payments ADD COLUMN IF NOT EXISTS list_amount BIGINT;
ALTER TABLE learn_payments ADD COLUMN IF NOT EXISTS discount_amount BIGINT;
ALTER TABLE learn_payments ADD COLUMN IF NOT EXISTS provider_discount_id VARCHAR(64);

-- ── Gifts of days ───────────────────────────────────────────────────────────
-- One gift: N days for chosen people or a whole group of learners.
--   free_plan       what a free account receives (standard | exam | premium)
--   premium_scope   for a holder of both halves: the courses, the exam, or both
--   ee/eo_credits   extra AI corrections, given when the exam is part of the gift
CREATE TABLE IF NOT EXISTS learn_gifts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    message TEXT,
    days INTEGER NOT NULL,
    audience VARCHAR(10) NOT NULL,
    free_plan VARCHAR(10) NOT NULL DEFAULT 'premium',
    premium_scope VARCHAR(10) NOT NULL DEFAULT 'both',
    ee_credits INTEGER NOT NULL DEFAULT 0,
    eo_credits INTEGER NOT NULL DEFAULT 0,
    send_email BOOLEAN NOT NULL DEFAULT true,
    status VARCHAR(10) NOT NULL DEFAULT 'sending',
    people_count INTEGER NOT NULL DEFAULT 0,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    finished_at TIMESTAMPTZ
);
ALTER TABLE learn_gifts DROP CONSTRAINT IF EXISTS learn_gifts_values_check;
ALTER TABLE learn_gifts ADD CONSTRAINT learn_gifts_values_check CHECK (
    days BETWEEN 1 AND 90
    AND audience IN ('people', 'free', 'paid', 'everyone')
    AND free_plan IN ('standard', 'exam', 'premium')
    AND premium_scope IN ('courses', 'exam', 'both')
    AND ee_credits BETWEEN 0 AND 50 AND eo_credits BETWEEN 0 AND 50
    AND status IN ('sending', 'done'));

-- One line per person of a gift: pending until handled, then what they received
-- (granted: free access; extended: more days on a plan) or why not (skipped).
CREATE TABLE IF NOT EXISTS learn_gift_grants (
    id SERIAL PRIMARY KEY,
    gift_id INTEGER NOT NULL REFERENCES learn_gifts(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    outcome VARCHAR(10) NOT NULL DEFAULT 'pending',
    tiers TEXT[],
    ends_before TIMESTAMPTZ,
    ends_after TIMESTAMPTZ,
    ee_credits INTEGER NOT NULL DEFAULT 0,
    eo_credits INTEGER NOT NULL DEFAULT 0,
    skip_reason VARCHAR(20),
    handled_at TIMESTAMPTZ,
    emailed_at TIMESTAMPTZ,
    UNIQUE (gift_id, user_id)
);
ALTER TABLE learn_gift_grants DROP CONSTRAINT IF EXISTS learn_gift_grants_outcome_check;
ALTER TABLE learn_gift_grants ADD CONSTRAINT learn_gift_grants_outcome_check CHECK (outcome IN ('pending', 'granted', 'extended', 'skipped'));
CREATE INDEX IF NOT EXISTS idx_learn_gift_grants_pending ON learn_gift_grants (gift_id) WHERE outcome = 'pending';
CREATE INDEX IF NOT EXISTS idx_learn_gift_grants_user ON learn_gift_grants (user_id);
