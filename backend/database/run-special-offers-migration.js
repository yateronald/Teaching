require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 052 (special offers: vouchers and gifts of days). Safe to run
// multiple times.
//
// The whole file runs in one transaction, and gives up after 5 seconds if the payments
// table is busy instead of making payments wait behind it: in that case nothing has
// changed, and it can simply be run again.
const TABLES = ['learn_vouchers', 'learn_voucher_people', 'learn_voucher_uses', 'learn_gifts', 'learn_gift_grants'];
const PAYMENT_COLUMNS = ['voucher_id', 'list_amount', 'discount_amount', 'provider_discount_id'];

async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '052_special_offers.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const tables = await db.all(
            `SELECT table_name FROM information_schema.tables
              WHERE table_schema = 'public' AND table_name = ANY($1::text[])`, [TABLES]);
        const missing = TABLES.filter((t) => !tables.some((r) => r.table_name === t));
        if (missing.length) throw new Error(`Expected tables missing: ${missing.join(', ')}.`);

        const cols = await db.all(
            `SELECT column_name FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'learn_payments' AND column_name = ANY($1::text[])`, [PAYMENT_COLUMNS]);
        if (cols.length < PAYMENT_COLUMNS.length) {
            throw new Error(`Expected ${PAYMENT_COLUMNS.length} new columns on learn_payments, found ${cols.length}.`);
        }
        const code = await db.get("SELECT 1 AS ok FROM pg_indexes WHERE schemaname = 'public' AND indexname = 'learn_vouchers_code_key'");
        if (!code) throw new Error('Expected index learn_vouchers_code_key missing.');

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified ${TABLES.join(', ')}.`);
        console.log(`  Verified learn_payments.(${PAYMENT_COLUMNS.join(', ')}).`);
        console.log('\nMigration 052 complete: special offers (vouchers and gifts of days) are ready.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
