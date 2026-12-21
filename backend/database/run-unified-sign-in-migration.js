require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 046 (the one-time welcome to the new learning space: users.learn_welcome
// and users.learn_welcome_done_at). Safe to run multiple times.
//
// The whole file runs in one transaction, and gives up after 5 seconds if the users table is
// busy instead of making every sign-in wait behind it: in that case nothing has changed, and
// it can simply be run again.
async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '046_unified_sign_in_welcome.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const cols = await db.all(
            `SELECT column_name, column_default
               FROM information_schema.columns
              WHERE table_schema = 'public'
                AND table_name = 'users'
                AND column_name IN ('learn_welcome', 'learn_welcome_done_at')`);
        if (cols.length < 2) {
            throw new Error(`Expected 2 welcome columns on users, found ${cols.length}.`);
        }
        const state = cols.find((c) => c.column_name === 'learn_welcome');
        if (!/'first'/.test(String(state.column_default || ''))) {
            throw new Error(`Expected the default of users.learn_welcome to be 'first', found ${state.column_default}.`);
        }
        const check = await db.get(
            "SELECT 1 AS ok FROM pg_constraint WHERE conrelid = 'public.users'::regclass AND conname = 'users_learn_welcome_check'");
        if (!check) {
            throw new Error('Expected constraint users_learn_welcome_check missing.');
        }

        await db.run('COMMIT');
        open = false;

        const counts = await db.all('SELECT learn_welcome AS state, count(*)::int AS n FROM users GROUP BY 1 ORDER BY 1');
        console.log('  Verified users.(learn_welcome, learn_welcome_done_at) and users_learn_welcome_check.');
        console.log(`  Accounts by welcome state: ${counts.map((c) => `${c.state} = ${c.n}`).join(', ')}`);
        console.log('\nMigration 046 complete: the welcome to the new learning space is ready.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
