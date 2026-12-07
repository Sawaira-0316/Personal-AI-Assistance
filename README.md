# Personal AI Assistant

A full-stack application scaffold for an AI assistant. The repository separates a React and Vite frontend from a FastAPI backend. The frontend currently provides login and signup screens, a dashboard, and a chat interface. The backend currently provides user registration, login, a token-protected user profile endpoint, and a database health check.

> **Project status:** The frontend authentication screens are UI-only, and chat replies are placeholders. The frontend does not yet call the backend API. There is no AI provider integration or persisted conversation history yet. The roadmap below describes possible future work, not existing functionality.

## Contents

- [Project structure](#project-structure)
- [Current functionality](#current-functionality)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [API reference](#api-reference)
- [Architecture and extension points](#architecture-and-extension-points)
- [Future roadmap](#future-roadmap)
- [Development and quality checks](#development-and-quality-checks)
- [Security considerations](#security-considerations)

## Project structure

```text
.
├── backend/
│   ├── app/
│   │   ├── core/             # Settings, database session, and auth dependencies
│   │   ├── models/           # SQLAlchemy database models
│   │   ├── routers/          # HTTP endpoints
│   │   ├── schemas/          # Pydantic request and response schemas
│   │   ├── services/         # Password and token operations
│   │   └── main.py           # FastAPI app and router registration
│   ├── migrations/           # Alembic migration environment and revisions
│   ├── alembic.ini
│   └── requirements.txt
└── frontend/
    ├── public/               # Static public assets
    ├── src/
    │   ├── assets/           # Images and bundled assets
    │   ├── components/       # Shared UI components, including the sidebar
    │   ├── context/          # Reserved for shared React state
    │   ├── hooks/            # Reserved for reusable React hooks
    │   ├── pages/            # Login, signup, dashboard, and chat pages
    │   ├── services/         # Reserved for API/client integrations
    │   ├── App.jsx           # Client-side routes
    │   └── main.jsx          # Frontend entry point
    ├── package.json
    └── vite.config.js
```

## Current functionality

### Frontend

- React single-page application built with Vite.
- Client-side routes for login, signup, dashboard, and chat.
- Shared sidebar and responsive page styling.
- Local chat UI that displays the submitted message and a fixed placeholder reply.
- Form-level checks in the login and signup screens; these currently do not authenticate or create accounts through the API.

### Backend

- FastAPI application with automatically generated OpenAPI documentation.
- User registration with email validation and password hashing.
- Login that verifies credentials and returns a signed bearer access token.
- `GET /auth/me` for retrieving the current active user from a valid bearer token.
- SQLAlchemy user model and an Alembic migration for the users table.
- Database connectivity endpoint at `GET /health/db`.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, React DOM, React Router, Vite |
| Frontend linting | Oxlint |
| Backend API | Python, FastAPI, Pydantic |
| Persistence | SQLAlchemy, PostgreSQL driver, Alembic |
| Authentication | Password hashing, JWT bearer tokens |

## Getting started

### Prerequisites

- Node.js and npm
- Python 3.10 or later
- A database supported by the configured SQLAlchemy URL; the example below uses PostgreSQL

### 1. Configure and run the backend

In PowerShell, from the repository root:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create `backend/.env` with values for your local environment:

```dotenv
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@localhost:5432/DATABASE_NAME
SECRET_KEY=REPLACE_WITH_A_RANDOM_SECRET
```

The database must exist and be reachable before applying migrations. Then, from the `backend/` directory:

```powershell
alembic upgrade head
python -m uvicorn app.main:app --reload
```

The API listens at `http://127.0.0.1:8000` by default. FastAPI's interactive documentation is available at `http://127.0.0.1:8000/docs`; the OpenAPI schema is at `http://127.0.0.1:8000/openapi.json`.

### 2. Run the frontend

Open a second terminal and run:

```powershell
cd frontend
npm ci
npm run dev
```

Open the local address printed by Vite. The frontend currently runs independently from the backend; its forms and chat page do not make API requests.

### 3. Build and preview the frontend

From `frontend/`:

```powershell
npm run build
npm run preview
```

## Configuration

Backend settings are read from environment variables and `backend/.env`:

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | None | SQLAlchemy database connection URL |
| `SECRET_KEY` | Yes | None | Signs and verifies access tokens |
| `ALGORITHM` | No | `HS256` | JWT signing algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | No | `30` | Access-token lifetime in minutes |

Do not commit real credentials or secret keys. Keep local environment files out of version control.

## API reference

All paths below are relative to the backend base URL, `http://127.0.0.1:8000`.

| Method | Path | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/` | None | Basic API status message |
| `GET` | `/health/db` | None | Executes a simple database connectivity check |
| `POST` | `/auth/register` | None | Creates a user; returns the public user fields |
| `POST` | `/auth/login` | None | Verifies credentials and returns a bearer access token |
| `GET` | `/auth/me` | Bearer token | Returns the current active user's public profile |

### Register

`POST /auth/register`

```json
{
  "full_name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "choose-a-long-password"
}
```

Successful registration returns HTTP `201` with the user's `id`, `full_name`, `email`, and `is_active` fields. An already-registered email returns HTTP `409`. Passwords must be between 8 and 128 characters; the schema also requires a valid email address and a full name of 2 to 100 characters.

### Login

`POST /auth/login`

```json
{
  "email": "ada@example.com",
  "password": "choose-a-long-password"
}
```

Successful login returns a token response:

```json
{
  "access_token": "<signed-token>",
  "token_type": "bearer"
}
```

Invalid credentials return HTTP `401`.

### Current user

`GET /auth/me` requires the token from login in the `Authorization` header:

```http
Authorization: Bearer <signed-token>
```

The response contains the same public user fields as registration. The endpoint rejects invalid or expired tokens and inactive or missing users.

## Architecture and extension points

### Backend request flow

The backend is organized so new endpoint groups can follow the existing pattern:

1. **Router (`app/routers/`)** defines HTTP paths, dependencies, and status codes.
2. **Schema (`app/schemas/`)** validates incoming data and shapes public responses.
3. **Service (`app/services/`)** contains reusable business operations, such as password hashing and token creation.
4. **Model (`app/models/`)** defines persisted database entities.
5. **Core (`app/core/`)** provides configuration, database sessions, and shared authentication dependencies.
6. **Migration (`migrations/versions/`)** records database schema changes.

For example, a future conversations feature could add a conversation model and migration, request/response schemas, a conversation service, and a router that checks the current user before listing or changing that user's conversations.

### Frontend organization

- Add page-level screens in `frontend/src/pages/`.
- Put reusable visual elements in `frontend/src/components/`.
- Put API calls in `frontend/src/services/` rather than directly in page components.
- Use `frontend/src/hooks/` for reusable stateful behavior and `frontend/src/context/` for genuinely shared application state.
- Keep API response and loading/error handling explicit as API integration is introduced.

### Connecting the frontend to the backend

When API integration is implemented, a useful next step is a shared API client configured with a frontend environment variable such as `VITE_API_BASE_URL`. Login and signup pages can then call the authentication endpoints, and the client can attach the bearer token to protected requests. The current repository does not yet implement this client, token storage, CORS configuration, or frontend authentication state.

## Future roadmap

These are ideas for evolving the project. They are not implemented unless they are listed under [Current functionality](#current-functionality).

### 1. Connect the existing UI to authentication

- Add a frontend API client and configurable backend URL.
- Connect signup and login forms to `/auth/register` and `/auth/login`.
- Show server-side validation and authentication errors in the UI.
- Define a deliberate token lifecycle and storage strategy before protecting routes.
- Load the user profile from `/auth/me` and handle expired sessions.
- Add logout behavior and route guards where needed.

### 2. Add persistent conversations

- Create conversation and message database models, with ownership linked to a user.
- Add and apply an Alembic migration for each schema change.
- Provide endpoints to create, list, rename, retrieve, and delete conversations.
- Add pagination and ordering for conversation history.
- Persist user and assistant messages with timestamps and any required model metadata.
- Enforce ownership checks so users can only access their own conversations.

### 3. Integrate an AI provider

- Define a provider/service boundary so the application can change providers without coupling the UI to a vendor SDK.
- Keep provider credentials on the backend, never in frontend code.
- Add configurable model selection, request timeouts, and clear handling for provider errors and rate limits.
- Consider streaming responses for a more interactive chat experience.
- Track usage and establish limits before enabling costly model calls.

### 4. Improve account and session features

- Add password reset and email verification workflows.
- Add refresh-token or session revocation support if the product needs long-lived sessions.
- Add account profile updates and account deletion.
- Consider roles or permissions only when product requirements call for them.
- Add login throttling and abuse protection.

### 5. Expand the assistant experience

- Add conversation search, pinning, and deletion controls.
- Add assistant response controls such as retry, copy, and feedback.
- Consider file uploads or document search with explicit file size, type, and retention policies.
- Add preferences such as theme, response style, and model selection.
- Make the interface accessible and responsive across keyboard, screen reader, and mobile use.

### 6. Prepare for production

- Add automated backend and frontend tests, including authentication and authorization cases.
- Add structured logging, request IDs, and health/readiness checks without exposing secrets or internal errors.
- Configure production CORS origins, HTTPS, secure cookie/token policy, and secret management.
- Add deployment configuration, database backup/restore procedures, and migration practices.
- Add CI checks for linting, tests, and frontend production builds.

## Development and quality checks

Run the frontend linter from `frontend/`:

```powershell
npm run lint
```

Create a production frontend bundle:

```powershell
npm run build
```

Backend test tooling and a test suite are not currently defined in the repository. Add them alongside future backend behavior, especially before changing authentication, authorization, or data access.

## Security considerations

- Never commit `backend/.env`, database credentials, signing keys, or provider API keys.
- Use a unique, high-entropy `SECRET_KEY` in each deployed environment and rotate it according to your operational policy.
- Require HTTPS in production and protect bearer tokens as credentials.
- Keep passwords hashed; never log or return plaintext passwords or password hashes.
- Validate ownership and authorization on every user-specific resource, not just at the frontend.
- Avoid returning raw database, token, or provider errors to public clients.
- Configure CORS with explicit trusted frontend origins when the browser begins calling the API.
- Review dependency updates and run tests before deploying changes.
