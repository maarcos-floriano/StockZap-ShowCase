# StockZap AI

![StockZap AI dashboard preview](docs/screenshots/dashboard-preview.svg)

StockZap AI is a SaaS platform for operational automation integrated with WhatsApp, created to help companies control inventory, register movements and automate processes using natural language and intelligent workflows.

The platform combines:

- web dashboard
- operational automations
- WhatsApp integration
- applied AI
- intelligent workflows
- APIs
- real-time operational management

This repository is a public showcase. It presents the product experience, frontend structure, dashboard, mocked APIs and documentation without exposing the private production backend, credentials, payment webhooks or AI internals.

## Demo

```bash
npm install
npm run dev
```

Then open the local Vite URL.

Demo logins:

- Client dashboard: `demo@stockzap.ai`
- Platform admin: `admin@stockzap.ai`

Any password works in the showcase because authentication is mocked in the browser.

## What Is Public Here

- React dashboard
- SaaS interface structure
- components
- mocked API layer
- product documentation
- architecture overview
- demo workflows and operational screens

## What Stays Private

- production backend implementation
- real database schema and migrations
- real AI prompts/tools
- payment webhook logic
- WhatsApp credentials
- n8n secrets
- production `.env`
- customer data

## Product Modules

- Dashboard with operational metrics
- Product catalog
- Stock movements
- Alerts
- Orders
- Recurring stock replenishment
- WhatsApp conversation view
- User access management
- Billing and plan usage
- Platform admin view

## Technology Stack

The production platform is designed around:

- React
- Node.js
- PostgreSQL
- Supabase
- OpenAI API
- n8n
- WhatsApp API

This public showcase runs as a standalone React + Vite app with mocked APIs.

## Architecture

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

High-level production flow:

```mermaid
flowchart LR
  A["WhatsApp"] --> B["WhatsApp API"]
  B --> C["n8n"]
  C --> D["AI agent"]
  D --> E["StockZap API"]
  E --> F["PostgreSQL"]
  F --> E
  E --> C
  C --> B
```

## Environment

Copy `.env.example` if you want to customize local demo flags. No real credentials are required.

```bash
cp .env.example .env
```

## License

This public showcase is provided for demonstration and portfolio purposes. Production code and commercial implementation remain private.
