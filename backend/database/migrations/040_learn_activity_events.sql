-- Migration 040: Normalized relational learner activity log (learn_activity_events)
-- paired with learn_user_progress so every completed lesson, quiz, dictation,
-- listening lab, reading exercise, placement test, and game is auditably persisted in PostgreSQL.

CREATE TABLE IF NOT EXISTS learn_activity_events (
    id BIGSERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    event_key VARCHAR(160) NOT NULL,
    kind VARCHAR(24) NOT NULL,
    item_id VARCHAR(120) NOT NULL,
    title VARCHAR(200) NOT NULL,
    subtitle VARCHAR(180),
    path VARCHAR(260),
    score REAL,
    max_score REAL,
    pct SMALLINT,
    xp INTEGER NOT NULL DEFAULT 0,
    occurred_at TIMESTAMPTZ NOT NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (user_id, event_key)
);

CREATE INDEX IF NOT EXISTS learn_activity_events_user_time
    ON learn_activity_events(user_id, occurred_at DESC);
