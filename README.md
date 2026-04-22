# BridgeLabz — Multi-Environment Enterprise Deployment (Practice)

This workspace contains a minimal Node.js service and deployment assets to satisfy the deliverables for:

- **Practice Problem 1**: Dev/Staging on Heroku, Production on IIS (on-prem)
- **Practice Problem 2**: Peak-season scaling strategy assets (docs + code modules)

## Service

- Start: `npm start`
- Dev: `npm run dev`

### Endpoints

- `GET /` basic info
- `POST /transactions` example transaction endpoint
- `GET /healthz` liveness
- `GET /readyz` readiness (Mongo ping)
- `GET /metrics` Prometheus metrics
- `GET /dashboard` simple in-app dashboard
- `GET /status` JSON summary (used by `/dashboard`)

## Configuration

Configuration is environment-variable driven and validated on startup.

Templates:

- `.env.development`
- `.env.staging`
- `.env.production`

Required vars:

- `NODE_ENV` = `development|staging|production`
- `MONGODB_URI` (environment-specific Atlas cluster)
- `MONGODB_DB` (environment-specific DB name)

## Practice 1 Deliverables (where to find)

- IIS configuration: [web.config](web.config)
- Heroku configuration: [Procfile](Procfile), [app.json](app.json)
- Env config files: `.env.*`
- DB manager: [src/db/mongo.js](src/db/mongo.js)
- Health endpoints: [src/routes/health.js](src/routes/health.js)
- Metrics + dashboard: [src/routes/metrics.js](src/routes/metrics.js), [src/routes/dashboard.js](src/routes/dashboard.js)
- Deployment scripts: [scripts/](scripts/)
- Rollback docs: [docs/practice1-rollback.md](docs/practice1-rollback.md)
- Incident plan: [docs/practice1-incident-response.md](docs/practice1-incident-response.md)
- Monitoring notes + Grafana dashboard: [docs/practice1-monitoring.md](docs/practice1-monitoring.md), [monitoring/grafana-dashboard.json](monitoring/grafana-dashboard.json)
- Backup notes: [docs/practice1-backups.md](docs/practice1-backups.md)

## Deployments

### Development (Heroku)

- `./scripts/deploy-dev.ps1 -HerokuApp <dev-app-name>`

### Staging (Heroku, requires approval id)

- `./scripts/deploy-staging.ps1 -HerokuApp <staging-app-name> -ApprovalId CR-12345`

### Production (IIS, requires QA sign-off and maintenance window)

- `./scripts/deploy-prod-iis.ps1 -DeployRoot "D:\\apps\\tx-system" -QaSignoffId QA-9876`

For practice runs outside the weekend 02:00–06:00 window:

- `./scripts/deploy-prod-iis.ps1 -DeployRoot "D:\\apps\\tx-system" -QaSignoffId QA-9876 -Force`

## Automated Health Checks (every 5 minutes)

Run:

- `node scripts/healthcheck.js`

Schedule using:

- Heroku Scheduler (dev/staging) or
- Windows Task Scheduler / cron (prod)

Environment variables:

- `HEALTHCHECK_BASE_URL` (e.g. `https://<app>.herokuapp.com`)
- Optional `ALERT_WEBHOOK_URL`

## Load Testing (Practice 2)

- Smoke test: `npm run loadtest:k6:smoke`
- Peak templates: [loadtests/peak-100k.js](loadtests/peak-100k.js), [loadtests/peak-500k.js](loadtests/peak-500k.js)

## Notes

- The `.env.*` files contain **placeholder** credentials. Replace with real secrets in your deployment platform.
- Environment isolation is enforced operationally by using separate MongoDB Atlas clusters/projects/users per environment.
