-- Migration 058: our own receipt for payments taken by Polar.
--
-- Polar is the seller of record: it adds the sales tax of the buyer's country
-- and issues the tax invoice. We now send our own receipt as well, and it must
-- say what was really charged. These three columns keep, with each payment,
-- what Polar's order said at the moment it was confirmed:
--   tax_amount               the sales tax Polar added (cents)
--   total_amount             what the card was charged in all (cents)
--   provider_invoice_number  the number of Polar's own invoice or receipt
--
-- Nothing changes for Paystack payments (the three stay empty). A payment made
-- before this migration is completed the first time its receipt is opened.
-- Safe to run more than once; requires migration 031 (learn_payments).

ALTER TABLE learn_payments
    ADD COLUMN IF NOT EXISTS tax_amount BIGINT,
    ADD COLUMN IF NOT EXISTS total_amount BIGINT,
    ADD COLUMN IF NOT EXISTS provider_invoice_number VARCHAR(60);

ALTER TABLE learn_payments DROP CONSTRAINT IF EXISTS learn_payments_tax_check;
ALTER TABLE learn_payments ADD CONSTRAINT learn_payments_tax_check
    CHECK ((tax_amount IS NULL OR tax_amount >= 0) AND (total_amount IS NULL OR total_amount >= 0));
