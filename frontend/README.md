# AURA Frontend

The AURA frontend is a Next.js application for customers, sellers, and trust stewards. It includes the product experience, seller dashboards, steward dashboards, and API routes used by the application.

## Requirements

- Node.js 18 or later
- npm
- AWS and authentication configuration for the services enabled in the application

## Run locally

From the repository root:

```powershell
cd frontend
npm ci
npm run dev
```

Create `frontend/.env.local` with the environment variables required by the application before using AWS-backed features.

## Tests

```powershell
npm test
```

See the top-level [README](../README.md) for the combined repository layout and the `models/` documentation for model services.
