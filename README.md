# PRASADIKA AI Website

Company website for PRASADIKA AI, built with a React frontend and FastAPI backend.

## Project Structure

- `frontend/` - React app
- `backend/` - FastAPI API server
- `tests/` - backend test package
- `memory/` - product notes and requirements

## Frontend

```bash
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000`.

## Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python -m uvicorn server:app --reload
```

Set `MONGO_URL` and `DB_NAME` in `backend/.env` before starting the API.

## Environment

Do not commit real `.env`, credential, token, or private key files. Use `.env.example` files for safe placeholders only.
