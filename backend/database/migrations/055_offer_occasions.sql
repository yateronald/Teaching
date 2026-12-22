-- 055 · Occasions of the special offers: a voucher or a gift can be sent for a day of the
-- calendar (New Year, Christmas, Eid…), and its email then opens with the wishes of that day.
-- NULL: the standard email, as before. The list is kept by backend/services/learnOccasions.js.
-- occasion_greeting: the greeting the administrator writes for a day that is not in the list
-- (occasion = 'custom').
-- Additive and safe to run more than once: offers already made keep the standard email.

ALTER TABLE learn_vouchers ADD COLUMN IF NOT EXISTS occasion VARCHAR(30);
ALTER TABLE learn_vouchers ADD COLUMN IF NOT EXISTS occasion_greeting VARCHAR(60);
ALTER TABLE learn_gifts ADD COLUMN IF NOT EXISTS occasion VARCHAR(30);
ALTER TABLE learn_gifts ADD COLUMN IF NOT EXISTS occasion_greeting VARCHAR(60);
