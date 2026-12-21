-- Migration 048: payments through Polar (polar.sh), beside Paystack.
--
-- A Polar payment is the same learn_payments row as before (our reference, the
-- offer, the price), with provider = 'polar' and two more facts:
--   provider_checkout_id   the Polar checkout our server opened for it: the
--                          only checkout whose result is ever read for it
--   provider_order_id      the Polar order that checkout produced, once paid
--                          (Polar's ids are UUIDs: they do not fit the numeric
--                          provider_transaction_id that Paystack fills)
-- The plan itself stays a license (learn_licenses, source 'polar',
-- external_ref = our payment reference): the database still refuses a second
-- license for the same payment.
--
-- Nothing changes for Paystack payments. Safe to run more than once; requires
-- migration 031 (learn_payments). Until it has been run, the Polar checkout
-- stays closed (services/billing.js: enabled()).

ALTER TABLE learn_payments
    ADD COLUMN IF NOT EXISTS provider_checkout_id VARCHAR(80),
    ADD COLUMN IF NOT EXISTS provider_order_id VARCHAR(80);

-- One payment per Polar order, and a quick way from a notification to its payment.
CREATE UNIQUE INDEX IF NOT EXISTS learn_payments_provider_order
    ON learn_payments (provider, provider_order_id)
    WHERE provider_order_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS learn_payments_provider_checkout
    ON learn_payments (provider, provider_checkout_id)
    WHERE provider_checkout_id IS NOT NULL;
