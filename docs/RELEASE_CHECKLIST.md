# Release checklist

Use this checklist before tagging or publishing a Gun CRM release.

## Source and provenance

- [ ] Changes are committed and reviewed.
- [ ] Upstream attribution, license, and third-party notices are preserved.
- [ ] Changelog entries describe the actual changes.
- [ ] No credentials, private data, local dumps, or generated build artifacts are tracked.
- [ ] The release is based on a known commit.

## Quality

- [ ] `pnpm install --frozen-lockfile` succeeds.
- [ ] `pnpm i18n:check` succeeds.
- [ ] `pnpm lint` succeeds.
- [ ] `pnpm test` succeeds.
- [ ] Relevant end-to-end tests pass in a configured environment.
- [ ] Production build succeeds against a disposable/staging database.
- [ ] Database migrations have been reviewed.
- [ ] Critical flows have been smoke-tested.

## Operations

- [ ] Environment variables and secret names are documented.
- [ ] Backups are current and a restore has been tested.
- [ ] Deployment configuration uses strong secrets and private service networking.
- [ ] Email, storage, and other required integrations are tested.
- [ ] Monitoring and rollback steps are prepared.

## Publishing

- [ ] Update the project changelog.
- [ ] Create an annotated version tag.
- [ ] Publish release notes with known limitations.
- [ ] Verify the release archive and GitHub source view.
- [ ] Verify the `ghcr.io/hassankhan606/gun-crm` image was published and its package visibility matches the deployment plan.
- [ ] Do not claim tests or deployment checks that were not actually run.
