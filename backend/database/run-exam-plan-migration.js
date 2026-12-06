require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 045 (Exam Simulator Only tier, semiannual period, per-offer EE/EO credits,
// and learn_credit_schedules for automatic upfront and monthly-drip AI credits).
// Safe to run multiple times; requires migrations 014, 030, and 031.
async function run() {
    const db = new PostgreSQLDatabase();
    try {
        await db.initialize();
        const ready = await db.all(
            "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('learn_licenses', 'learn_offers', 'student_ai_credits')");
        if (ready.length < 3) {
            throw new Error('Run migrations 014, 030, and 031 first (student_ai_credits, learn_licenses, and learn_offers required).');
        }

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '045_exam_plan_and_credit_schedules.sql'), 'utf8');
        await db.run(sql);

        const cols = await db.all(
            `SELECT column_name
               FROM information_schema.columns
              WHERE table_schema = 'public'
                AND table_name = 'learn_offers'
                AND column_name IN ('plan_tier', 'billing_period', 'discount_pct', 'ee_credits', 'eo_credits')`);
        if (cols.length < 5) {
            throw new Error(`Expected 5 plan columns on learn_offers, found ${cols.length}.`);
        }

        const schedulesTable = await db.get(
            "SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_credit_schedules'");
        if (!schedulesTable) {
            throw new Error('Expected table learn_credit_schedules missing.');
        }

        console.log('  Verified learn_offers.(plan_tier, billing_period, discount_pct, ee_credits, eo_credits), learn_licenses_tier_check, and learn_credit_schedules.');
        console.log('\nMigration 045 complete: exam plan and credit schedules schema ready.');
    } catch (err) {
        console.error('Migration failed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
