# Architecture Document — Todo Application
**BMAD Persona:** Winston (Architect)
**Date:** 2026-03-10
**Version:** 1.0

---

## 1. System Overview

```
┌─────────────────────────────────────────────────────────┐
│                        Browser                           │
│                  React SPA (port 80)                     │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTP /api/*
┌───────────────────────▼─────────────────────────────────┐
│              Nginx (reverse proxy)                       │
│         Static files + /api/* → FastAPI:8000             │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTP
┌───────────────────────▼─────────────────────────────────┐
│              FastAPI (port 8000)                         │
│   Routers → CRUD layer → SQLAlchemy async ORM            │
└───────────────────────┬─────────────────────────────────┘
                        │ asyncpg
┌───────────────────────▼─────────────────────────────────┐
│              PostgreSQL 16 (port 5432)                   │
│                   todos table                            │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Component Architecture

### 2.1 Backend Components

```
backend/
├── app/
│   ├── main.py          # Application factory, middleware, routers
│   ├── database.py      # Async SQLAlchemy engine, session factory
│   ├── models.py        # SQLAlchemy ORM models
│   ├── schemas.py       # Pydantic v2 request/response models
│   ├── crud.py          # Database operations (pure functions)
│   └── routers/
│       └── todos.py     # Route handlers — thin layer over CRUD
```

**Data flow:** Request → Router → CRUD → DB → CRUD → Schema → Response

### 2.2 Frontend Components

```
frontend/src/
├── api/
│   └── todos.ts         # HTTP client (fetch-based, typed)
├── hooks/
│   └── useTodos.ts      # React Query hooks (queries + mutations)
├── components/
│   ├── AddTodo.tsx      # Controlled form for creating todos
│   ├── TodoItem.tsx     # Single todo row (toggle, edit, delete)
│   ├── TodoList.tsx     # Filtered list + filter tabs
│   └── EmptyState.tsx   # Empty state illustration + message
└── App.tsx              # Root layout + QueryClientProvider
```

---

## 3. Architecture Decision Records (ADRs)

### ADR-001: FastAPI over Django/Flask
**Status:** Accepted
**Context:** Need an async Python web framework with built-in OpenAPI docs.
**Decision:** FastAPI — native async support, Pydantic v2 validation, automatic OpenAPI schema generation.
**Consequences:** Requires async database driver (asyncpg); learning curve for sync-only devs.

### ADR-002: SQLAlchemy Async over Tortoise/SQLModel
**Status:** Accepted
**Context:** Need an ORM that supports async PostgreSQL.
**Decision:** SQLAlchemy 2.0 async — mature, battle-tested, great migration support via Alembic.
**Consequences:** More verbose than Tortoise; requires explicit session management.

### ADR-003: PostgreSQL over SQLite
**Status:** Accepted
**Context:** Production-grade persistent storage with Docker.
**Decision:** PostgreSQL 16 — production standard, excellent async driver (asyncpg), Docker-ready.
**Consequences:** Requires separate container; tests use SQLite in-memory for speed.

### ADR-004: React Query over Redux/Zustand
**Status:** Accepted
**Context:** Frontend needs async state management for API calls.
**Decision:** TanStack React Query — handles loading/error/refetch automatically; minimal boilerplate.
**Consequences:** Additional dependency; cache invalidation must be managed carefully.

### ADR-005: Vite over Create React App
**Status:** Accepted
**Context:** Fast development experience and modern build tooling.
**Decision:** Vite — HMR, ESM-native, significantly faster than CRA.
**Consequences:** Slightly different config from CRA projects.

### ADR-006: Nginx over Node dev server in production
**Status:** Accepted
**Context:** Frontend serving in Docker.
**Decision:** Multi-stage build: Node builds the SPA, Nginx serves static files + proxies /api.
**Consequences:** Additional nginx.conf needed; simpler than running Node in prod.

---

## 4. Database Schema

```sql
CREATE TABLE todos (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title       VARCHAR(200) NOT NULL,
    description TEXT,
    completed   BOOLEAN NOT NULL DEFAULT false,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_todos_completed ON todos(completed);
CREATE INDEX idx_todos_created_at ON todos(created_at DESC);
```

---

## 5. API Design Principles

- RESTful resource naming (`/api/todos`)
- PATCH for partial updates (not PUT)
- 201 Created with resource body on POST
- 204 No Content on DELETE
- 422 Unprocessable Entity on validation failure (FastAPI default)
- 404 Not Found with `{"detail": "Todo not found"}` on missing resource
- Health endpoint separate from API prefix (`/health`)

---

## 6. Security Considerations

- CORS: restrict to `http://localhost` in production Docker setup
- Input validation: Pydantic v2 enforces field constraints server-side
- No raw SQL: SQLAlchemy ORM prevents injection
- Non-root Docker users (UID 1001)
- Secrets via environment variables, never hardcoded

---

## 7. Testing Strategy

| Layer | Tool | Scope |
|-------|------|-------|
| Backend unit | pytest | CRUD functions in isolation |
| Backend integration | pytest + httpx AsyncClient | Full HTTP request/response cycle |
| Frontend unit | Vitest + RTL | Individual component rendering/interaction |
| E2E | Playwright | Full user journeys against running app |
| Accessibility | axe-core via Playwright | WCAG AA compliance |
| Coverage | pytest-cov + vitest --coverage | ≥ 70% target |
