-- Migration 059: a voucher for a group of learners.
--
-- An administrator can now give a voucher to a group instead of choosing people
-- one by one: accounts on the free plan, on a free trial or on a paid plan,
-- signed up between two dates, seen (or not seen) on the website lately. The
-- server finds the people of the group at the moment the voucher is made and
-- writes them down as the voucher's people, like people chosen by hand.
--
--   learn_vouchers.group_rule       what the group was (shown on the voucher's page):
--                                   {"plans": [...], "signed_from", "signed_to", "seen",
--                                    "seen_days", "people": how many, "at": when}
--   learn_voucher_people.by_group   true for a person who came through a group.
--                                   Their email is an offer sent to many people: it
--                                   follows their own email choices and carries the
--                                   one-click "stop these emails" link.
--
-- Nothing changes for the vouchers that exist: group_rule stays empty and
-- by_group false. Safe to run more than once; requires migration 052.

ALTER TABLE learn_vouchers
    ADD COLUMN IF NOT EXISTS group_rule JSONB;

ALTER TABLE learn_voucher_people
    ADD COLUMN IF NOT EXISTS by_group BOOLEAN NOT NULL DEFAULT FALSE;
