const path = require('node:path');
const fs = require('node:fs/promises');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { Client } = require('pg');
const Database = require('./init-postgres');

async function run() {
    const client = new Client({ ...new Database().config, connectionTimeoutMillis: 12000 });
    try {
        await client.connect();
        const sql = await fs.readFile(path.join(__dirname, 'migrations', '044_site_live_presence.sql'), 'utf8');
        await client.query(sql);
        console.log('Migration 044 applied. Website live presence is ready.');
    } finally {
        await client.end();
    }
}

run().catch(error => {
    console.error('Migration 044 failed:', error.message);
    process.exitCode = 1;
});
