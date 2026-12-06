# Personal AI Assistant

A full-stack AI assistant project with a React and Vite frontend and a FastAPI backend. The frontend includes authentication screens, a dashboard, and a chat interface. The backend provides user authentication endpoints and database health checks.

> **Current status:** The frontend login and signup forms are UI-only, and chat responses are placeholders. The backend authentication API is available separately; frontend-to-backend integration is not yet implemented.

## Project structure

```text
.
├── backend/
│   ├── app/
│   │   ├── core/          # Configuration, database, and security
│   │   ├── models/        # SQLAlchemy models
│   │   ├── routers/       # FastAPI route handlers
│   │   ├── schemas/       # Request and response schemas
│   │   ├── services/      # Authentication utilities
│   │   └── main.py        # FastAPI application
│   ├── migrations/        # Alembic database migrations
│   ├── alembic.ini
│   └── requirements.txt
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   └── pages/
    ├── package.json
    └── vite.config.js
```

## Prerequisites

- Node.js and npm
- Python 3.10 or later
- PostgreSQL (or another database supported by your SQLAlchemy connection URL)

## Getting started

### Backend

From the project root, create and activate a virtual environment, then install the backend dependencies:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create a `backend/.env` file with your local database connection and a private JWT signing key:

```dotenv
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@localhost:5432/DATABASE_NAME
SECRET_KEY=REPLACE_WITH_A_RANDOM_SECRET
```

Use your own database credentials and generate a strong secret key. Do not commit `.env` files or real credentials.

Apply the database migrations and start the API from the `backend` directory:

```powershell
alembic upgrade head
python -m uvicorn app.main:app --reload
```

The API is available at `http://127.0.0.1:8000`. Interactive API documentation is at `http://127.0.0.1:8000/docs`.

### Frontend

In a separate terminal, install dependencies and start the Vite development server:

```powershell
cd frontend
npm ci
npm run dev
```

Use the local URL printed by Vite to open the application. To create and preview a production build:

```powershell
npm run build
npm run preview
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Basic API status |
| `GET` | `/health/db` | Check database connectivity |
| `POST` | `/auth/register` | Register a user |
| `POST` | `/auth/login` | Authenticate and receive an access token |
| `GET` | `/auth/me` | Get the authenticated user's profile (Bearer token required) |

## Development checks

Run the frontend linter from `frontend/`:

```powershell
npm run lint
```

## Security notes

- Keep `backend/.env` local and out of version control.
- Use a unique, randomly generated `SECRET_KEY`; do not use a sample or development key in production.
- Configure production database credentials and deployment settings through a secure secrets manager.
