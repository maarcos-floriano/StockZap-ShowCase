# StockZap AI Showcase Architecture

This public repository demonstrates the product interface and SaaS structure without exposing private backend code, credentials or production workflows.

## Public Surface

- React + Vite dashboard.
- Mocked API layer in `src/services/api.ts`.
- Operational pages for products, movements, alerts, orders, recurring stock, users, billing and admin.
- Documentation explaining the intended architecture.
- Safe `.env.example`.

## Private Production Surface

The private production repository contains implementation details that are intentionally omitted here:

- Node.js/Express backend internals.
- Prisma models and migrations.
- PostgreSQL connection details.
- Payment webhook implementation.
- WhatsApp provider credentials.
- n8n workflow credentials.
- AI tool prompts and private operational logic.

## Intended Production Flow

```mermaid
flowchart LR
  A["WhatsApp message"] --> B["WhatsApp API / WAHA"]
  B --> C["n8n workflow"]
  C --> D["AI agent"]
  D --> E["StockZap API tools"]
  E --> F["PostgreSQL"]
  F --> E
  E --> C
  C --> B
  B --> A
```

## Data Safety

The showcase uses in-memory mock data. Refreshing the browser resets the demo state. No external API is called.

## SaaS Modules

- Dashboard: operational health and live metrics.
- Products: catalog, import, export and stock visibility.
- Movements: manual entry/exit with negative stock prevention.
- Alerts: low stock and out-of-stock handling.
- Orders: supplier/customer operational requests.
- Recurrences: monthly stock replenishment simulation.
- Users: tenant team access management.
- Billing: plans, AI message usage and SaaS limits.
- Admin: platform-level tenant and support view.
