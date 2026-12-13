# Dentia - Dental Clinic Website

A full-stack dental clinic website: a React frontend and a Django REST backend.

## Stack

- **Frontend** - React 19, Vite, React Router (`frontend/`)
- **Backend** - Django 6, Django REST Framework, SQLite (`backend/dental/`)

## Getting started

### Frontend

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
```

### Backend

```bash
cd backend/dental
python -m venv myenv && source myenv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # then fill in SECRET_KEY / DEBUG
python manage.py migrate
python manage.py runserver
```

The API runs at http://localhost:8000.

## Repository layout

```
frontend/        React app (pages, sections, components, styles)
backend/dental/  Django project (core app, API, seed migrations)
```

## Deploying to Render

The repo ships with a [`render.yaml`](render.yaml) Blueprint that creates:

- `dentia-backend` - Django API (Gunicorn + WhiteNoise)
- `dentia-frontend` - React static site (SPA rewrite to `index.html`)
- `dentia-db` - Render Postgres (the API also runs on SQLite locally)

Steps:

1. Push this repo to GitHub.
2. On Render: **New → Blueprint**, pick the repo, and apply `render.yaml`.
3. When prompted, fill in:
   - `CORS_ALLOWED_ORIGINS` (backend): the deployed frontend URL, e.g. `https://dentia-frontend.onrender.com`
   - `VITE_API_URL` (frontend): the deployed backend URL + `/api`, e.g. `https://dentia-backend.onrender.com/api`
4. Deploy. Migrations and static files are handled automatically.

Environment reference: [`backend/dental/.env.example`](backend/dental/.env.example) and
[`frontend/.env.example`](frontend/.env.example).

## Notes

- `.env` files, the local SQLite database and the Python virtualenv are not
  committed - see `backend/dental/.env.example`.
- `frontend/dist` is a build artifact and is not committed.

# dental
# dental
