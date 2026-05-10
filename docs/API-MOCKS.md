# Mocked APIs

This showcase intentionally does not expose the real backend.

The file `src/services/api.ts` implements a browser-only mock API with the same frontend contract used by the product dashboard.

## Mocked Endpoints

- `POST /auth/login`
- `GET /auth/me`
- `GET /dashboard/summary`
- `GET /products`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`
- `GET /movements`
- `POST /movements`
- `GET /alerts`
- `POST /alerts/:id/resolve`
- `GET /orders`
- `POST /orders`
- `GET /conversations`
- `POST /conversations/simulate`
- `GET /recurrences`
- `POST /recurrences`
- `GET /users`
- `POST /users`
- `GET /billing/me`
- `GET /admin/overview`
- `GET /admin/tenants`
- `GET /admin/tickets`

## Demo Logins

Any password works because this is a local mock.

- Client dashboard: `demo@stockzap.ai`
- Platform admin: `admin@stockzap.ai`

## Production Notes

In production, all sensitive operations are handled by the private API with authentication, authorization, tenant isolation, webhook verification and rate limiting.
