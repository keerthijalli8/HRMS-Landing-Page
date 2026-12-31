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

Request management requires `ADMIN_API_KEY` and a bearer token. `GET /api/v1/requests` supports `type`, `status`, `limit` (1–100), and `offset` query parameters. `PATCH /api/v1/requests/:id` accepts `APPROVED` or `REJECTED` for a pending demo request; a demo review can be recorded only once. Demo submissions collect full name, work email, mobile number, company name, designation, employee count, and country, and start at `PENDING`. Trial statuses remain `Pending Setup`, `Setup`, and `Rejected`.

This landing-page API handles demo-request intake and review only. It does not implement company registration, secure registration links, document verification/storage, registration audit records, tenant provisioning, or gated demo access. An approved demo request must not be treated as demo access. Those steps require the HRMS backend and database workflow described in the implementation report.

Each accepted request also adds a customer confirmation to the PostgreSQL outbox. Demo confirmations, trial confirmations, and optional internal alerts have branded HTML and plain-text templates. Dynamic values are HTML-escaped. When `LEAD_NOTIFY_EMAIL` is set, an internal alert is queued too. `EMAIL_PROVIDER_MODULE` selects an adapter module exporting `createEmailProvider({ env })`; the default is `./server/emailProvider.mjs`, a provider-independent SMTP adapter. It reads `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_REQUIRE_TLS`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`. If required settings are missing, the worker logs that messages remain queued and does not claim them or consume an attempt. Put credentials in the deployment secret store or local ignored `.env`, never in Git.

Run `npm run send-notifications` as a long-running worker process. It polls every `NOTIFICATION_POLL_INTERVAL_MS` milliseconds (default 30000). `npm run send-notifications -- --once` processes one batch and exits. Failed messages are retried after 1, 5, and 15 minutes: one initial attempt plus up to three retries. After attempt four, the outbox row is marked failed. Claims use a transaction and `FOR UPDATE SKIP LOCKED`; a five-minute claim lease makes jobs eligible again after a worker crash. Keep the worker running as a separate managed service beside the API (for example, a service manager or container process with automatic restart on failure). Do not run it as a one-off deployment command. SMTP is generic; configure the approved provider’s SMTP settings before starting the worker.

## Deployment

1. Build the static site with the production values present in `.env` (at minimum `VITE_HRMS_APP_URL`; set `VITE_API_BASE_URL` only when the API has a separate public origin):

   ```bash
   npm ci
   npm run typecheck
   npm run build
   ```

2. Publish the generated `dist/` directory on a static host. Configure the host to serve `index.html` as the SPA fallback for application paths such as `/solutions/...`, while serving existing static assets normally.
3. Deploy the whole `server/` folder and run its entry point through `npm run api` (or `node server/index.mjs` from the project root). Route `/api/*` from the public site/API host to that service without rewriting the API paths. Keep the API service private behind the reverse proxy when possible. When it is cross-origin, set `CORS_ORIGIN` to the exact public site origin and set `VITE_API_BASE_URL` at build time.
4. Set `DATABASE_URL` for PostgreSQL and keep the database persistent and backed up. Set `ADMIN_API_KEY` to a generated secret for request management. Set `LEAD_NOTIFY_EMAIL` when internal lead notifications need a recipient. Run `npm run send-notifications` as a separate managed worker after the approved SMTP settings are present.
5. Leave `TRUST_PROXY=false` unless the service is behind a trusted reverse proxy that overwrites `X-Real-IP`; only then set `TRUST_PROXY=true`. This keeps the request rate limit keyed to the verified client IP.

Email confirmation and internal alert messages are queued in PostgreSQL with each lead. Actual delivery still needs the approved provider’s SMTP values and `LEAD_NOTIFY_EMAIL` if internal alerts are desired.

## Scripts

- `npm run dev` — Start local Vite dev server on port `5175`
- `npm test` — Run backend API tests with Node's built-in test runner
- `npm run migrate:requests` — Import legacy `data/requests.jsonl` leads into PostgreSQL without deleting the source
- `npm run send-notifications` — Deliver queued messages through the configured provider adapter
- `npm run typecheck` — Run TypeScript strict type-checking
- `npm run build` — Type-check and build production bundle to `dist/`
- `npm run preview` — Preview production build locally on port `5175`

The PostgreSQL + mock SMTP integration test is skipped unless `TEST_DATABASE_URL` points to an isolated test database. It creates and drops a uniquely named schema and never contacts a real SMTP service.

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
