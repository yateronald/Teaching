-- 053: gifts can open a number of reading and listening series of the exam practice
-- (services/learnOffers.js, services/examSeries.js).
--
--   learn_gifts.ce_series / co_series   how many series of reading / of listening the gift
--                                       opens, after the free ones: 0 none, 1 to 200 a
--                                       number, 999 every series
--   learn_gifts.plan_days               false: people who already have a plan get no extra
--                                       days (the holder of the courses gets the series only)
--   learn_gifts.free_plan = 'none'      a free account gets no plan, only the series
--   learn_exam_series_grants            what each person may open, between two dates. Read on
--                                       every request of the exam practice; ended by hand with
--                                       revoked_at
--
-- Safe to run more than once. Run with backend/database/run-gift-series-migration.js.

ALTER TABLE learn_gifts ADD COLUMN IF NOT EXISTS ce_series INTEGER NOT NULL DEFAULT 0;
ALTER TABLE learn_gifts ADD COLUMN IF NOT EXISTS co_series INTEGER NOT NULL DEFAULT 0;
ALTER TABLE learn_gifts ADD COLUMN IF NOT EXISTS plan_days BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE learn_gifts DROP CONSTRAINT IF EXISTS learn_gifts_values_check;
ALTER TABLE learn_gifts ADD CONSTRAINT learn_gifts_values_check CHECK (
    days BETWEEN 1 AND 90
    AND audience IN ('people', 'free', 'paid', 'everyone')
    AND free_plan IN ('standard', 'exam', 'premium', 'none')
    AND premium_scope IN ('courses', 'exam', 'both')
    AND ee_credits BETWEEN 0 AND 50 AND eo_credits BETWEEN 0 AND 50
    AND (ce_series BETWEEN 0 AND 200 OR ce_series = 999)
    AND (co_series BETWEEN 0 AND 200 OR co_series = 999)
    AND status IN ('sending', 'done'));

CREATE TABLE IF NOT EXISTS learn_exam_series_grants (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    gift_id INTEGER NOT NULL REFERENCES learn_gifts(id) ON DELETE CASCADE,
    ce_series INTEGER NOT NULL DEFAULT 0,
    co_series INTEGER NOT NULL DEFAULT 0,
    starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    ends_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ,
    revoked_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    -- A person is given the series of a gift once, whatever happens.
    UNIQUE (gift_id, user_id)
);
ALTER TABLE learn_exam_series_grants DROP CONSTRAINT IF EXISTS learn_exam_series_grants_values_check;
ALTER TABLE learn_exam_series_grants ADD CONSTRAINT learn_exam_series_grants_values_check CHECK (
    (ce_series BETWEEN 0 AND 200 OR ce_series = 999)
    AND (co_series BETWEEN 0 AND 200 OR co_series = 999)
    AND ce_series + co_series > 0
    AND ends_at > starts_at);
CREATE INDEX IF NOT EXISTS idx_learn_exam_series_grants_user ON learn_exam_series_grants (user_id, ends_at) WHERE revoked_at IS NULL;
