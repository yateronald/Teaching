# Database

This directory contains the PostgreSQL schema, migrations, and seeding scripts for the French Teaching Platform. The live runtime uses a managed PostgreSQL instance (Aiven) — see `backend/.env` for connection variables.

## Files

- `init-postgres.js` — PostgreSQL connection class used by `server.js`
- `schema.sql` — Reference schema (kept for documentation; live schema is managed via `migrations/`)
- `migrations/` — Sequential SQL migrations (apply via the `run-*-migration.js` runners)
- `backup-schema.js` — Connect to the live DB and dump table/column/index/constraint metadata to `backups/`
- `backup-pg-dump.js` — Run `pg_dump` against the live DB and produce schema/data/full archives in `backups/`
- `seed-users.js` — Seed default admin/teacher/student accounts

## Default Users

The system comes with three default user accounts:

### Admin Account
- **Email:** admin@example.com
- **Password:** admin123
- **Role:** Administrator
- **Access:** Full system access, user management, system configuration

### Teacher Account
- **Email:** teacher@example.com
- **Password:** teacher123
- **Role:** Teacher
- **Access:** Create/manage quizzes, view student progress, manage batches

### Student Account
- **Email:** student@example.com
- **Password:** student123
- **Role:** Student
- **Access:** Take quizzes, view results, access learning resources

## Usage

### Live website monitoring

After migration 022, apply migration 044 before deploying the live-presence collector and dashboard:

~~~bash
node backend/database/run-site-live-presence-migration.js
~~~

Visible website pages send a signal on open and every 25 seconds. A departure clears the signal immediately when it arrives. Missing signals expire after 65 seconds. Counts use the existing daily visitor identifier, and privacy opt-outs are included only in aggregate page views. The collector stores only the latest state for each page and removes expired state automatically.

### Learning path certificates

Apply migration 038 before restarting the API with certificate support. From the repository root, run:

```bash
node backend/database/run-learning-path-certificates-migration.js
```

The API writes PDFs under `certication/` using the existing R2 credentials. Set `R2_CERTIFICATES_BUCKET` to use a dedicated private bucket, or leave it unset to use the configured `R2_BUCKET`. Grant the API credentials object read and write access to that bucket. Keep the bucket configuration consistent so previously issued PDFs remain downloadable.

The certificate QR code points to `/verify` on `https://www.learnfrenchwithnatives.com` by default. `CERTIFICATE_PUBLIC_ORIGIN` can override the origin for another deployment. Deploy the prerendered frontend to serve the public verification page.

### Separate TCF Canada and TEF Canada paths

Apply migration 043 to a database with the module and final assessment tables (038 and 039). Run it before deploying the split paths.

~~~bash
node backend/database/run-canada-exam-paths-migration.js
~~~

Deploy the frontend build together with its server-only `learn-private` pack. The assessment API uses the new TCF and TEF module pools in `path-modules.json`.

### Seed Default Users

To create the default user accounts, run:

```bash
npm run seed:users
```

This script will:
- Check if users already exist (to avoid duplicates)
- Hash passwords securely using bcrypt
- Insert users into the database
- Display success messages with login credentials

### Re-running the Script

The seeding script is safe to run multiple times. It will skip creating users that already exist in the database.

## Security Notes

- Default passwords should be changed in production
- Passwords are hashed using bcrypt with 12 salt rounds
- The script checks for existing users to prevent duplicates

## Development

For development purposes, you can modify the `defaultUsers` array in `seed-users.js` to add more test accounts or change default credentials.
