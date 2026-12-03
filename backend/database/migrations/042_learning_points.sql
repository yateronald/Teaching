-- Migration 042: the points program of the website.
--
--   learn_points_policy    every version of the rules chosen by an administrator
--                          (the newest row applies; older rows are the history)
--   learn_points_wallets   each person's spendable balance, kept in step with the
--                          ledger by single atomic statements, and the freeze flag
--   learn_points_ledger    one line per change of points: earned, on hold, spent,
--                          cancelled. Never edited except its status; event_key
--                          makes every reward happen at most once.
--
-- Also extends the invitations of migration 041: when each step of a friend
-- was rewarded (sign-up, 3 lessons, first module, first payment), the review
-- flag, and how often each invitation link was opened.
--
-- Requires migration 041. Additive and safe to run twice.

CREATE TABLE IF NOT EXISTS learn_points_policy (
    id SERIAL PRIMARY KEY,
    policy JSONB NOT NULL,
    note VARCHAR(200),
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS learn_points_wallets (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    balance INTEGER NOT NULL DEFAULT 0,
    frozen BOOLEAN NOT NULL DEFAULT FALSE,
    frozen_reason VARCHAR(200),
    frozen_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    frozen_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS learn_points_ledger (
    id BIGSERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    delta INTEGER NOT NULL,
    -- invite_signup | invite_lessons | invite_module | invite_paid | invite_renewal | invite_bonus
    -- | welcome | learn_goal | learn_streak | learn_module | learn_certificate
    -- | redeem | redeem_refund | reversal | adjust | expiry
    kind VARCHAR(24) NOT NULL,
    -- pending: on hold (available_at NULL: waiting for the friend's 3 lessons)
    -- review: held for an administrator | available: counted | cancelled: never counted
    status VARCHAR(10) NOT NULL DEFAULT 'pending',
    event_key VARCHAR(120) NOT NULL UNIQUE,
    referral_id INTEGER REFERENCES learn_referrals(id) ON DELETE SET NULL,
    friend_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    ref_id BIGINT,
    days INTEGER,
    note VARCHAR(200),
    actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    policy_id INTEGER REFERENCES learn_points_policy(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    available_at TIMESTAMPTZ,
    settled_at TIMESTAMPTZ,
    closed_at TIMESTAMPTZ,
    CONSTRAINT learn_points_delta_nonzero CHECK (delta <> 0),
    CONSTRAINT learn_points_status_check CHECK (status IN ('pending', 'review', 'available', 'cancelled'))
);
CREATE INDEX IF NOT EXISTS learn_points_ledger_user ON learn_points_ledger(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS learn_points_ledger_open ON learn_points_ledger(status, available_at) WHERE status IN ('pending', 'review');
CREATE INDEX IF NOT EXISTS learn_points_ledger_referral ON learn_points_ledger(referral_id) WHERE referral_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS learn_points_ledger_kind ON learn_points_ledger(kind, created_at DESC);

ALTER TABLE learn_referrals
    ADD COLUMN IF NOT EXISTS signup_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS lessons_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS module_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS paid_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS flag VARCHAR(40),
    ADD COLUMN IF NOT EXISTS flagged_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL;

ALTER TABLE learn_referral_codes
    ADD COLUMN IF NOT EXISTS clicks INTEGER NOT NULL DEFAULT 0;

-- Invitations already rewarded with days under the first rule keep that reward:
-- their sign-up, lessons and module steps earn no points on top (a later payment still does).
UPDATE learn_referrals
   SET signup_at = COALESCE(signup_at, created_at),
       lessons_at = COALESCE(lessons_at, qualified_at, rewarded_at),
       module_at = COALESCE(module_at, rewarded_at)
 WHERE status = 'rewarded' AND (signup_at IS NULL OR lessons_at IS NULL OR module_at IS NULL);
