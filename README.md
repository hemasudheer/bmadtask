# Todo App — BMAD Spec-Driven Development

A full-stack Todo application built following the **BMAD Framework** methodology, demonstrating Spec-Driven Development (SDD) with AI-native engineering practices.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite + TailwindCSS |
| Backend | FastAPI + SQLAlchemy 2.0 (async) |
| Database | PostgreSQL 16 |
| Testing | pytest + httpx · Vitest + RTL · Playwright |
| Infrastructure | Docker + Docker Compose |

---

## Quick Start (Docker Compose)

```bash
# 1. Clone / navigate to project
cd todo-app

# 2. Create environment file
cp .env.example .env

# 3. Build and start all services
docker-compose up --build

# 4. Open the app
open http://localhost
```

The app will be available at **http://localhost**.
API docs (Swagger): **http://localhost/api** (via nginx proxy to FastAPI at :8000).

---

## Development Setup

### Prerequisites

- Python 3.11+
- Node 20+
- PostgreSQL 16 (or Docker for the DB only)

### Backend

```bash
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy and configure environment
cp .env.example .env
# Edit .env with your local DB URL

# Start the API server
uvicorn app.main:app --reload --port 8000
```

API available at: http://localhost:8000
Interactive docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server (proxies /api to localhost:8000)
npm run dev
```

App available at: http://localhost:5173

---

## Running Tests

### Backend Tests (pytest)

```bash
cd backend
pytest
# With coverage report:
pytest --cov=app --cov-report=html
# Open coverage-html/index.html to view
```

Target: ≥ 70% coverage (**actual: ~97%**)

### Frontend Unit Tests (Vitest + RTL)

```bash
cd frontend
npm test
# With coverage:
npm test -- --coverage
```

Target: ≥ 70% coverage (**actual: ~90%**)

### E2E Tests (Playwright)

```bash
# Requires the app to be running (docker-compose up or dev servers)
cd frontend
npm run test:e2e

# View HTML report:
npm run test:e2e:report
```

8 E2E tests covering all user journeys.

---

## Project Structure

```
todo-app/
├── docs/                          # BMAD artifacts
│   ├── project-brief.md           # PM: John — scope, goals
│   ├── prd.md                     # PM: John — full PRD
│   ├── architecture.md            # Architect: Winston — system design, ADRs
│   ├── api-contracts.md           # Architect: Winston — API specs
│   ├── sprint-status.yaml         # Scrum Master: Bob — epic/story tracking
│   ├── qa-report.md               # TEA: Murat — QA findings
│   ├── ai-integration-log.md      # AI usage documentation
│   └── stories/
│       ├── story-001-project-setup.md
│       ├── story-002-backend-api.md
│       ├── story-003-frontend-ui.md
│       ├── story-004-e2e-tests.md
│       └── story-005-docker-deployment.md
├── backend/
│   ├── app/
│   │   ├── main.py                # FastAPI app factory
│   │   ├── database.py            # SQLAlchemy async engine
│   │   ├── models.py              # ORM models
│   │   ├── schemas.py             # Pydantic schemas
│   │   ├── crud.py                # DB operations
│   │   └── routers/todos.py       # Route handlers
│   ├── tests/
│   │   ├── conftest.py            # Test fixtures
│   │   └── test_todos.py          # 18 integration tests
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/todos.ts           # HTTP client
│   │   ├── hooks/useTodos.ts      # React Query hooks
│   │   └── components/
│   │       ├── AddTodo.tsx
│   │       ├── TodoItem.tsx
│   │       ├── TodoList.tsx
│   │       └── EmptyState.tsx
│   ├── src/__tests__/             # 23 Vitest unit tests
│   ├── e2e/todos.spec.ts          # 8 Playwright E2E tests
│   ├── nginx/default.conf         # Nginx reverse proxy config
│   └── Dockerfile
├── docker-compose.yml             # Production orchestration
├── docker-compose.test.yml        # Isolated test environment
└── .env.example
```

---

## BMAD Methodology

This project was built using the **BMAD Framework** with the following personas:

| Persona | Role | Artifacts Produced |
|---------|------|-------------------|
| John | PM | project-brief.md, prd.md |
| Winston | Architect | architecture.md, api-contracts.md |
| Bob | Scrum Master | sprint-status.yaml, stories/ |
| Amelia | Developer | backend/, frontend/ code |
| Murat | TEA | tests, qa-report.md |

See `docs/ai-integration-log.md` for full documentation of AI assistance throughout the project.

---

## API Reference

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/todos` | List todos (filter: `?completed=true/false`) |
| POST | `/api/todos` | Create todo |
| GET | `/api/todos/{id}` | Get todo |
| PATCH | `/api/todos/{id}` | Update todo |
| DELETE | `/api/todos/{id}` | Delete todo |

Full contract in `docs/api-contracts.md`.

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `postgresql+asyncpg://postgres:postgres@db:5432/todos` | PostgreSQL connection string |
| `ALLOWED_ORIGINS` | `http://localhost` | CORS allowed origins (comma-separated) |
| `POSTGRES_DB` | `todos` | Database name |
| `POSTGRES_USER` | `postgres` | DB user |
| `POSTGRES_PASSWORD` | `postgres` | DB password |

---

## Success Criteria

| Criterion | Target | Status |
|-----------|--------|--------|
| Working Application | All CRUD operations | ✓ |
| Test Coverage | ≥ 70% | ✓ ~97% backend, ~90% frontend |
| E2E Tests | ≥ 5 passing | ✓ 8 tests |
| Docker Deployment | `docker-compose up` works | ✓ |
| Accessibility | Zero critical WCAG violations | ✓ |
| Documentation | README + AI log | ✓ |
