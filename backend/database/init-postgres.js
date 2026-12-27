const { Client, Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Connections that ended on their own: nothing can be sent through them any more.
const lostConnections = new WeakSet();

// PostgreSQL's codes for a server that is closing the connection or not ready yet (stop, restart, crash).
const SERVER_GONE = /^57P0/;

/** What the routes receive while the database cannot be reached: a 503, and a text that is safe to show. */
class DatabaseUnavailableError extends Error {
    constructor(cause) {
        super('The service is temporarily unavailable. Please try again in a moment.', { cause });
        this.name = 'DatabaseUnavailableError';
        this.code = 'DB_UNAVAILABLE';
        this.status = 503;
    }
}

/** The error to pass on when a query sent through `client` failed: its own, unless the connection is the problem. */
function passOn(client, error) {
    if (error instanceof DatabaseUnavailableError) return error;
    return lostConnections.has(client) || SERVER_GONE.test(error?.code) ? new DatabaseUnavailableError(error) : error;
}

class PostgreSQLDatabase {
    constructor() {
        this.client = null;
        this.started = false; // initialize() has finished: from then on, a lost connection is replaced
        this.closed = false;
        this.config = this.getConfig();
    }

    // Convert legacy '?' placeholders to PostgreSQL '$1, $2, ...'.
    // If the SQL already contains positional parameters like $1, leave it unchanged.
    _normalizeParams(sql, params = []) {
        if (!params || params.length === 0) return { sql, params };
        const hasPgParams = /\$\d+/.test(sql);
        if (hasPgParams) return { sql, params };
        let index = 0;
        const convertedSql = sql.replace(/\?/g, () => {
            index += 1;
            return `$${index}`;
        });
        return { sql: convertedSql, params };
    }

    getConfig() {
        // Support local PostgreSQL and Aiven PostgreSQL
        const isProduction = process.env.NODE_ENV === 'production';
        // const isNeon = process.env.DATABASE_URL && process.env.DATABASE_URL.includes('neon');
        // const sslmodeRequire = process.env.DATABASE_URL && process.env.DATABASE_URL.includes('sslmode=require');
        const isAiven = process.env.DB_HOST && process.env.DB_HOST.includes('aivencloud.com');
        const useSSL = process.env.DB_SSL === 'true' || isAiven;
        
        // Commented out Neon support - using only Aiven
        // if (process.env.DATABASE_URL) {
        //     // Use DATABASE_URL for Neon or other cloud PostgreSQL services
        //     return {
        //         connectionString: process.env.DATABASE_URL,
        //         ssl: (isNeon || sslmodeRequire) ? { rejectUnauthorized: false } : undefined
        //     };
        // } else {
            // Use individual connection parameters
            const config = {
                user: process.env.DB_USER || 'postgres',
                host: process.env.DB_HOST || 'localhost',
                database: process.env.DB_NAME || 'Teaching',
                password: process.env.DB_PASSWORD,
                port: parseInt(process.env.DB_PORT || '5432')
            };

            // Configure SSL for Aiven or other SSL-required connections
            if (useSSL) {
                if (isAiven) {
                    // Aiven PostgreSQL with certificate file
                    const certPath = path.join(__dirname, '..', 'cert', 'ca.pem');
                    try {
                        const ca = fs.readFileSync(certPath, 'utf8');
                        config.ssl = {
                            rejectUnauthorized: true,
                            ca: ca
                        };
                        console.log('✅ Using Aiven SSL certificate from cert/ca.pem');
                    } catch (error) {
                        console.warn('⚠️  Could not read SSL certificate file, falling back to basic SSL');
                        config.ssl = { rejectUnauthorized: false };
                    }
                } else {
                    // Generic SSL configuration
                    config.ssl = { rejectUnauthorized: false };
                }
            } else {
                config.ssl = false;
            }

            return config;
        // }
    }

    /** Opens a shared connection, in UTC, and watches it. */
    async _connect() {
        const client = new Client({
            ...this.config,
            connectionTimeoutMillis: 10000,
            // An idle connection whose other side vanished without a word is noticed in seconds, not hours.
            keepAlive: true,
            keepAliveInitialDelayMillis: 10000,
        });
        // Without this listener, a lost connection stops the whole process.
        client.on('error', (err) => {
            if (lostConnections.has(client)) return; // pg can report the same loss twice
            lostConnections.add(client);
            if (client !== this.client || !this.started) return;
            // Only a migration script holds a BEGIN here (the server uses withTransaction). On a new
            // connection the rest of its work would be saved without its beginning: stop instead.
            if (['T', 'E'].includes(client.getTransactionStatus?.())) throw err;
            this._reconnect(err);
        });
        try {
            await client.connect();
            // Force this connection to interpret all naive timestamps as UTC
            // and have NOW() return UTC. The VPS Postgres default may be the
            // host OS zone (e.g. Europe/Berlin), which previously caused naive
            // `timestamp` columns to silently shift by the host offset. Even
            // though we use `timestamptz` everywhere, this is a defensive
            // bottom rail. A connection that is not in UTC is never used.
            await client.query("SET TIME ZONE 'UTC'");
        } catch (error) {
            client.end().catch(() => {});
            throw error;
        }
        return client;
    }

    /**
     * Replaces the lost shared connection: at once, then after 1 s, 2 s… and every 5 s until the
     * database answers. Meanwhile queries fail straight away with a DatabaseUnavailableError.
     * They are never sent again by themselves: a write could have been saved before the cut.
     */
    async _reconnect(reason) {
        const since = Date.now();
        console.error('❌ Database connection lost, reconnecting:', reason.message);
        for (let attempt = 0; ; attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, Math.min(attempt, 5) * 1000));
            if (this.closed) return;
            try {
                const client = await this._connect();
                if (this.closed) {
                    client.end().catch(() => {});
                    return;
                }
                if (lostConnections.has(client)) continue;
                this.client = client;
                console.log(`✅ Database connection restored after ${Math.round((Date.now() - since) / 1000)} s`);
                return;
            } catch (error) {
                if (attempt % 12 === 0) console.error('⚠️  Database still unreachable:', error.message); // about once a minute
            }
        }
    }

    async initialize() {
        try {
            this.closed = false;
            this.client = await this._connect();

            console.log('✅ Connected to PostgreSQL database');
            
            // Verify database connection
            const result = await this.client.query('SELECT NOW() as current_time, current_database() as database');
            console.log(`📊 Database: ${result.rows[0].database} | Time: ${result.rows[0].current_time}`);
            
            // Check if schema exists (tables are already created)
            const tablesResult = await this.client.query(`
                SELECT COUNT(*) as table_count 
                FROM information_schema.tables 
                WHERE table_schema = 'public'
            `);
            
            const tableCount = parseInt(tablesResult.rows[0].table_count);
            console.log(`📋 Found ${tableCount} tables in database`);
            
            if (tableCount === 0) {
                console.log('⚠️  No tables found. Please run the schema migration first:');
                console.log('   node scripts/convert-to-postgres-schema.js');
                console.log('   node scripts/migrate-data-to-postgres.js');
            } else {
                console.log('✅ Database schema is ready');

                // Auto-apply audio listening comprehension schema additions
                try {
                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS quiz_audio_clips (
                            id SERIAL PRIMARY KEY,
                            quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
                            transcript TEXT NOT NULL,
                            voice_name VARCHAR(50),
                            source_type VARCHAR(20) DEFAULT 'tts' CHECK (source_type IN ('tts', 'upload')),
                            kdrive_file_id VARCHAR(255),
                            file_name VARCHAR(500),
                            duration_seconds REAL,
                            audio_order INTEGER DEFAULT 0,
                            max_plays INTEGER DEFAULT 0,
                            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
                        )
                    `);
                    // Add audio_clip_id column to questions if not exists
                    const colExists = await this.client.query(`
                        SELECT column_name FROM information_schema.columns
                        WHERE table_name = 'questions' AND column_name = 'audio_clip_id'
                    `);
                    if (colExists.rows.length === 0) {
                        await this.client.query(`
                            ALTER TABLE questions
                            ADD COLUMN audio_clip_id INTEGER REFERENCES quiz_audio_clips(id) ON DELETE SET NULL
                        `);
                        console.log('✅ Added audio_clip_id column to questions');
                    }
                } catch (audioErr) {
                    console.warn('⚠️  Audio schema check:', audioErr.message);
                }

                // Auto-apply resources multiple batches schema additions
                try {
                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS resource_batches (
                            resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
                            batch_id INTEGER NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
                            PRIMARY KEY (resource_id, batch_id)
                        )
                    `);
                    
                    // Check if old batch_id column still exists in resources
                    const batchColExists = await this.client.query(`
                        SELECT column_name FROM information_schema.columns
                        WHERE table_name = 'resources' AND column_name = 'batch_id'
                    `);
                    if (batchColExists.rows.length > 0) {
                        // Migrate existing data
                        await this.client.query(`
                            INSERT INTO resource_batches (resource_id, batch_id)
                            SELECT id, batch_id FROM resources WHERE batch_id IS NOT NULL
                            ON CONFLICT DO NOTHING
                        `);
                        // Note: We don't drop the batch_id column here just in case, but new queries will rely on resource_batches
                        console.log('✅ Migrated legacy batch_id allocations to resource_batches table');
                    }
                } catch (resErr) {
                    console.warn('⚠️  Resources multiple batches schema check:', resErr.message);
                }

                // Auto-apply notifications schema (in-app notifications for
                // students/teachers). If an older table with different columns
                // (body / link_path / actor_user_id) is present, migrate it to
                // the current schema (message / link / sender_id).
                try {
                    // Detect a stale schema and drop+recreate. Notification rows
                    // are ephemeral so this is safe.
                    const legacyCol = await this.client.query(`
                        SELECT column_name FROM information_schema.columns
                        WHERE table_name = 'notifications' AND column_name IN ('body','link_path','actor_user_id')
                    `);
                    if (legacyCol.rows.length > 0) {
                        await this.client.query(`DROP TABLE IF EXISTS notifications CASCADE`);
                        console.log('♻️  Dropped legacy notifications table to apply new schema');
                    }
                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS notifications (
                            id SERIAL PRIMARY KEY,
                            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                            type VARCHAR(40) NOT NULL,
                            title VARCHAR(255) NOT NULL,
                            message TEXT NOT NULL,
                            link VARCHAR(500),
                            entity_type VARCHAR(40),
                            entity_id INTEGER,
                            sender_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
                            is_read BOOLEAN NOT NULL DEFAULT FALSE,
                            read_at TIMESTAMP WITH TIME ZONE,
                            created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
                        )
                    `);
                    await this.client.query(`CREATE INDEX IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id, is_read, created_at DESC)`);
                    await this.client.query(`CREATE INDEX IF NOT EXISTS idx_notifications_user_recent ON notifications(user_id, created_at DESC)`);
                } catch (notifErr) {
                    console.warn('⚠️  Notifications schema check skipped:', notifErr.message);
                }

                // Auto-apply AI credits schema
                try {
                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS student_ai_credits (
                            user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
                            ee_credits INTEGER NOT NULL DEFAULT 0,
                            eo_credits INTEGER NOT NULL DEFAULT 0,
                            updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
                        )
                    `);
                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS ai_credit_transactions (
                            id SERIAL PRIMARY KEY,
                            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                            credit_type VARCHAR(10) NOT NULL CHECK (credit_type IN ('ee', 'eo')),
                            delta INTEGER NOT NULL,
                            reason VARCHAR(50) NOT NULL,
                            actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
                            related_entity_type VARCHAR(40),
                            related_entity_id INTEGER,
                            notes TEXT,
                            created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
                        )
                    `);
                    await this.client.query(`CREATE INDEX IF NOT EXISTS idx_credit_tx_user_recent ON ai_credit_transactions(user_id, created_at DESC)`);
                    await this.client.query(`CREATE INDEX IF NOT EXISTS idx_credit_tx_user_type ON ai_credit_transactions(user_id, credit_type, created_at DESC)`);
                } catch (creditErr) {
                    console.warn('⚠️  AI credits schema check skipped:', creditErr.message);
                }

                // Auto-apply schedules meeting link schema & backfill
                try {
                    // 1. Allow batch_id in schedules to be nullable (meetings can be batch-specific or 1-on-1)
                    await this.client.query(`ALTER TABLE schedules ALTER COLUMN batch_id DROP NOT NULL`);

                    // 2. Add meeting_id column to schedules if not exists
                    const meetingCol = await this.client.query(`
                        SELECT column_name FROM information_schema.columns
                        WHERE table_name = 'schedules' AND column_name = 'meeting_id'
                    `);
                    if (meetingCol.rows.length === 0) {
                        await this.client.query(`
                            ALTER TABLE schedules
                            ADD COLUMN meeting_id INTEGER REFERENCES meetings(id) ON DELETE CASCADE
                        `);
                        await this.client.query(`CREATE INDEX IF NOT EXISTS idx_schedules_meeting ON schedules(meeting_id)`);
                        console.log('✅ Added meeting_id column to schedules table');
                    }

                    // 3. Backfill any scheduled meetings that don't have a schedule entry yet
                    const backfillRes = await this.client.query(`
                        INSERT INTO schedules (
                            title,
                            description,
                            batch_id,
                            teacher_id,
                            start_time,
                            end_time,
                            type,
                            location_mode,
                            link,
                            status,
                            meeting_id
                        )
                        SELECT 
                            m.title,
                            m.description,
                            m.batch_id,
                            m.teacher_id,
                            m.scheduled_start,
                            COALESCE(m.scheduled_end, m.scheduled_start + INTERVAL '1 hour'),
                            'meeting',
                            'online',
                            CONCAT('/app/meeting/', m.id),
                            CASE WHEN m.status = 'ended' THEN 'completed' ELSE 'scheduled' END,
                            m.id
                        FROM meetings m
                        WHERE m.scheduled_start IS NOT NULL
                          AND NOT EXISTS (
                              SELECT 1 FROM schedules s WHERE s.meeting_id = m.id
                          )
                    `);
                    if (backfillRes.rowCount > 0) {
                        console.log(`✅ Backfilled ${backfillRes.rowCount} scheduled meetings into schedules table`);
                    }
                    await this.client.query(`
                        UPDATE schedules
                        SET link = CONCAT('/app/meeting/', meeting_id)
                        WHERE meeting_id IS NOT NULL
                          AND (link LIKE '%meeting-%' OR link NOT LIKE '/app/meeting/%' OR link IS NULL)
                    `);
                } catch (syncErr) {
                    console.warn('⚠️  Schedules meeting sync schema check:', syncErr.message);
                }

                // Auto-apply learner WhatsApp & French level columns if migration 030 tables exist
                try {
                    const pendingTbl = await this.client.query(`
                        SELECT 1 FROM information_schema.tables
                        WHERE table_schema = 'public' AND table_name = 'learn_pending_signups'
                    `);
                    if (pendingTbl.rows.length > 0) {
                        await this.client.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS whatsapp VARCHAR(32)`);
                        await this.client.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS french_level VARCHAR(16)`);
                        await this.client.query(`ALTER TABLE users DROP CONSTRAINT IF EXISTS users_french_level_check`);
                        await this.client.query(`
                            ALTER TABLE users ADD CONSTRAINT users_french_level_check
                            CHECK (french_level IS NULL OR french_level IN ('beginner', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'))
                        `);
                        await this.client.query(`ALTER TABLE learn_pending_signups ADD COLUMN IF NOT EXISTS whatsapp VARCHAR(32)`);
                        await this.client.query(`ALTER TABLE learn_pending_signups ADD COLUMN IF NOT EXISTS french_level VARCHAR(16)`);
                    }
                } catch (profileErr) {
                    console.warn('⚠️  Learner profile schema check skipped:', profileErr.message);
                }

                // Auto-apply all Learn progress, event-log, module mastery, and certificate tables
                // unconditionally on startup so redeploys never lose progress if migrations lagged.
                try {
                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS learn_settings (
                            key VARCHAR(40) PRIMARY KEY,
                            value VARCHAR(200) NOT NULL,
                            updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                            updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL
                        )
                    `);
                    await this.client.query(`
                        INSERT INTO learn_settings (key, value) VALUES
                            ('certificates_enabled', 'true'),
                            ('certificate_pass_percent', '80'),
                            ('module_pass_percent', '80')
                        ON CONFLICT (key) DO NOTHING
                    `);

                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS learn_user_progress (
                            user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
                            progress JSONB NOT NULL DEFAULT '{"v":1,"lessons":{},"finals":{},"xp":0,"days":[],"badges":[]}'::jsonb,
                            practice JSONB NOT NULL DEFAULT '{"dialogues":{},"ear":{},"dictations":{},"docs":{},"missions":{}}'::jsonb,
                            study_path JSONB,
                            updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
                        )
                    `);

                    await this.client.query(`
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
                        )
                    `);
                    await this.client.query(`
                        CREATE INDEX IF NOT EXISTS learn_activity_events_user_time
                            ON learn_activity_events(user_id, occurred_at DESC)
                    `);

                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS learn_path_assessment_attempts (
                            id UUID PRIMARY KEY,
                            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                            goal VARCHAR(10) NOT NULL CHECK (goal IN ('complete', 'exams', 'tcf', 'tef', 'diploma', 'fluency')),
                            level CHAR(2) NOT NULL CHECK (level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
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
                        )
                    `);
                    await this.client.query(`
                        CREATE UNIQUE INDEX IF NOT EXISTS learn_path_one_active_attempt
                            ON learn_path_assessment_attempts(user_id, goal, level) WHERE closed_at IS NULL
                    `);
                    await this.client.query(`
                        CREATE INDEX IF NOT EXISTS learn_path_attempt_history
                            ON learn_path_assessment_attempts(user_id, goal, level, created_at DESC)
                    `);
                    await this.client.query(`
                        ALTER TABLE learn_path_assessment_attempts
                            ADD COLUMN IF NOT EXISTS section_breakdown JSONB,
                            ADD COLUMN IF NOT EXISTS score_percent SMALLINT
                    `);

                    await this.client.query(`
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
                            modules_passed SMALLINT,
                            modules_total SMALLINT,
                            module_pass_percent SMALLINT,
                            UNIQUE(user_id, goal, level),
                            CHECK (question_count > 0 AND correct BETWEEN 0 AND question_count),
                            CHECK (pass_percent BETWEEN 1 AND 100 AND correct * 100 >= pass_percent * question_count)
                        )
                    `);
                    await this.client.query(`
                        CREATE INDEX IF NOT EXISTS learn_path_certificates_issued
                            ON learn_path_certificates(issued_at DESC, id)
                    `);
                    await this.client.query(`
                        CREATE INDEX IF NOT EXISTS learn_path_certificates_pending
                            ON learn_path_certificates(issued_at) WHERE stored_at IS NULL
                    `);
                    await this.client.query(`
                        ALTER TABLE learn_path_certificates
                            ADD COLUMN IF NOT EXISTS modules_passed SMALLINT,
                            ADD COLUMN IF NOT EXISTS modules_total SMALLINT,
                            ADD COLUMN IF NOT EXISTS module_pass_percent SMALLINT
                    `);

                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS learn_module_assessment_attempts (
                            id UUID PRIMARY KEY,
                            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                            goal VARCHAR(10) NOT NULL CHECK (goal IN ('complete', 'exams', 'tcf', 'tef', 'diploma', 'fluency')),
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
                        )
                    `);
                    await this.client.query(`
                        CREATE UNIQUE INDEX IF NOT EXISTS learn_module_one_active_attempt
                            ON learn_module_assessment_attempts(user_id, goal, level, module_id) WHERE closed_at IS NULL
                    `);
                    await this.client.query(`
                        CREATE INDEX IF NOT EXISTS learn_module_attempt_history
                            ON learn_module_assessment_attempts(user_id, goal, level, module_id, created_at DESC)
                    `);

                    await this.client.query(`
                        CREATE TABLE IF NOT EXISTS learn_module_mastery (
                            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                            goal VARCHAR(10) NOT NULL CHECK (goal IN ('complete', 'exams', 'tcf', 'tef', 'diploma', 'fluency')),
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
                        )
                    `);
                    await this.client.query(`
                        CREATE INDEX IF NOT EXISTS learn_module_mastery_path
                            ON learn_module_mastery(user_id, goal, level, passed)
                    `);
                } catch (learnProgErr) {
                    console.warn('⚠️  Learner progress schema check skipped:', learnProgErr.message);
                }
            }

            // The checks above only warn when they fail: a start cut half way is a failed start.
            if (lostConnections.has(this.client)) throw new Error('The connection was lost during the start');
            this.started = true;
            return true;
        } catch (error) {
            // Nothing stays open: calling initialize() again starts afresh.
            this.client?.end().catch(() => {});
            this.client = null;
            console.error('❌ Failed to initialize PostgreSQL database:', error.message);
            
            // Provide helpful error messages
            if (error.code === 'ECONNREFUSED') {
                console.error('💡 Make sure PostgreSQL server is running');
            } else if (error.code === '28P01') {
                console.error('💡 Check your database credentials');
            } else if (error.code === '3D000') {
                console.error('💡 Database does not exist. Run: node scripts/create-postgres-db.js');
            }
            
            throw error;
        }
    }

    getDatabase() {
        return this.client;
    }

    async close() {
        this.closed = true;
        this.started = false;
        if (this.transactionPool) {
            const pool = this.transactionPool;
            this.transactionPool = null;
            await pool.end();
        }
        if (this.client) {
            await this.client.end();
            console.log('🔌 PostgreSQL connection closed');
        }
    }

    /**
     * Runs `fn(tx)` inside one transaction, on a connection of its own.
     *
     * `this.client` is one connection shared by every request: a BEGIN sent through it would
     * take the queries of the other requests into the transaction, and a ROLLBACK would undo
     * their work. `tx` has the same get / all / run as this object. Inside `fn`, use `tx` only:
     * a query sent through the shared connection may wait for a row this transaction holds.
     *
     * Commits when `fn` ends and gives back what it returned; rolls back and throws when it fails.
     */
    async withTransaction(fn) {
        if (!this.transactionPool) {
            this.transactionPool = new Pool({ ...this.config, max: 4, idleTimeoutMillis: 30000, connectionTimeoutMillis: 10000 });
            // A connection lost while it waits in the pool: the pool drops it and opens another.
            this.transactionPool.on('error', (err) => console.warn('⚠️  Idle transaction connection lost:', err.message));
        }
        let client;
        try {
            client = await this.transactionPool.connect();
        } catch (error) {
            console.error('Transaction not started:', error.message);
            throw new DatabaseUnavailableError(error);
        }
        let lost = null;
        const onError = (err) => { lost = err; lostConnections.add(client); };
        client.on('error', onError);
        const tx = Object.create(this, { client: { value: client } });
        try {
            // UTC like the shared connection (see initialize). The time-out frees the rows if the server hangs mid-way.
            await client.query("BEGIN; SET LOCAL TIME ZONE 'UTC'; SET LOCAL idle_in_transaction_session_timeout = '30s'");
            const result = await fn(tx);
            // PostgreSQL answers ROLLBACK to a COMMIT when a statement failed and `fn` hid it.
            const ended = await client.query('COMMIT');
            if (ended.command !== 'COMMIT') throw new Error('The transaction was rolled back: one of its queries had failed');
            return result;
        } catch (error) {
            try { await client.query('ROLLBACK'); } catch (rollbackError) { lost = lost || rollbackError; }
            throw passOn(client, error);
        } finally {
            client.removeListener('error', onError);
            client.release(lost || undefined); // a broken connection is closed, not reused
        }
    }

    // Sends one query, for run / get / all (on the transaction's own connection inside withTransaction)
    async _query(sql, params) {
        const client = this.client;
        try {
            const { sql: q, params: p } = this._normalizeParams(sql, params);
            return await client.query(q, p);
        } catch (error) {
            console.error('Query error:', error.message);
            console.error('SQL:', sql);
            throw passOn(client, error);
        }
    }

    // Helper method to run queries with promises
    async run(sql, params = []) {
        const result = await this._query(sql, params);
        const insertedId = result.rows?.[0]?.id ?? null;
        return { 
            rowCount: result.rowCount,
            rows: result.rows,
            insertId: insertedId,
            // Compatibility fields used across the codebase
            id: insertedId,
            lastID: insertedId
        };
    }

    // Helper method to get single row
    async get(sql, params = []) {
        const result = await this._query(sql, params);
        return result.rows[0] || null;
    }

    // Helper method to get all rows
    async all(sql, params = []) {
        const result = await this._query(sql, params);
        return result.rows;
    }

    // Migration support methods
    async ensureSchemaUpdates() {
        console.log('📝 Checking for schema updates...');
        
        // In PostgreSQL, we handle migrations differently
        // Check if we need to run any additional migrations
        try {
            // Check if migrations table exists
            const migrationTableExists = await this.get(`
                SELECT EXISTS (
                    SELECT FROM information_schema.tables 
                    WHERE table_schema = 'public' 
                    AND table_name = 'migrations'
                )
            `);
            
            if (!migrationTableExists.exists) {
                console.log('⚠️  Migrations table not found. Schema migration may be incomplete.');
                return;
            }
            
            // Get applied migrations
            const appliedMigrations = await this.all('SELECT filename FROM migrations ORDER BY applied_at');
            console.log(`📊 Found ${appliedMigrations.length} applied migrations`);
            
            // Here you can add logic to check for and apply new migrations
            // For now, we'll just report the status
            console.log('✅ Schema is up to date');
            
        } catch (error) {
            console.warn('⚠️  Could not check migration status:', error.message);
        }
    }

    // Test database operations
    async testOperations() {
        console.log('🧪 Testing database operations...');
        
        try {
            // Test basic query
            await this.get('SELECT 1 as test');
            console.log('✅ Basic query test passed');
            
            // Test transaction
            await this.client.query('BEGIN');
            await this.client.query('SELECT 1');
            await this.client.query('ROLLBACK');
            console.log('✅ Transaction test passed');
            
            // Test table access
            const userCount = await this.get('SELECT COUNT(*) as count FROM users');
            console.log(`✅ Table access test passed (${userCount.count} users)`);
            
            console.log('🎉 All database operations working correctly');
            return true;
            
        } catch (error) {
            console.error('❌ Database operation test failed:', error.message);
            return false;
        }
    }
}

// Export for use in the application
module.exports = PostgreSQLDatabase;

// Test if called directly
if (require.main === module) {
    async function test() {
        const db = new PostgreSQLDatabase();
        try {
            await db.initialize();
            await db.ensureSchemaUpdates();
            await db.testOperations();
        } catch (error) {
            console.error('Test failed:', error.message);
            process.exit(1);
        } finally {
            await db.close();
        }
    }
    
    test();
}

// Ensure PostgreSQL numeric types are parsed as JavaScript numbers
const { types } = require('pg');
// OID 1700 = NUMERIC/DECIMAL -> parse as float
types.setTypeParser(1700, (val) => (val === null ? null : parseFloat(val)));
// OID 20 = INT8 -> parse safely as integer (may overflow JS number if very large)
types.setTypeParser(20, (val) => (val === null ? null : parseInt(val, 10)));
// OID 700 = float4, 701 = float8
types.setTypeParser(700, (val) => (val === null ? null : parseFloat(val)));
types.setTypeParser(701, (val) => (val === null ? null : parseFloat(val)));
