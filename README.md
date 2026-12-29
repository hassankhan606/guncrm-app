<div align="center">

<img src="docs/screenshots/banner.png" alt="Gun CRM Banner" width="100%" />

# 🎯 Gun CRM

### The self-hostable, open-source CRM that puts your data first.

A modern, customizable fork of NextCRM — built for teams that want full control over their customer relationships, pipeline, invoices, and communications.

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-nextcrm.app-6366f1?style=for-the-badge&logo=vercel&logoColor=white)](https://www.nextcrm.app)
[![GitHub](https://img.shields.io/badge/GitHub-hassankhan606-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hassankhan606)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)

<br/>

[![Node.js](https://img.shields.io/badge/Node.js-22.12%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-10%2B-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

<br/>

[**🚀 Try the Live Demo**](https://www.nextcrm.app) · [**⚡ Quick Start**](#-quick-start) · [**🐳 Docker**](#-docker-quick-start) · [**📚 Docs**](#-documentation) · [**🤝 Contribute**](CONTRIBUTING.md)

</div>

---

> [!IMPORTANT]
> **Project provenance**
>
> Gun CRM is a customized and rebranded fork of the upstream **NextCRM** codebase. It is **not** presented as a CRM written from scratch by Hassan Khan. Upstream copyright notices, the original MIT license, and existing third-party notices are retained. The maintainer is responsible for the Gun CRM branding and the modifications specific to this distribution.

---

## 📖 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🛠 Tech Stack](#-tech-stack)
- [📦 Requirements](#-requirements)
- [🚀 Quick Start](#-quick-start)
- [🐳 Docker Quick Start](#-docker-quick-start)
- [⚡ Useful Commands](#-useful-commands)
- [📚 Documentation](#-documentation)
- [📌 Project Status](#-project-status)
- [📄 License & Acknowledgements](#-license--acknowledgements)
- [👤 Maintainer](#-maintainer)

---

## ✨ Features

Gun CRM brings together everything a modern sales and customer team needs — from first contact to closed deal to paid invoice.

<table>
<tr>
<td width="50%" valign="top">

### 👥 CRM Core
- Accounts, contacts, and leads
- Opportunities & deal pipelines
- Activity and interaction tracking
- Archived records with restore

</td>
<td width="50%" valign="top">

### 💼 Sales & Pipeline
- Drag-and-drop opportunity board
- Won/lost stage management
- Sales forecasting by close month
- Stage probability settings

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧾 Invoices & Finance
- Invoice issuing and numbering
- Recurring invoices
- Credit notes and payment tracking
- UBL & ISDOC export
- Receivables aging by currency

</td>
<td width="50%" valign="top">

### 📅 Calendar & Email
- Google Calendar sync
- Meeting management
- Email accounts and campaigns
- Notification preferences

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📊 Reports & Analytics
- Custom report builder
- Dashboards and charts
- Annual revenue tracking
- Export to CSV

</td>
<td width="50%" valign="top">

### 🔌 Extensibility
- AI integrations
- Plugin system (SDK 0.2.x)
- ERP connectors
- MCP tools support

</td>
</tr>
</table>

> **Note:** The exact feature set depends on configuration and the state of the upstream code. Optional integrations require their own accounts, credentials, and service configuration.

---

## 📸 Screenshots

<div align="center">

### 🏠 A look inside Gun CRM

</div>

<table>
<tr>
<td width="50%" align="center" valign="top">
<img src="docs/screenshots/dashboard.png" alt="Gun CRM Dashboard" width="100%" />
<br/>
<b>📊 Dashboard</b>
<br/>
<sub>Overview of your pipeline, revenue, and recent activity.</sub>
</td>
<td width="50%" align="center" valign="top">
<img src="docs/screenshots/crm.png" alt="Gun CRM Contacts" width="100%" />
<br/>
<b>👥 CRM & Contacts</b>
<br/>
<sub>Manage accounts, contacts, and leads in one place.</sub>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<img src="docs/screenshots/pipeline.png" alt="Gun CRM Pipeline" width="100%" />
<br/>
<b>💼 Pipeline Board</b>
<br/>
<sub>Drag-and-drop opportunities across sales stages.</sub>
</td>
<td width="50%" align="center" valign="top">
<img src="docs/screenshots/invoices.png" alt="Gun CRM Invoices" width="100%" />
<br/>
<b>🧾 Invoices</b>
<br/>
<sub>Issue, track, and export invoices with full accounting support.</sub>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<img src="docs/screenshots/reports.png" alt="Gun CRM Reports" width="100%" />
<br/>
<b>📈 Reports</b>
<br/>
<sub>Visualize revenue, pipeline, and team performance.</sub>
</td>
<td width="50%" align="center" valign="top">
<img src="docs/screenshots/i18n.png" alt="Gun CRM i18n" width="100%" />
<br/>
<b>🌍 Multilingual Support</b>
<br/>
<sub>English, Czech, German, Hungarian, Swedish, Arabic, and more.</sub>
</td>
</tr>
</table>

<div align="center">

### 🚀 [Try it live → nextcrm.app](https://www.nextcrm.app)

</div>

---

## 🛠 Tech Stack

<div align="center">

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 15 · React 19 · TypeScript 5 |
| **Database** | PostgreSQL 16 · Prisma ORM |
| **UI** | Tailwind CSS 4 · shadcn/ui · Radix |
| **Jobs** | Inngest |
| **Storage** | S3-compatible object storage |
| **Auth** | NextAuth.js |
| **i18n** | next-intl (7+ locales) |
| **Testing** | Jest · Playwright |

</div>

---

## 📦 Requirements

For local development:

| Requirement | Version | Notes |
| --- | --- | --- |
| **Node.js** | 22.12 or newer | LTS recommended |
| **pnpm** | 10 or newer | Pinned in `package.json` |
| **Docker + Compose** | Latest | For the local PostgreSQL service |

---

## 🚀 Quick Start

Get Gun CRM running locally in under 5 minutes.

### 1️⃣ Clone & install

```bash
git clone https://github.com/hassankhan606/gun-crm.git
cd gun-crm

corepack enable
pnpm install
2️⃣ Configure environment
bash
cp .env.example .env
# Open .env and fill in the required values
3️⃣ Start database & run the app
bash
pnpm db:up        # Start local PostgreSQL
pnpm db:migrate   # Apply migrations
pnpm dev          # Start the dev server
4️⃣ Open the app
Visit http://localhost:3000 🎉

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

🌐 A real domain and HTTPS

📧 Email delivery

💾 Persistent storage

🗄️ Database backups

🔐 Secure secrets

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

<div align="center">
⭐ If Gun CRM helps you, please consider starring the repo!

https://img.shields.io/github/stars/hassankhan606/gun-crm?style=social
https://img.shields.io/github/forks/hassankhan606/gun-crm?style=social

</div>
📄 License & Acknowledgements
This project retains the upstream MIT license and its original copyright notice. See LICENSE for the complete terms.

Third-party packages and integrations remain subject to their own licenses and terms. Please retain upstream attribution when redistributing this project.

👤 Maintainer
<div align="center">
Hassan Khan

https://img.shields.io/badge/Email-hafizhassandevelopment@gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white
https://img.shields.io/badge/GitHub-hassankhan606-181717?style=flat-square&logo=github&logoColor=white

</div>
<div align="center">
⬆ Back to top

<sub>Built with ❤️ by Hassan Khan · Powered by Next.js & the open-source community</sub>

</div>