-- 054: a free trial for every new sign-up, and an email before a trial, a gift or a plan ends
-- (services/learnTrials.js, services/planNotices.js).
--
--   learn_trials         the trial of one person, made when their account is made. The settings
--                        of that day are copied on it: changing them later never changes a trial
--                        that is already running. It is not a plan (learn_licenses): somebody on
--                        a trial has bought nothing and may still buy any plan.
--                          ce_series / co_series   reading / listening series opened after the
--                                                  free ones: 0 none, 1 to 200, 999 every series
--                          ee_credits / eo_credits AI corrections given for writing / speaking;
--                                                  0: this part of the exam stays closed
--                          person_key, phone_key,  keyed fingerprints of the email address, the
--                          ip_key                  WhatsApp number and the connection, never the
--                                                  values. A person has one trial: the row stays
--                                                  when the account is deleted (user_id becomes
--                                                  empty), so signing up again gives no second one
--                          settled_at              the unused corrections were taken back
--   learn_plan_notices   the "ending soon" emails: one per person and per end, whatever happens
--
-- The settings themselves are two lines of learn_settings: trial_config and notice_config.
--
-- Safe to run more than once. Run with backend/database/run-free-trial-migration.js.

CREATE TABLE IF NOT EXISTS learn_trials (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE SET NULL,
    person_key CHAR(64) NOT NULL UNIQUE,
    phone_key CHAR(64) UNIQUE,
    ip_key CHAR(64),
    days SMALLINT NOT NULL,
    ce_series INTEGER NOT NULL DEFAULT 0,
    co_series INTEGER NOT NULL DEFAULT 0,
    ee_credits INTEGER NOT NULL DEFAULT 0,
    eo_credits INTEGER NOT NULL DEFAULT 0,
    starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    ends_at TIMESTAMPTZ NOT NULL,
    emailed_at TIMESTAMPTZ,
    email_tries SMALLINT NOT NULL DEFAULT 0,
    revoked_at TIMESTAMPTZ,
    revoked_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    revoke_reason VARCHAR(300),
    settled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE learn_trials DROP CONSTRAINT IF EXISTS learn_trials_values_check;
ALTER TABLE learn_trials ADD CONSTRAINT learn_trials_values_check CHECK (
    days BETWEEN 1 AND 90
    AND (ce_series BETWEEN 0 AND 200 OR ce_series = 999)
    AND (co_series BETWEEN 0 AND 200 OR co_series = 999)
    AND ee_credits BETWEEN 0 AND 50 AND eo_credits BETWEEN 0 AND 50
    AND ends_at > starts_at);
CREATE INDEX IF NOT EXISTS idx_learn_trials_open ON learn_trials (ends_at) WHERE settled_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_learn_trials_ip ON learn_trials (ip_key, created_at) WHERE ip_key IS NOT NULL;

CREATE TABLE IF NOT EXISTS learn_plan_notices (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    -- What ends and when, in one word: the same end is announced once.
    end_key VARCHAR(80) NOT NULL,
    kind VARCHAR(10) NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    tries SMALLINT NOT NULL DEFAULT 1,
    claimed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    sent_at TIMESTAMPTZ,
    UNIQUE (user_id, end_key)
);
ALTER TABLE learn_plan_notices DROP CONSTRAINT IF EXISTS learn_plan_notices_kind_check;
ALTER TABLE learn_plan_notices ADD CONSTRAINT learn_plan_notices_kind_check CHECK (kind IN ('trial', 'gift', 'plan'));
CREATE INDEX IF NOT EXISTS idx_learn_plan_notices_sent ON learn_plan_notices (sent_at DESC) WHERE sent_at IS NOT NULL;
