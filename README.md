# AURA - E-commerce Trust and Authenticity

AURA combines a web application with machine-learning services for product authenticity, review analysis, and seller trust scoring.

## Repository layout

- `frontend/` contains the Next.js application and its API routes.
- `models/` contains the Python model, analysis, deployment, and seller-scoring code.

## Frontend

From the repository root:

```powershell
cd frontend
npm ci
npm run dev
```

The frontend reads the server-only `MONGODB_URI` from the repository-root `.env` for local development. Set `MONGODB_URI` in the hosting provider's secret environment configuration when deployed. See [frontend/README.md](frontend/README.md) for frontend-specific details.

## Models and services

Install the Python dependencies from `models/requirements.txt` or the service-specific requirements file. Deployment and API setup details are in [models/README.md](models/README.md), [models/DEPLOYMENT_GUIDE.md](models/DEPLOYMENT_GUIDE.md), and [models/Deploy/README.md](models/Deploy/README.md).

Datasets, local checkpoints, and environment files are excluded from Git. Add the required model artifacts and configuration locally before running model inference or deployment workflows.
