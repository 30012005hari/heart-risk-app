# heart-risk-app

Full-stack Heart Risk assessment web application.

## Structure
- **`frontend/`** — React 18 + Vite 5 + Axios web app (`package.json`, `src/`).
- **`backend/`** — Python API (`app.py`) and saved model folder (`model/`).
- **`heart_risk/`** — Core risk assessment modules.

## Run Frontend Locally
```bash
cd frontend
npm install
npm run dev
```

> Note: `frontend/node_modules/` was previously committed; a root `.gitignore` has been added for future commits.