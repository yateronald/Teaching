CREATE TABLE IF NOT EXISTS learn_settings (
    key VARCHAR(40) PRIMARY KEY,
    value VARCHAR(200) NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS learn_path_assessment_attempts (
    id UUID PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    goal VARCHAR(10) NOT NULL CHECK (goal IN ('complete', 'exams', 'diploma', 'fluency')),
    level CHAR(2) NOT NULL CHECK (level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
    questions JSONB NOT NULL,
    pass_percent SMALLINT NOT NULL CHECK (pass_percent BETWEEN 1 AND 100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at TIMESTAMPTZ NOT NULL,
    closed_at TIMESTAMPTZ,
    submitted_at TIMESTAMPTZ,
    correct SMALLINT,
    question_count SMALLINT,
    passed BOOLEAN
);
CREATE UNIQUE INDEX IF NOT EXISTS learn_path_one_active_attempt
    ON learn_path_assessment_attempts(user_id, goal, level) WHERE closed_at IS NULL;
CREATE INDEX IF NOT EXISTS learn_path_attempt_history
    ON learn_path_assessment_attempts(user_id, goal, level, created_at DESC);

CREATE TABLE IF NOT EXISTS learn_path_certificates (
    id VARCHAR(45) PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    attempt_id UUID UNIQUE REFERENCES learn_path_assessment_attempts(id) ON DELETE SET NULL,
    recipient VARCHAR(160) NOT NULL,
    goal VARCHAR(10) NOT NULL,
    level CHAR(2) NOT NULL,
    path_title VARCHAR(100) NOT NULL,
    correct SMALLINT NOT NULL,
    question_count SMALLINT NOT NULL,
    pass_percent SMALLINT NOT NULL,
    issued_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    object_key VARCHAR(140) NOT NULL UNIQUE,
    stored_at TIMESTAMPTZ,
    upload_token UUID,
    upload_until TIMESTAMPTZ,
    UNIQUE(user_id, goal, level),
    CHECK (question_count > 0 AND correct BETWEEN 0 AND question_count),
    CHECK (pass_percent BETWEEN 1 AND 100 AND correct * 100 >= pass_percent * question_count)
);
CREATE INDEX IF NOT EXISTS learn_path_certificates_issued
    ON learn_path_certificates(issued_at DESC, id);
CREATE INDEX IF NOT EXISTS learn_path_certificates_pending
    ON learn_path_certificates(issued_at) WHERE stored_at IS NULL;
