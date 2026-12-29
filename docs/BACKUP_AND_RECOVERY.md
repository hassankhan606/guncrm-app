# Backup and recovery

A reliable backup includes more than application source code. Gun CRM deployments may rely on a PostgreSQL database, uploaded files in object storage, and long-lived encryption/authentication secrets.

## What to protect

| Asset | Why it matters | Backup approach |
| --- | --- | --- |
| PostgreSQL database | Users, CRM records, settings, and application data | Use `pg_dump` or managed database backups. |
| Object storage | Uploaded documents and other user files | Use provider snapshots, versioning, or a an separate sync/backup process. |
| Encryption keys | Needed to decrypt stored credentials and integration secrets | Store an encrypted copy in a restricted secret manager. |
| Deployment configuration | Required to rebuild the service | Back up sanitized configuration and document secret names, not secret values. |
| Source and release metadata | Needed to reproduce a deployment | Keep source in Git and use tagged releases. |

## PostgreSQL example

For a PostgreSQL instance reachable from your shell:

```bash
pg_dump --format=custom --no-owner --file=gun-crm-db.dump "$DATABASE_URL"
```

Restore into a suitable target database only after checking the destination carefully:

```bash
pg_restore --clean --if-exists --no-owner --dbname="$RESTORE_DATABASE_URL" gun-crm-db.dump
```

These are generic PostgreSQL examples. Confirm the installed PostgreSQL client version, permissions, extensions, and database policies before using them. Never test a restore against the live production database.

## Object storage

Use the backup and recovery features of your S3-compatible provider, or maintain a separate encrypted copy. Confirm that the backup includes object versions and metadata required by the application.

## Recovery test

1. Select a recent backup and verify its integrity.
2. Create an isolated recovery environment.
3. Restore the database into that environment.
4. Restore the corresponding object-storage data.
5. Provide the correct encryption keys through a secure secret manager.
6. Start the application and check sign-in, record access, and file retrieval.
7. Record the time required and any missing data.
8. Update the recovery procedure based on what you learned.

## Operational recommendations

- Define recovery point and recovery time objectives for your deployment.
- Automate backups and monitor their success.
- Encrypt backups in transit and at rest.
- Restrict who can read or delete backups.
- Keep at least one backup separate from the primary hosting account.
- Test restores periodically.
- Do not store backup archives or production database dumps in this public source repository.
