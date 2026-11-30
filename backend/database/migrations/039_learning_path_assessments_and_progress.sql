-- Migration 039: Module mastery assessments, synced login-only learner progress,
-- enhanced final path exam metrics, and configurable certificate toggle/thresholds.

CREATE TABLE IF NOT EXISTS learn_user_progress (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    progress JSONB NOT NULL DEFAULT '{"v":1,"lessons":{},"finals":{},"xp":0,"days":[],"badges":[]}'::jsonb,
    practice JSONB NOT NULL DEFAULT '{"dialogues":{},"ear":{},"dictations":{},"docs":{},"missions":{}}'::jsonb,
    study_path JSONB,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS learn_module_assessment_attempts (
    id UUID PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    goal VARCHAR(10) NOT NULL CHECK (goal IN ('complete', 'exams', 'diploma', 'fluency')),
    level CHAR(2) NOT NULL CHECK (level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
    module_id VARCHAR(80) NOT NULL,
    module_index SMALLINT NOT NULL CHECK (module_index >= 1),
    questions JSONB NOT NULL,
    pass_percent SMALLINT NOT NULL CHECK (pass_percent BETWEEN 1 AND 100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at TIMESTAMPTZ NOT NULL,
    closed_at TIMESTAMPTZ,
    submitted_at TIMESTAMPTZ,
    correct SMALLINT,
    question_count SMALLINT,
    score_percent SMALLINT,
    passed BOOLEAN,
    section_breakdown JSONB
);
CREATE UNIQUE INDEX IF NOT EXISTS learn_module_one_active_attempt
    ON learn_module_assessment_attempts(user_id, goal, level, module_id) WHERE closed_at IS NULL;
CREATE INDEX IF NOT EXISTS learn_module_attempt_history
    ON learn_module_assessment_attempts(user_id, goal, level, module_id, created_at DESC);

CREATE TABLE IF NOT EXISTS learn_module_mastery (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    goal VARCHAR(10) NOT NULL CHECK (goal IN ('complete', 'exams', 'diploma', 'fluency')),
    level CHAR(2) NOT NULL CHECK (level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
    module_id VARCHAR(80) NOT NULL,
    module_index SMALLINT NOT NULL CHECK (module_index >= 1),
    best_correct SMALLINT NOT NULL DEFAULT 0,
    question_count SMALLINT NOT NULL DEFAULT 10,
    best_percent SMALLINT NOT NULL DEFAULT 0 CHECK (best_percent BETWEEN 0 AND 100),
    pass_percent SMALLINT NOT NULL DEFAULT 80 CHECK (pass_percent BETWEEN 1 AND 100),
    passed BOOLEAN NOT NULL DEFAULT false,
    attempts_count INTEGER NOT NULL DEFAULT 0,
    last_attempt_id UUID REFERENCES learn_module_assessment_attempts(id) ON DELETE SET NULL,
    passed_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, goal, level, module_id)
);
CREATE INDEX IF NOT EXISTS learn_module_mastery_path
    ON learn_module_mastery(user_id, goal, level, passed);

ALTER TABLE learn_path_assessment_attempts
    ADD COLUMN IF NOT EXISTS section_breakdown JSONB,
    ADD COLUMN IF NOT EXISTS score_percent SMALLINT;

ALTER TABLE learn_path_certificates
    ADD COLUMN IF NOT EXISTS modules_passed SMALLINT,
    ADD COLUMN IF NOT EXISTS modules_total SMALLINT,
    ADD COLUMN IF NOT EXISTS module_pass_percent SMALLINT;

INSERT INTO learn_settings (key, value) VALUES
    ('certificates_enabled', 'true'),
    ('certificate_pass_percent', '80'),
    ('module_pass_percent', '80')
ON CONFLICT (key) DO NOTHING;
