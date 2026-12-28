# Technomold HRMS — Landing Page

Standalone React + TypeScript + Vite + Tailwind CSS + Lucide marketing landing page for **Technomold HRMS**.

## Quick Start

```bash
npm ci
```

Then run `npm run api` and `npm run dev` in separate terminals.

Opens at **http://localhost:5175**.

## Environment Configuration

Copy `.env.example` to `.env` and set the values for your environment. Vite exposes only variables prefixed with `VITE_` to the browser. Production builds require `VITE_HRMS_APP_URL`; set it to the real HRMS application origin before building. `VITE_API_BASE_URL` can be empty when `/api` is routed through the same public origin, or set to the deployed API origin. `VITE_DEMO_VIDEO_URL` and `VITE_DEMO_VIDEO_POSTER_URL` are optional.

The Node API in `server/` loads the project-root `.env` when present and leaves environment variables supplied by the host untouched. `API_PORT` defaults to `5176`, `DATABASE_URL` is required, `ADMIN_API_KEY` protects request management, `CORS_ORIGIN` is the exact site origin when requests are cross-origin, and `TRUST_PROXY` defaults to `false`.

## Request API

The demo and trial forms submit to the included Node API. Set `DATABASE_URL` in `.env` to a PostgreSQL database, then run the API and Vite in separate terminals:

```bash
npm run api
npm run dev
```

The API listens on port `5176`; Vite proxies `/api` to it. On startup, the API creates the `customer_requests` and `notification_outbox` tables when needed. Demo and trial submissions are stored in PostgreSQL. The endpoints are `POST /api/v1/demo-requests`, `POST /api/v1/trial-requests`, and `GET /api/health`.

Existing leads in `data/requests.jsonl` remain untouched. To import them into PostgreSQL, set `DATABASE_URL` in `.env` and run:

```bash
npm run migrate:requests
```

The import is idempotent by request ID and leaves the source JSONL file in place.

Request management requires `ADMIN_API_KEY` and a bearer token. `GET /api/v1/requests` supports `type`, `status`, `limit` (1–100), and `offset` query parameters. `PATCH /api/v1/requests/:id` accepts a JSON body such as `{ "status": "Approved" }` for demos, or `Setup` for trials. Valid demo statuses are `Pending Approval`, `Approved`, and `Rejected`; valid trial statuses are `Pending Setup`, `Setup`, and `Rejected`.

Each accepted request also adds a customer confirmation to the PostgreSQL outbox. When `LEAD_NOTIFY_EMAIL` is set, it queues an internal alert too. The email provider has not been selected yet, so messages are queued and are not sent until `EMAIL_PROVIDER_MODULE` points to a provider adapter that exports `sendEmail({ to, subject, text })`. Run `npm run send-notifications` to process queued messages after configuring that adapter. Provider credentials and configuration belong in the environment used by that adapter.

## Deployment

1. Build the static site with the production values present in `.env` (at minimum `VITE_HRMS_APP_URL`; set `VITE_API_BASE_URL` only when the API has a separate public origin):

   ```bash
   npm ci
   npm run typecheck
   npm run build
   ```

2. Publish the generated `dist/` directory on a static host. Configure the host to serve `index.html` as the SPA fallback for application paths such as `/solutions/...`, while serving existing static assets normally.
3. Deploy the whole `server/` folder and run its entry point through `npm run api` (or `node server/index.mjs` from the project root). Route `/api/*` from the public site/API host to that service without rewriting the API paths. Keep the API service private behind the reverse proxy when possible. When it is cross-origin, set `CORS_ORIGIN` to the exact public site origin and set `VITE_API_BASE_URL` at build time.
4. Set `DATABASE_URL` for PostgreSQL and keep the database persistent and backed up. Set `ADMIN_API_KEY` to a generated secret for request management. Set `LEAD_NOTIFY_EMAIL` when internal lead notifications need a recipient. Set `EMAIL_PROVIDER_MODULE` after choosing and configuring an email provider adapter.
5. Leave `TRUST_PROXY=false` unless the service is behind a trusted reverse proxy that overwrites `X-Real-IP`; only then set `TRUST_PROXY=true`. This keeps the request rate limit keyed to the verified client IP.

Email confirmation and internal alert messages are queued in PostgreSQL with each lead. Delivery still needs the provider choice, provider credentials, and an internal alert recipient if desired.

## Scripts

- `npm run dev` — Start local Vite dev server on port `5175`
- `npm test` — Run backend API tests with Node's built-in test runner
- `npm run migrate:requests` — Import legacy `data/requests.jsonl` leads into PostgreSQL without deleting the source
- `npm run send-notifications` — Deliver queued messages through the configured provider adapter
- `npm run typecheck` — Run TypeScript strict type-checking
- `npm run build` — Type-check and build production bundle to `dist/`
- `npm run preview` — Preview production build locally on port `5175`

## Key Sections

- Sticky Navbar with `Features` / `Solutions` dropdowns, mobile drawer, and Light/Dark toggle
- Split Hero with inline email CTA and interactive tabbed live preview (**Clock In timer**, **Live Team**, **Leave Approvals**, **Payroll**)
- Trust strip with industries and core metrics
- Interactive 5-tab Feature Showcase & alternating Deep-Dive cards
- Interactive 6-Role Portal Explorer (`Organization Admin` through `Employee`)
- 3-step rollout flow, 9 platform modules grid & Legacy vs. Technomold comparison
- Pricing section aligned with seeded plans (`Starter`, `Professional`, `Enterprise`) and Monthly/Annual toggle
- Customer testimonials, FAQ accordion, CTA banner & multi-column footer
- Reusable `TrialModal` and `DemoModal` forms ready to wire to backend endpoints
