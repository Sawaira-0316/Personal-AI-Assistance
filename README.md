# AI Assistant Chatbot

A full-stack AI Assistant application built with **React, FastAPI, PostgreSQL, and JWT Authentication**.

The project aims to provide a secure and interactive AI chatbot experience with user authentication, protected routes, real-time chat interactions, and AI-powered responses through a separate backend API.

Currently, the application includes user registration, login, JWT-based authentication, protected backend endpoints, and a React chat interface with temporary AI responses.

---

## Project Overview

The AI Assistant Chatbot is being developed as a full-stack portfolio project to demonstrate practical software engineering and AI application development skills.
## Application Screenshots




## Application Screenshots

### Login Page
![Login Page](https://raw.githubusercontent.com/Sawaira-0316/Personal-AI-Assistance/main/screenshots/login.png)

### Dashboard
![Dashboard](https://raw.githubusercontent.com/Sawaira-0316/Personal-AI-Assistance/main/screenshots/dashboard.png)

### AI Chat Interface
![AI Chat Interface](https://raw.githubusercontent.com/Sawaira-0316/Personal-AI-Assistance/main/screenshots/chat.png)



### Key Features

**Frontend**
- React-based user interface.
- React Router for navigation.
- Reusable React components.
- User registration and login pages.
- Dashboard interface.
- AI chat interface.
- Message rendering through reusable components.
- Loading indicators.
- Error state handling.

**Backend**
- FastAPI REST API.
- PostgreSQL database integration.
- SQLAlchemy ORM.
- Alembic database migrations.
- User registration and login.
- Password hashing using Argon2.
- JWT access token generation and verification.
- Protected API endpoints.
- Active user validation.

**Planned AI Capabilities**
- Integration with an AI model.
- Sending user messages to the backend.
- Receiving AI-generated responses.
- Proper API error handling.
- Persistent chat history.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS |
| Build Tool | Vite |
| Routing | React Router DOM |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Authentication | JWT |
| Password Security | Argon2 |
| API Testing | Swagger UI |
| Version Control | Git, GitHub |

---

## Project Architecture

The frontend and backend are maintained separately to keep the application modular and easier to maintain.

```text
FinalReactProject/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Message.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── sidebar.css
│   │   │
│   │   ├── pages/
│   │   │   ├── login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── chat.jsx
│   │   │   └── chat.css
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   │
│   │   ├── models/
│   │   │   └── user.py
│   │   │
│   │   ├── routers/
│   │   │   └── auth.py
│   │   │
│   │   ├── schemas/
│   │   │   └── user.py
│   │   │
│   │   ├── services/
│   │   │   └── auth_service.py
│   │   │
│   │   └── main.py
│   │
│   ├── migrations/
│   ├── alembic.ini
│   ├── .env
│   └── requirements.txt
│
└── README.md
```

*Note: This is the logical project structure. Additional files and modules may be added as development progresses.*

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Python 3.14.4
- Node.js
- npm
- PostgreSQL
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FinalReactProject
```

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Backend Setup

Open a separate terminal and navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```powershell
python -m venv .venv
```

Activate it:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

### 4. API Documentation

Open Swagger UI:

```text
http://127.0.0.1:8000/docs
```

---

## Environment Configuration

Create a `.env` file inside the backend directory.

Configure your PostgreSQL connection and JWT settings using the environment variable names expected by the backend configuration.

Example:

```env
DATABASE_URL=postgresql+psycopg://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME

SECRET_KEY=YOUR_SECRET_KEY
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

**Important:**
- Replace example values with your own configuration.
- Never commit `.env` to GitHub.
- Never expose database passwords or JWT secrets.
- Use a strong, randomly generated secret key.

---

## Backend API Endpoints

The following endpoints have been implemented and tested.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Backend welcome message | Public |
| GET | `/health/db` | Database connectivity check | Public |
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Authenticate user and receive JWT | Public |
| GET | `/auth/me` | Retrieve authenticated user information | Protected |

### Authentication Workflow

1. A user submits registration details.
2. The backend validates the request.
3. The password is hashed using Argon2.
4. User information is stored in PostgreSQL.
5. The user logs in with email and password.
6. The backend verifies credentials and generates a JWT access token.
7. Protected endpoints validate the token.
8. The current user is retrieved from the database.

### Protected Routes

The `/auth/me` endpoint requires a valid JWT access token.

Example authorization header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The backend validates:
- Token signature.
- Token expiration.
- User existence.
- User active status.

---

## Frontend Application

The React frontend currently includes the following pages:

| Page | Purpose |
|---|---|
| Login | User authentication interface |
| Signup | New user registration |
| Dashboard | Main application dashboard |
| AI Chat | Interactive chat interface |

### Chat Interface

The chat interface currently supports:

- User message input.
- Message submission.
- Reusable Message component.
- User and AI message rendering.
- Loading indicator.
- Basic error state structure.
- Temporary simulated AI response.

The current AI response is mocked using a temporary delay. Actual AI model integration is planned for a later development phase.

---

## Development Roadmap

The project is being developed in five phases.

### Phase 1: Frontend Foundation

- [x] Project structure.
- [x] React Router setup.
- [x] Reusable components.
- [x] Navbar and layout.

### Phase 2: Authentication

- [x] Signup page.
- [x] Login page.
- [x] JWT authentication implementation.
- [x] Protected routes.

### Phase 3: AI Chat Interface

- [x] Basic chat layout.
- [x] Reusable message component.
- [x] Message input and send functionality.
- [x] Loading state.
- [ ] Error handling verification.
- [ ] Chat interface final testing.

### Phase 4: Backend Integration

- [ ] Connect React frontend with FastAPI.
- [ ] Send user messages to backend.
- [ ] Receive AI-generated responses.
- [ ] Handle API errors.
- [ ] Integrate actual AI model.

### Phase 5: Professional Finish

- [ ] Responsive design refinement.
- [ ] Frontend and backend testing.
- [ ] Production build.
- [ ] Deployment.

---

## Current Development Status

**Completed**
- React frontend foundation.
- FastAPI backend foundation.
- PostgreSQL database connection.
- User registration and login.
- JWT token generation and validation.
- Protected `/auth/me` endpoint.
- Basic AI chat interface.
- Reusable message component.
- Simulated loading behavior.

**In Progress**
- Chat error handling.
- Chat interface testing.

**Upcoming**
- Frontend and backend integration.
- Actual AI model integration.
- Persistent chat history.
- Production deployment.

---

## Security Considerations

- Passwords are hashed before database storage.
- JWT tokens are verified on protected endpoints.
- Inactive users cannot access protected resources.
- Sensitive configuration values are stored in environment variables.
- Database credentials and secret keys should never be committed to version control.

---

## Running Both Applications

For local development, run the frontend and backend in separate terminals.

**Terminal 1 — Frontend**

```powershell
cd E:\FinalReactProject\frontend
npm run dev
```

**Terminal 2 — Backend**

```powershell
cd E:\FinalReactProject\backend
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

---

## Project Goal

The goal of this project is to build a complete, secure, and production-oriented AI Assistant application using modern full-stack development practices.

It also serves as a practical portfolio project demonstrating React development, REST API design, database integration, authentication, and future AI-powered application development.

---

## Author

**Sawaira Asghar**

AI Engineer | Agentic AI, RAG & Multi-Agent Systems | Python | FastAPI | LangChain | LangGraph

