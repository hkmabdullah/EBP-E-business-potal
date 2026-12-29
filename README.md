# EBP — E-Business Portal

**Build Anything. Manage Everything. Grow Anywhere.**

EBP is an all-in-one workspace concept for people and teams running digital businesses. This repository contains the interactive product preview, not a production-ready service.

## Live development site

Open EBP at: https://ebp-platform.pages.dev

The site is hosted as a separate Cloudflare Pages project and tracks the `preview/ebp-platform` branch. Commits pushed to that branch trigger a new deployment automatically. The stable URL remains the same; allow the deployment to finish after each change before refreshing.

## Preview contents

The current preview is a responsive React + Vite dashboard with:
- Overview dashboard, sample KPIs, revenue chart, setup checklist and activity feed.
- Clickable navigation for Websites & Apps, Business Manager, Marketing Hub, AI Studio, Expert Marketplace, Learning & Projects, Integrations, Analytics, Team & Permissions, Billing and Settings.
- Responsive desktop/mobile navigation and sample interaction states.
- Sample data only. No live accounts, payments, publishing, AI calls or external integrations are connected.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Development branch

Active development branch: `preview/ebp-platform`

All work stays on this branch. Do not merge to `main` or connect production services until the owner has reviewed and approved the consolidated application.

## Product direction

EBP brings together:
1. Website and application builder, hosting and connected-site management.
2. Business operations: CRM, orders, inventory, suppliers, invoices, expenses and profit/loss.
3. Marketing: social planning, publishing workflows, ads, SEO/GEO/AEO, email and WhatsApp.
4. AI tools and human professional services.
5. Courses, skills development, projects and freelancer workflows.
6. Integrations, analytics, subscriptions, team roles and platform administration.

See [the feature map](docs/EBP-FEATURE-MAP.md) for how the Dawakhana V12.2 reference has been evaluated for reusable EBP concepts.

## Important implementation boundaries

- The UI currently uses demonstration content. Do not treat sample metrics or activity as real business data.
- Platform integrations must use official APIs, user consent, scoped permissions and server-side secret storage.
- Tenant isolation, role-based access, audit logs, data export/deletion and secure backups are foundational requirements.
- Sensitive clinic/patient information from the Dawakhana reference is not part of EBP's default general-business workspace. Any future vertical-specific health module needs a separate privacy, security and compliance design.
- Subscription prices, quotas, payment providers and plan limits are not finalised.
