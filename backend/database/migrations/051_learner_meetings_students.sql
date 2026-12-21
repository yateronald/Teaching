-- Migration 051: live meetings for website learners, the learner → student switch, and the
-- 90-day password rule for learners who sign in with a password.
-- Additive and safe to run twice. Requires the meetings tables and migration 030 (learner accounts).

-- 1. People added to a meeting by name (website learners and students), on top of a batch or
--    the e-mail invitations. A learner enters through the meeting's guest door with a pass
--    the website gives them (routes/learnMeetings.js); guest_id is the guest row it opened.
CREATE TABLE IF NOT EXISTS meeting_participants (
    id SERIAL PRIMARY KEY,
    meeting_id INTEGER NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    added_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    guest_id VARCHAR(64),
    notified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (meeting_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_meeting_participants_user ON meeting_participants (user_id, meeting_id);

-- 2. A learner asks for a meeting and offers one or more times (slots, in UTC; the time zone
--    they were chosen in is kept to show them back). An administrator then:
--      - schedules it at one of those times (it becomes the meeting meeting_id), or
--      - suggests other times (proposed_slots, with a note): the learner confirms one of them
--        (confirmed_start), then the administrator schedules it; or the learner offers new times;
--      - or declines it, with a note.
--    Status: pending (the team answers) → proposed (the learner answers) → confirmed (the team
--    schedules) → scheduled; declined or cancelled (by the learner) end it at any step.
CREATE TABLE IF NOT EXISTS meeting_requests (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    topic VARCHAR(24) NOT NULL,
    subject VARCHAR(160) NOT NULL,
    message TEXT,
    preferred_start TIMESTAMPTZ NOT NULL,
    slots JSONB NOT NULL DEFAULT '[]'::jsonb,
    duration_minutes SMALLINT NOT NULL DEFAULT 30 CHECK (duration_minutes BETWEEN 15 AND 120),
    timezone VARCHAR(80) NOT NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'pending',
    proposed_slots JSONB,
    proposed_note VARCHAR(500),
    proposed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    proposed_at TIMESTAMPTZ,
    confirmed_start TIMESTAMPTZ,
    confirmed_at TIMESTAMPTZ,
    retimed_at TIMESTAMPTZ,
    meeting_id INTEGER REFERENCES meetings(id) ON DELETE SET NULL,
    admin_note VARCHAR(500),
    handled_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    handled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- A database where an earlier draft of this migration ran: the same columns and rule.
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS slots JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS proposed_slots JSONB;
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS proposed_note VARCHAR(500);
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS proposed_by INTEGER REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS proposed_at TIMESTAMPTZ;
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS confirmed_start TIMESTAMPTZ;
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMPTZ;
ALTER TABLE meeting_requests ADD COLUMN IF NOT EXISTS retimed_at TIMESTAMPTZ;
UPDATE meeting_requests SET slots = jsonb_build_array(to_char(preferred_start AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'))
 WHERE slots = '[]'::jsonb;
ALTER TABLE meeting_requests DROP CONSTRAINT IF EXISTS meeting_requests_status_check;
ALTER TABLE meeting_requests ADD CONSTRAINT meeting_requests_status_check
    CHECK (status IN ('pending', 'proposed', 'confirmed', 'scheduled', 'declined', 'cancelled'));
CREATE INDEX IF NOT EXISTS idx_meeting_requests_status ON meeting_requests (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_meeting_requests_user ON meeting_requests (user_id, created_at DESC);

-- 3. A website learner made a student by an administrator (and who did it). Empty for the
--    students the school created itself: only a former learner can be switched back.
ALTER TABLE users ADD COLUMN IF NOT EXISTS became_student_at TIMESTAMPTZ;
ALTER TABLE users ADD COLUMN IF NOT EXISTS became_student_by INTEGER REFERENCES users(id) ON DELETE SET NULL;

-- 4. Learners with a password now renew it every 90 days, like students; an account that only
--    signs in with Google has no password to renew. Existing learners start a fresh 90 days
--    today, so nobody is stopped at their next sign-in because of this change.
UPDATE users SET password_expires_at = NOW() + INTERVAL '90 days'
 WHERE role = 'learner' AND has_password IS NOT FALSE
   AND (password_expires_at IS NULL OR password_expires_at < NOW() + INTERVAL '90 days');
UPDATE users SET password_expires_at = NULL
 WHERE role = 'learner' AND has_password = FALSE AND password_expires_at IS NOT NULL;
