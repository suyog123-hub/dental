# Dentia - Dental Clinic Website
# live site - https://dental-lemon-psi.vercel.app/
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
   - `ADMIN_USERNAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` (backend): your Django admin login
4. Deploy. Migrations and static files are handled automatically.

## Viewing the data (Django admin)

Appointments, contact messages, services and clinic contact info are managed in
the Django admin - no need to open the database.

- **Local**: run the API, open http://localhost:8000/admin/ and log in with your
  local superuser (`python manage.py createsuperuser` if you don't have one, or
  `python manage.py changepassword admin` to reset the password).
- **Render**: http://&lt;your-backend&gt;.onrender.com/admin/ - the `ADMIN_*`
  environment variables create or update the superuser on every deploy
  (`python manage.py ensure_superuser`). Change the password env var and redeploy
  to rotate it.

Environment reference: [`backend/dental/.env.example`](backend/dental/.env.example) and
[`frontend/.env.example`](frontend/.env.example).

## Notes

- `.env` files, the local SQLite database and the Python virtualenv are not
  committed - see `backend/dental/.env.example`.
- `frontend/dist` is a build artifact and is not committed.

# dental
# dental
