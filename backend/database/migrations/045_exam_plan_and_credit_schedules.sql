-- Migration 045: Exam Simulator Only ('exam') subscription tier, 6-month ('semiannual') period,
-- per-offer EE/EO credit amounts, and monthly-drip AI credit schedules for Premium.
-- Additive and idempotent; requires migrations 014 (student_ai_credits), 030 (learn_licenses),
-- and 031 (learn_offers).

-- 1. Allow 'exam' alongside 'standard' and 'premium' on learn_licenses.tier
ALTER TABLE learn_licenses DROP CONSTRAINT IF EXISTS learn_licenses_tier_check;
ALTER TABLE learn_licenses
    ADD CONSTRAINT learn_licenses_tier_check CHECK (tier IN ('standard', 'exam', 'premium'));

-- 2. Extend learn_offers for 'exam' tier, 'semiannual' period, and per-offer EE/EO credit grants
ALTER TABLE learn_offers
    ADD COLUMN IF NOT EXISTS plan_tier VARCHAR(20) NOT NULL DEFAULT 'premium',
    ADD COLUMN IF NOT EXISTS billing_period VARCHAR(20),
    ADD COLUMN IF NOT EXISTS discount_pct SMALLINT NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS ee_credits INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS eo_credits INTEGER NOT NULL DEFAULT 0;

ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_plan_tier_check;
ALTER TABLE learn_offers
    ADD CONSTRAINT learn_offers_plan_tier_check CHECK (plan_tier IN ('standard', 'exam', 'premium'));

ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_billing_period_check;
ALTER TABLE learn_offers
    ADD CONSTRAINT learn_offers_billing_period_check CHECK (
        billing_period IS NULL OR billing_period IN ('monthly', 'quarterly', 'semiannual', 'yearly')
    );

ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_discount_pct_check;
ALTER TABLE learn_offers
    ADD CONSTRAINT learn_offers_discount_pct_check CHECK (discount_pct BETWEEN 0 AND 95);

ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_ee_credits_check;
ALTER TABLE learn_offers
    ADD CONSTRAINT learn_offers_ee_credits_check CHECK (ee_credits BETWEEN 0 AND 9999);

ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_eo_credits_check;
ALTER TABLE learn_offers
    ADD CONSTRAINT learn_offers_eo_credits_check CHECK (eo_credits BETWEEN 0 AND 9999);

-- 3. Track upfront ('exam') and monthly-drip ('premium') AI credit grants per paid license
CREATE TABLE IF NOT EXISTS learn_credit_schedules (
    id SERIAL PRIMARY KEY,
    license_id INTEGER NOT NULL UNIQUE REFERENCES learn_licenses(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tier VARCHAR(20) NOT NULL CHECK (tier IN ('exam', 'premium')),
    grant_mode VARCHAR(20) NOT NULL CHECK (grant_mode IN ('upfront', 'monthly_drip')),
    ee_per_cycle INTEGER NOT NULL DEFAULT 0 CHECK (ee_per_cycle BETWEEN 0 AND 9999),
    eo_per_cycle INTEGER NOT NULL DEFAULT 0 CHECK (eo_per_cycle BETWEEN 0 AND 9999),
    cycle_days SMALLINT NOT NULL DEFAULT 30 CHECK (cycle_days BETWEEN 1 AND 3660),
    total_cycles INTEGER NOT NULL DEFAULT 1 CHECK (total_cycles BETWEEN 1 AND 120),
    cycles_granted INTEGER NOT NULL DEFAULT 0 CHECK (cycles_granted >= 0),
    starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_granted_at TIMESTAMPTZ,
    next_grant_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_learn_credit_schedules_due
    ON learn_credit_schedules (next_grant_at)
    WHERE status = 'active' AND next_grant_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_learn_credit_schedules_user
    ON learn_credit_schedules (user_id, status, created_at DESC);

-- 4. Ensure learn_settings exists for global currency, discounts, and Premium credit config
CREATE TABLE IF NOT EXISTS learn_settings (
    key VARCHAR(40) PRIMARY KEY,
    value VARCHAR(200) NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL
);
