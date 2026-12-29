# Troubleshooting

## Installation or package-manager errors

- Confirm Node.js is at least 22.12.
- Enable Corepack with `corepack enable`.
- Use the package-manager version declared in `package.json`.
- Run `pnpm install` from the repository root.
- If a lockfile conflict occurs, do not delete the lockfile casually; resolve the dependency change and commit the intentional lockfile update.

## Application cannot connect to PostgreSQL

- Check that the database container or service is running.
- Verify `DATABASE_URL` in `.env`.
- Confirm hostname, port, database name, username, password, and network access.
- For local Docker development, inspect `docker-compose.dev.yml` and run `pnpm db:up`.
- Check database logs with Docker Compose.
- Do not point local reset/seed commands at a production database.

## Prisma or migration errors

- Verify the database is reachable.
- Check that the intended migration files exist in `prisma/migrations`.
- Review the migration error before retrying.
- Back up important data before applying migrations.
- Do not manually edit migration history in a live database unless following a documented recovery procedure.

## Sign-in email does not arrive

- Check that the email provider is configured and credentials are valid.
- Confirm the sender address is verified with the provider.
- Check provider logs, spam folders, and application logs.
- Confirm the public application URL is correct.
- Never publish authentication codes or email-provider credentials in an issue.

## Uploads or file links fail

- Verify the object-storage endpoint, bucket, access key, and secret.
- Check whether the server endpoint and browser-facing public endpoint should differ.
- Confirm that the bucket exists and permissions allow the required operations.
- Check browser console and server logs, removing tokens and personal data before sharing diagnostics.

## Locale checks fail

Run:

```bash
pnpm i18n:check
```

Compare locale JSON structure and keys with the default locale, then correct the relevant translation file.

## Tests fail

- Run the failing test by itself to isolate the problem.
- Check whether it requires Docker, PostgreSQL, browser dependencies, or environment variables.
- Review `jest.config.ts` and `playwright.config.ts`.
- Avoid disabling a test just to make CI pass; document a genuine environment limitation instead.

## Still stuck?

Open a GitHub issue with the operating system, Node/pnpm versions, steps to reproduce, and sanitized error output. Never attach `.env` files, access tokens, private keys, customer records, or database dumps.
