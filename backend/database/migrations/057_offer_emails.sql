-- 057 · Offer emails: the three emails that bring a learner back to a plan, each turned on by
-- an administrator in Special offers → Welcome voucher (services/learnOfferEmails.js).
-- Needs 056 (welcome voucher) for the first two, 031 (payments) for the third.
--
--   learn_offer_emails   one line per email, written BEFORE the email leaves: the same email
--                        is never sent twice, also when two passes run at the same moment.
--                          kind     'welcome'   the welcome voucher of a new account
--                                   'last_day'  the welcome voucher ends in about a day
--                                   'payment'   a payment page was opened and nothing was paid
--                          ref_id   the person's welcome voucher (learn_welcome_vouchers.id) for
--                                   the first two, the payment (learn_payments.id) for the third
--                          tries, claimed_at   an email that could not leave is tried again a few
--                                   times, spaced out
--                          sent_at  empty until the email has left
--
-- The three switches themselves are part of one line of learn_settings: welcome_voucher.
-- Additive and safe to run more than once: one new, empty table; nothing else changes. Until it
-- is run, none of the three emails is sent and their switches cannot be turned on.
-- Run with backend/database/run-offer-emails-migration.js.

CREATE TABLE IF NOT EXISTS learn_offer_emails (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind VARCHAR(12) NOT NULL,
    ref_id INTEGER NOT NULL,
    tries SMALLINT NOT NULL DEFAULT 1,
    claimed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    sent_at TIMESTAMPTZ,
    UNIQUE (kind, ref_id)
);
ALTER TABLE learn_offer_emails DROP CONSTRAINT IF EXISTS learn_offer_emails_kind_check;
ALTER TABLE learn_offer_emails ADD CONSTRAINT learn_offer_emails_kind_check CHECK (kind IN ('welcome', 'last_day', 'payment'));
-- "At most one unfinished-payment email per person in 7 days" reads the lines of one person.
CREATE INDEX IF NOT EXISTS idx_learn_offer_emails_user ON learn_offer_emails (user_id, kind, claimed_at DESC);
-- The emails of the day (the daily limit) and of the month (the figures of the admin page).
CREATE INDEX IF NOT EXISTS idx_learn_offer_emails_sent ON learn_offer_emails (sent_at DESC) WHERE sent_at IS NOT NULL;
