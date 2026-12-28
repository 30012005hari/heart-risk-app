# heart-risk-app — Heart Risk Prediction Web App

Full-stack web application predicting heart disease risk probability from **13 standard clinical inputs** using a **Flask + scikit-learn (`joblib`)** backend API and a **React 18 + Vite 5 + Axios** frontend.

## Architecture
- **`backend/`**
  - `app.py` — Flask API with CORS enabled exposing `POST /predict`.
  - `model/heart_model.pkl` — Pre-trained serialized ML model loaded via `joblib`.
  - `requirements.txt` — `flask`, `flask-cors`, `joblib`, `scikit-learn`.
- **`frontend/`**
  - React 18, Vite 5, Axios (`package.json`, `src/App.tsx`, `src/App.jsx`, `components/`, `lib/`).
- **`heart_risk/`** — Additional project module directory.

## API Reference (`POST /predict`)
Accepts JSON with the 13 clinical features:
```json
{
  "age": 54, "sex": 1, "cp": 0, "trestbps": 130, "chol": 240,
  "fbs": 0, "restecg": 1, "thalach": 150, "exang": 0,
  "oldpeak": 1.2, "slope": 2, "ca": 0, "thal": 2
}
```
Returns predicted probability percentage (`model.predict_proba([input_data])[0][1] * 100`).

## How to Run Locally

### 1. Start the Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```

> Note: A root `.gitignore` is included to prevent committing future `node_modules/`, `.venv/`, `.env`, or build outputs.