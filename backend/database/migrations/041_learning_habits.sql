-- Migration 041: learning habits on the website.
--
--   learn_reminder_prefs   which learning emails a learner wants (streak and
--                          comeback reminders, weekly report), their time zone,
--                          and what was last sent (one email of a kind per day/week)
--   learn_reminder_log     every learning email sent (counts only, no content)
--   learn_referral_codes   each learner's personal invitation code
--   learn_referrals        who invited whom, and the reward once the friend qualifies
--   learn_ai_chat_usage    replies of the AI conversation partner per learner per day
--                          (counts only: conversations are never stored)
--
-- The word deck, mistakes, daily goal and study time live in the progress JSON
-- (learn_user_progress). Additive and safe to run twice.

CREATE TABLE IF NOT EXISTS learn_reminder_prefs (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    reminders BOOLEAN NOT NULL DEFAULT TRUE,
    weekly BOOLEAN NOT NULL DEFAULT TRUE,
    tz VARCHAR(64),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_streak_on DATE,
    -- The last active day a comeback email was sent for, and how many (1: after 3 days, 2: after 7).
    nudge_for DATE,
    nudge_stage SMALLINT NOT NULL DEFAULT 0,
    last_weekly_on DATE
);

CREATE TABLE IF NOT EXISTS learn_reminder_log (
    id BIGSERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    kind VARCHAR(12) NOT NULL,
    ok BOOLEAN NOT NULL DEFAULT TRUE,
    sent_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS learn_reminder_log_time ON learn_reminder_log(sent_at DESC);

CREATE TABLE IF NOT EXISTS learn_referral_codes (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    code CHAR(8) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS learn_referrals (
    id SERIAL PRIMARY KEY,
    referrer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    referred_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(12) NOT NULL DEFAULT 'pending',
    referrer_days SMALLINT NOT NULL DEFAULT 0,
    referred_days SMALLINT NOT NULL DEFAULT 0,
    note VARCHAR(120),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    qualified_at TIMESTAMPTZ,
    rewarded_at TIMESTAMPTZ,
    CONSTRAINT learn_referrals_status_check CHECK (status IN ('pending', 'qualified', 'rewarded', 'rejected')),
    CONSTRAINT learn_referrals_not_self CHECK (referrer_id <> referred_id)
);
CREATE INDEX IF NOT EXISTS learn_referrals_referrer ON learn_referrals(referrer_id, status);

CREATE TABLE IF NOT EXISTS learn_ai_chat_usage (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day DATE NOT NULL,
    replies INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, day)
);
CREATE INDEX IF NOT EXISTS learn_ai_chat_usage_day ON learn_ai_chat_usage(day);

-- Settings rows (learn_settings, migration 038): learning emails and the AI partner stay off until an administrator turns them on.
CREATE TABLE IF NOT EXISTS learn_settings (
    key VARCHAR(40) PRIMARY KEY,
    value VARCHAR(200) NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL
);
INSERT INTO learn_settings (key, value) VALUES ('reminders', 'off') ON CONFLICT (key) DO NOTHING;
INSERT INTO learn_settings (key, value) VALUES ('ai_chat', 'off') ON CONFLICT (key) DO NOTHING;
