# Deployment and operations

This document is a practical checklist, not a guarantee that every hosting provider or deployment mode is supported. Validate the exact configuration you plan to run.

## Before deployment

- [ ] Review the root `Dockerfile`, `docker-compose.yml`, and any platform-specific Compose file you plan to use.
- [ ] Choose a supported Node.js runtime (the package metadata requires Node.js 22.12 or newer).
- [ ] Configure PostgreSQL and verify network access from the application.
- [ ] Set a strong, unique authentication secret.
- [ ] Set and safely back up the email encryption key.
- [ ] Configure the correct public application URL and HTTPS reverse proxy.
- [ ] Configure a verified email sender if passwordless/email-based sign-in is used.
- [ ] Configure persistent object storage if users upload files.
- [ ] Replace all sample/default service passwords.
- [ ] Set up automated database and object-storage backups.
- [ ] Restrict database, object-storage, and internal service ports from public access.
- [ ] Review logs and monitoring without exposing secrets or personal data.

## Published release image (Coolify)

The release workflow builds and publishes `ghcr.io/hassankhan606/gun-crm` after a release is created. The `docker-compose-coolify.yml` file pulls that image and supports pinning a release with `GUN_CRM_VERSION` (for example, `v1.10.1`). Before using this deployment mode, publish the first release and confirm that the GitHub Container Registry package is public, or configure registry credentials in your hosting platform. A private package cannot be pulled anonymously.

For an initial trial before a release image exists, use the root `docker-compose.yml` build-from-source setup instead.

## Docker Compose

The repository includes Docker Compose files for different purposes. Inspect the selected file before starting it and understand which ports and volumes it exposes.

For a local trial:

```bash
cp .env.docker .env
# Edit .env and replace the sample values.
docker compose up -d
docker compose ps
docker compose logs -f
```

To stop services:

```bash
docker compose down
```

Do not add `-v` to the down command unless you intentionally want to remove the associated named volumes and understand that this can delete persistent data.

## Production checklist

1. Deploy from a reviewed, tagged commit rather than an unreviewed working tree.
2. Store secrets in the hosting platform's secret manager.
3. Use managed PostgreSQL or a properly secured, maintained database service.
4. Use HTTPS and configure trusted host/origin settings.
5. Keep database and storage services private.
6. Configure email and test delivery to an address you control.
7. Confirm upload/download behavior with the chosen object storage.
8. Configure health checks, monitoring, and alerting.
9. Verify backups and perform a restore test before storing important customer data.
10. Apply updates through a documented maintenance process.

## Upgrades

Before upgrading:

- Read the changelog and migration notes.
- Take and verify a backup.
- Review database migrations.
- Test the update in a staging environment.
- Confirm that persistent volumes and encryption keys remain available.
- Monitor application and database logs after deployment.

## Rollback

A code rollback does not necessarily reverse database migrations. Before rolling back, review the migrations introduced by the release and the project's documented migration behavior. Restore a database backup only under a deliberate recovery plan; restoring can discard writes made after the backup.
