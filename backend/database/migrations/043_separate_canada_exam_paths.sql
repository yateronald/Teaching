BEGIN;

-- Widen the accepted goals without rewriting any learner history.
ALTER TABLE learn_path_assessment_attempts
    DROP CONSTRAINT IF EXISTS learn_path_assessment_attempts_goal_check,
    ADD CONSTRAINT learn_path_assessment_attempts_goal_check
        CHECK (goal IN ('complete', 'exams', 'tcf', 'tef', 'diploma', 'fluency'));

ALTER TABLE learn_module_assessment_attempts
    DROP CONSTRAINT IF EXISTS learn_module_assessment_attempts_goal_check,
    ADD CONSTRAINT learn_module_assessment_attempts_goal_check
        CHECK (goal IN ('complete', 'exams', 'tcf', 'tef', 'diploma', 'fluency'));

ALTER TABLE learn_module_mastery
    DROP CONSTRAINT IF EXISTS learn_module_mastery_goal_check,
    ADD CONSTRAINT learn_module_mastery_goal_check
        CHECK (goal IN ('complete', 'exams', 'tcf', 'tef', 'diploma', 'fluency'));

COMMIT;
