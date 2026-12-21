-- Migration 049: the Exam Simulator is a TCF simulator.
--
-- The descriptions of the plans said "TCF / TEF": they now say "TCF". The same
-- texts are written again from services/billing.js at every save of
-- Plans & pricing; this only corrects the rows already in the table, so the
-- website is right before anyone saves. Prices, periods and credits are not
-- touched. Safe to run more than once; requires migration 031 (learn_offers).

UPDATE learn_offers
   SET name_en = replace(replace(replace(name_en, 'TCF / TEF', 'TCF'), 'TCF/TEF', 'TCF'), 'TCF & TEF', 'TCF'),
       name_fr = replace(replace(replace(name_fr, 'TCF / TEF', 'TCF'), 'TCF/TEF', 'TCF'), 'TCF & TEF', 'TCF'),
       description_en = replace(replace(replace(description_en, 'TCF / TEF', 'TCF'), 'TCF/TEF', 'TCF'), 'TCF & TEF', 'TCF'),
       description_fr = replace(replace(replace(description_fr, 'TCF / TEF', 'TCF'), 'TCF/TEF', 'TCF'), 'TCF & TEF', 'TCF'),
       updated_at = now()
 WHERE concat_ws(' ', name_en, name_fr, description_en, description_fr) ~ 'TCF ?[/&] ?TEF';
