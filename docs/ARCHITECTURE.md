# Architecture overview

This is a high-level orientation guide. The implementation in the repository is authoritative; use code search and the actual configuration when investigating a specific feature.

## Main building blocks

- **Web application:** Next.js and React provide the application UI and server-side routes.
- **Application logic:** TypeScript modules, server actions, and API routes implement workflows.
- **Database:** PostgreSQL stores persistent application data; Prisma provides schema and database access.
- **Background work:** Inngest is included for asynchronous jobs and event-driven processing.
- **File storage:** MinIO/S3-compatible storage is available for uploaded assets.
- **Integrations:** Optional email, AI, OAuth, enrichment, and plugin integrations are configured through environment variables and application settings.

## Repository map

| Path | Purpose |
| --- | --- |
| `app/` | Next.js application routes and pages |
| `components/` | Shared UI components |
| `actions/` | Server-side application actions |
| `lib/` | Shared services, helpers, and infrastructure code |
| `prisma/` | Prisma schema and database migrations |
| `locales/` | Translation dictionaries |
| `emails/` | React email templates |
| `public/` | Static assets |
| `scripts/` | Maintenance, validation, and migration scripts |
| `tests/`, `__tests__/` | Automated tests |
| `docs/` | Project and operational documentation |
| `.github/` | GitHub workflows and contribution templates |

## Typical request path

A user interacts with a page or component in the web application. The application invokes the relevant server-side action or route, validates and processes the request, and accesses persistent data through the database layer. Work that should run asynchronously may be delegated to a background job. Features involving files or external providers use their configured integration.

This is a conceptual map only; individual features may follow different paths and have additional authorization, validation, or service layers.

## Where to start when changing code

1. Find the route or UI component for the feature.
2. Trace the action/API handler it invokes.
3. Check authorization and validation before changing data access.
4. Inspect the Prisma schema and migrations for database changes.
5. Add or update tests for expected behavior and failure cases.
6. Update translations and documentation when user-visible behavior changes.
