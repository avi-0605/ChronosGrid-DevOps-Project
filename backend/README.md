# ChronosGrid — Backend API

Production-ready Node.js / Express REST API for the ChronosGrid Financial
Operations Dashboard.

## Stack
- Express 4
- PostgreSQL via `pg` (connection pool)
- `cors`, `express.json()`, `morgan` logging, custom error handler
- `dotenv` for config, `nodemon` for dev
- Graceful shutdown on `SIGTERM` / `SIGINT` (Kubernetes-friendly)

## Run locally
```bash
cd backend
cp .env.example .env      # adjust DB credentials if needed
npm install
npm start                 # or: npm run dev  (nodemon)
```
Server listens on **http://localhost:5000**.

> The API **degrades gracefully**: if PostgreSQL is unreachable or empty, every
> read endpoint returns generated mock data, so the server is fully usable
> without a database. To use real persistence, run the seed script below.

## Seed the database
```bash
createdb chronosgrid                       # if it doesn't exist
npm run seed                               # applies schema.sql + inserts mock data
```

## Endpoints
| Method | Path                   | Description |
|--------|------------------------|-------------|
| GET    | `/api/health`          | `{ status, uptime, timestamp, ... }` |
| GET    | `/api/transactions`    | 20 most recent transactions |
| POST   | `/api/transactions`    | Create a transaction `{ amount, source, destination, currency }` |
| GET    | `/api/system-status`   | Status of 6 core services |
| GET    | `/api/alerts`          | Risk alerts (HIGH/MEDIUM/LOW) |
| GET    | `/api/liquidity`       | Liquidity % per market |
| GET    | `/api/metrics`         | KPI metrics |

## Environment variables
See [.env.example](.env.example): `PORT`, `DB_HOST`, `DB_PORT`, `DB_NAME`,
`DB_USER`, `DB_PASSWORD`, `CORS_ORIGIN`.

## Example
```bash
curl http://localhost:5000/api/health
curl -X POST http://localhost:5000/api/transactions \
  -H 'Content-Type: application/json' \
  -d '{"amount": 50000, "source": "HSBC", "destination": "Citibank", "currency": "USD"}'
```
