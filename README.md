<div align="center">

# 🎯 Gun CRM

**A self-hostable, open-source CRM built for teams that want full control of their data.**

Maintained by [Hassan Khan](https://github.com/hassankhan606)

[![Node.js](https://img.shields.io/badge/Node.js-22.12%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-10%2B-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Quick Start](#-quick-start) · [Docker](#-docker-quick-start) · [Docs](#-documentation) · [Contributing](CONTRIBUTING.md)

</div>

---

> [!IMPORTANT]
> **Project provenance**
> Gun CRM is a customized and rebranded fork of the upstream **NextCRM** codebase. It is **not** presented as a CRM written from scratch by Hassan Khan. Upstream copyright notices, the original MIT license, and existing third-party notices are retained. The maintainer is responsible for the Gun CRM branding and the modifications specific to this distribution.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Requirements](#-requirements)
- [Quick Start](#-quick-start)
- [Docker Quick Start](#-docker-quick-start)
- [Useful Commands](#-useful-commands)
- [Documentation](#-documentation)
- [Project Status](#-project-status)
- [License & Acknowledgements](#-license--acknowledgements)
- [Maintainer](#-maintainer)

---

## ✨ Features

The inherited codebase includes functionality and integrations for:

| Area | Capabilities |
| --- | --- |
| **CRM** | Customer, contact, lead, and opportunity workflows |
| **Sales** | Activity tracking, pipeline management, forecasting |
| **Projects** | Projects, tasks, and team collaboration |
| **Finance** | Invoices, credit notes, and document management |
| **Comms** | Email, campaigns, and notifications |
| **Insights** | Reports, dashboards, and administration |
| **Extensibility** | AI and plugin integrations |

> **Note:** The exact feature set depends on configuration and the state of the upstream code. Optional integrations require their own accounts, credentials, and service configuration.

---

## 🛠 Tech Stack

- **Framework:** Next.js, React, TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **UI:** Tailwind CSS + shadcn/ui
- **Jobs:** Inngest for background processing
- **Storage:** S3-compatible object storage
- **Integrations:** Optional email, AI, OAuth, and enrichment services

---

## 📦 Requirements

For local development:

| Requirement | Version |
| --- | --- |
| Node.js | **22.12 or newer** |
| pnpm | **10 or newer** (pinned in `package.json`) |
| Docker + Docker Compose | For the local PostgreSQL service |

---

## 🚀 Quick Start

### 1. Clone and install

```bash
git clone https://github.com/hassankhan606/gun-crm.git
cd gun-crm

corepack enable
pnpm install
2. Configure environment
bash
cp .env.example .env
# Open .env and set the values required for your local setup.
3. Start the database and run the app
bash
pnpm db:up        # Start local PostgreSQL
pnpm db:migrate   # Apply migrations
pnpm dev          # Start the dev server
Then open http://localhost:3000.

[!WARNING]
The exact database and environment requirements may change as the codebase evolves. Read Environment configuration before configuring integrations or a deployed instance.

Never commit a real .env file, API key, access token, password, or production credential.

🐳 Docker Quick Start
A Docker Compose setup is included. Review docker-compose.yml and .env.docker first, and replace all placeholder/default credentials with strong, unique values for any network-accessible deployment.

bash
cp .env.docker .env
# Edit .env before starting. Set a real ADMIN_EMAIL and strong credentials.

docker compose up -d
docker compose ps
Open http://localhost:3000 once the application is healthy.

For production, also configure:

A real domain and HTTPS

Email delivery

Persistent storage

Backups

Secure secrets

See Deployment and operations for guidance.

⚡ Useful Commands
Command	Purpose
pnpm dev	Start the Next.js development server
pnpm build	Generate Prisma client, apply migrations, and build
pnpm start	Start the production server
pnpm lint	Run ESLint
pnpm test	Run Jest tests
pnpm test:e2e	Run Playwright end-to-end tests
pnpm i18n:check	Check locale files
pnpm db:up	Start the local PostgreSQL service
pnpm db:down	Stop the local PostgreSQL service
pnpm db:migrate	Apply migrations to the guarded local database
pnpm db:seed	Seed demo data when configured
Some commands require Docker, a configured database, browser dependencies, or external service credentials. Check the scripts in package.json for the authoritative command definitions.

📚 Documentation
Document	Description
Environment configuration	Local settings, integrations, and secret handling
Deployment and operations	Pre-deployment checks and deployment guidance
Backup and recovery	Database and file-storage backup planning
Architecture overview	High-level project layout and request flow
Troubleshooting	Common setup and runtime issues
Release checklist	Checks before publishing a release
Contributing	Contribution workflow
Security policy	Responsible vulnerability reporting
Code of Conduct	Community expectations
📌 Project Status
This repository is a maintained fork. The existence of a script or test suite does not mean every feature, integration, or deployment target has been verified. Check the GitHub Actions results and run the relevant tests in an environment configured for the feature before relying on it in production.

📄 License & Acknowledgements
This project retains the upstream MIT license and its original copyright notice. See LICENSE for the complete terms.

Third-party packages and integrations remain subject to their own licenses and terms. Please retain upstream attribution when redistributing this project.

👤 Maintainer
Hassan Khan

📧 Email: hafizhassandevelopment@gmail.com

🐙 GitHub: @hassankhan606

