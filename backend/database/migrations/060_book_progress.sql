-- Migration 060: what each learner does in the interactive books.
--
--   learn_book_progress   one row for a learner and a book: where the ribbon is, the answers,
--                         the texts written on the pages, and the figures of the « Book
--                         progress » page. The book then opens at the same page on every device.
--       entries           what the reader left: key → {"t": when (ms), "v": value}. The latest
--                         change of a key wins; "v": null is something the reader wiped.
--                         Keys: name, ribbon, a:<exercise>, n:<text>, s:<page read>.
--       summary           chapter by chapter: the pages read, the exercises done, the texts.
--       exercises_done…   the same figures in columns, to count over all the learners.
--   learn_book_days       seconds of reading by day. One row per device, so that a save sent
--                         twice is counted once. No points are earned from these.
--
-- Only new tables: nothing that exists changes. Safe to run more than once.

CREATE TABLE IF NOT EXISTS learn_book_progress (
    user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    book_id         VARCHAR(60) NOT NULL,
    entries         JSONB NOT NULL DEFAULT '{}'::jsonb,
    summary         JSONB,
    exercises_done  INTEGER NOT NULL DEFAULT 0,
    exercises_total INTEGER NOT NULL DEFAULT 0,
    pages_read      INTEGER NOT NULL DEFAULT 0,
    pages_total     INTEGER NOT NULL DEFAULT 0,
    texts_written   INTEGER NOT NULL DEFAULT 0,
    started_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    opened_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    finished_at     TIMESTAMPTZ,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, book_id)
);

CREATE TABLE IF NOT EXISTS learn_book_days (
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    book_id    VARCHAR(60) NOT NULL,
    day        DATE NOT NULL,
    device     VARCHAR(16) NOT NULL,
    seconds    INTEGER NOT NULL DEFAULT 0 CHECK (seconds BETWEEN 0 AND 86400),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, book_id, day, device)
);
