# Environment configuration

Gun CRM uses environment variables for database connectivity, authentication, email delivery, storage, and optional integrations.

## Start safely

1. Copy `.env.example` to `.env` for local development, or `.env.docker` to `.env` when using the root Docker Compose configuration.
2. Read the comments in the selected example file.
3. Replace placeholder values before enabling the corresponding feature.
4. Keep `.env` local. It is ignored by Git; do not force-add it.
5. Use your deployment platform's secret manager for production credentials where possible.

Do not paste secrets into GitHub issues, pull requests, screenshots, logs, or chat messages.

## Core configuration

| Variable | Purpose | Guidance |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL connection string | Required for Prisma/database operations. Use the local development URL only for local work. |
| `BETTER_AUTH_SECRET` | Authentication signing/encryption secret | Generate a strong random value. Keep stable after deployment. |
| `BETTER_AUTH_URL` | Public application URL used by authentication | Set to the correct origin for the environment. |
| `NEXT_PUBLIC_APP_NAME` | Application display name | Defaults to `Gun CRM`. |
| `NEXT_PUBLIC_APP_URL` | Public app URL used by client-side features | Use the correct scheme and hostname. |
| `EMAIL_ENCRYPTION_KEY` | Encrypts stored mailbox credentials and API keys | Generate as described in `.env.example`; back it up securely and do not rotate casually. |
| `EMAIL_FROM` | Verified email sender | Must be accepted by the configured email provider. |

## Optional integrations

The example environment files document optional variables for services such as:

- Resend or SMTP email delivery
- Google OAuth and Google Calendar
- OpenAI and Anthropic
- Firecrawl
- MinIO or another S3-compatible object store
- Inngest
- E2B

Only configure integrations that you intend to use. Obtain credentials directly from the relevant provider and follow that provider's security recommendations.

## Generating secrets

For a random hexadecimal secret on a machine with OpenSSL:

```bash
openssl rand -hex 32
```

For a base64 secret:

```bash
openssl rand -base64 32
```

Use the format expected by the specific variable and application code. Generate separate values for separate purposes and environments.

## Secret-handling rules

- Never commit `.env`, `.env.local`, production environment dumps, private keys, or credential files.
- Do not put secret values in variables prefixed with `NEXT_PUBLIC_`; those values are exposed to browser code.
- Never reuse production secrets in development or tests.
- Restrict access to deployment secrets and rotate credentials if they may have been exposed.
- Back up encryption keys securely. Losing an encryption key can make previously encrypted values unreadable.
- Avoid changing long-lived authentication/encryption secrets without understanding the impact on existing sessions and stored data.

## Local database safety

The repository includes database guard scripts intended to prevent certain development database commands from running against a remote database. Do not bypass those guards. Verify `DATABASE_URL` before running migrations, resets, or seed scripts. A database reset can destroy data.

See `.env.example`, `.env.local.example`, `.env.docker`, and `package.json` for the current variable examples and commands. These files are the source of truth for the variables used by this codebase.
