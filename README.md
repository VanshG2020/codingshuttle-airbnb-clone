# Hotel Booking Demo

One deployment project: React/Vite + Java 21 Spring Boot + PostgreSQL. Nginx serves the frontend and proxies `/api/v1` to the Spring backend, so the browser uses one origin. This is an educational clone, not a real booking platform. Use fictional details only. Stripe is limited to test-mode credentials and disabled by default.

## Deploy on Render (free demo)

Push the contents of this directory (including `render.yaml`) to a private Git repository. In Render, create a Blueprint from that repository, review the two free resources, and apply. Both services are configured in Singapore; the database uses private networking and disallows external connections. Render generates the JWT secret and database credentials. The Docker service uses Render's public URL automatically. The free web instance can sleep and the free database expires after 30 days; do not store real customer information. Java memory is capped for the free instance, but its full build and startup still need to be tested. No payment credentials are required.

## Deploy on Railway

1. Create a Railway project, add a PostgreSQL database service named `Postgres`, and add an empty app service. Alternatively, put this folder in a private GitHub repository and connect the repository to the app service. Deploy from the repository root, not `frontend/` or `backend/`.
2. Set these variables on the **app service**, using Railway variable references (do not expose the database publicly):

| Variable | Value |
| --- | --- |
| PGHOST | `${{Postgres.PGHOST}}` |
| PGPORT | `${{Postgres.PGPORT}}` |
| PGDATABASE | `${{Postgres.PGDATABASE}}` |
| PGUSER | `${{Postgres.PGUSER}}` |
| PGPASSWORD | `${{Postgres.PGPASSWORD}}` |
| JWT_SECRET | A new cryptographically random string of at least 32 characters, set privately in Railway |
| COOKIE_SECURE | `true` (default in Docker) |

Generate the JWT secret locally with `openssl rand -hex 32` or Railway's secret generator, then enter it in the service Variables tab. Do not commit it. `FRONTEND_URL` defaults to HTTPS plus Railway's public domain. Optional Stripe test-mode variables: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`; webhook endpoint `/api/v1/webhook/payment`. Leave them unset for a no-payment demo. Do not use live Stripe credentials.

3. Deploy the root Dockerfile. If using Railway CLI, authenticate with `railway login`, run `railway link` in this extracted folder, select the correct project and service, then `railway up`. Railway can also deploy from a connected GitHub repository. Generate a public domain for the app service (not the database), using the app's `PORT` (default 8080). Health check: `/api/v1/health`.
4. Verify the frontend home page, API health, sign-up/sign-in/logout, and hotel search. A new database is empty: the archives contain no database dump or seeded hotel records. Signup creates guest accounts, not hotel managers. A trusted administrator must provision a manager and inventory for a populated demo.

## Local development

Install Java 21, Maven, Node 22 and PostgreSQL. Set `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, and a fresh `JWT_SECRET` privately in the backend environment. Create the database first. Run `mvn spring-boot:run` in `backend/`; run `npm install --legacy-peer-deps` and `npm run dev` in `frontend/`. Vite proxies API requests to localhost:8081. Local HTTP cookies default to non-Secure; Railway Docker uses Secure cookies.

## Changes and limits

Removed Git histories, IDE metadata, build outputs and hardcoded credentials from the packaged copy. Configured same-origin routing, environment-driven database/JWT settings, HTTPS cookies, logout, bounded token refresh, booking status URL, health check and demo labeling. Original source archives were not modified. Rotate any real credentials previously included in the source or its Git history. The uploaded frontend has no lockfile; Docker uses legacy peer-dependency resolution for its existing dependency versions. A complete dependency build and runtime tests must still be performed before treating this application as ready. Existing business logic, authorization, database migrations, and booking/payment workflows need a production security review. This package is not certified production-ready.
