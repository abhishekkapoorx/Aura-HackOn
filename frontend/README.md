# AURA Frontend

The AURA frontend is a Next.js application for customers, sellers, and trust stewards. It includes the product experience, seller dashboards, steward dashboards, and API routes used by the application.

## Requirements

- Node.js 20.19 or later
- npm
- MongoDB connection string

## Run locally

Set `MONGODB_URI` in the repository-root `.env` file. The MongoDB connection is loaded server-side; do not use a `NEXT_PUBLIC_` prefix.

From the repository root:

```powershell
cd frontend
npm ci
npm run dev
```

The database name is read from the URI. If the URI does not include one, the app uses `aura`; set `MONGODB_DB_NAME` to override it.

## Seed demo records

```powershell
npm run db:seed
```

This writes the sample sellers, products, and steward overview to MongoDB.

## Import existing DynamoDB records

The importer reads `MONGODB_URI` from the root `.env` and AWS credentials from the configured AWS credential chain or `models/.env`. It requires `AWS_REGION`; `DYNAMODB_TABLE_NAME` defaults to `ProjectAura_Hackathon`.

Run a read-only dry run first:

```powershell
npm run db:import
```

Write and validate the imported records only when ready:

```powershell
npm run db:import -- --apply
```

## Tests

```powershell
npm test
```

See the top-level [README](../README.md) for the combined repository layout and the `models/` documentation for model services.
