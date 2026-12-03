-- One short-lived visibility state per existing, identifiable page view.
CREATE TABLE IF NOT EXISTS site_live_presence (
    visit_id BIGINT PRIMARY KEY REFERENCES site_visits(id) ON DELETE CASCADE,
    sequence INTEGER NOT NULL CHECK (sequence >= 0),
    visible BOOLEAN NOT NULL,
    signaled_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_site_live_presence_visible
    ON site_live_presence (signaled_at DESC) WHERE visible;
