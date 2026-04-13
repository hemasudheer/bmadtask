# Product Requirements Document — Todo Application
**BMAD Persona:** John (PM)
**Date:** 2026-03-10
**Version:** 1.0

---

## 1. Overview

A full-stack Todo application built with the BMAD Spec-Driven Development methodology. The application enables users to manage personal tasks with full CRUD operations, persisted in PostgreSQL, exposed through a FastAPI REST API, and consumed by a React SPA.

---

## 2. Functional Requirements

### 2.1 Todo Management

| ID | Requirement |
|----|-------------|
| FR-01 | User can create a todo with a required `title` (1–200 chars) and optional `description` (max 1000 chars) |
| FR-02 | User can view a list of all todos, ordered by creation date (newest first) |
| FR-03 | User can mark a todo as completed (toggle) |
| FR-04 | User can edit a todo's `title` and/or `description` |
| FR-05 | User can delete a todo |
| FR-06 | User can filter todos: All / Active / Completed |
| FR-07 | App shows an empty state UI when no todos exist for the active filter |

### 2.2 API Requirements

| ID | Requirement |
|----|-------------|
| AR-01 | `GET /api/todos` returns all todos; supports `?completed=true/false` filter |
| AR-02 | `POST /api/todos` creates a todo; returns 201 with created resource |
| AR-03 | `GET /api/todos/{id}` returns single todo; 404 if not found |
| AR-04 | `PATCH /api/todos/{id}` partial update; 404 if not found |
| AR-05 | `DELETE /api/todos/{id}` removes todo; returns 204; 404 if not found |
| AR-06 | `GET /health` returns `{"status": "ok", "db": "connected"}` |
| AR-07 | All endpoints return JSON; validation errors return 422 with detail |

---

## 3. Non-Functional Requirements

| ID | Category | Requirement |
|----|----------|-------------|
| NFR-01 | Performance | API responses < 200ms p95 under normal load |
| NFR-02 | Accessibility | Zero critical WCAG 2.1 AA violations |
| NFR-03 | Security | Input sanitised; no SQL injection; CORS restricted to allowed origins |
| NFR-04 | Reliability | App starts cleanly via `docker-compose up`; DB migrations run on startup |
| NFR-05 | Testability | ≥ 70% code coverage (backend + frontend combined) |
| NFR-06 | Observability | Structured logs; health check endpoint; Docker health checks |
| NFR-07 | Portability | Runs on any host with Docker Compose v2 |

---

## 4. Data Model

### Todo Entity

| Field | Type | Constraints |
|-------|------|-------------|
| `id` | UUID | Primary key, auto-generated |
| `title` | string | Required, 1–200 chars |
| `description` | string | Optional, max 1000 chars |
| `completed` | boolean | Default: false |
| `created_at` | datetime | Auto-set on creation (UTC) |
| `updated_at` | datetime | Auto-updated on change (UTC) |

---

## 5. User Journeys

### Journey 1: Create a Todo
1. User sees empty state or existing list
2. User types a title in the input field
3. User optionally adds a description
4. User presses Enter or clicks "Add Todo"
5. New todo appears at the top of the list
6. Input field is cleared

### Journey 2: Complete a Todo
1. User sees a todo in the active list
2. User clicks the checkbox next to the todo
3. Todo is visually marked as complete (strikethrough)
4. Count of active todos decreases

### Journey 3: Delete a Todo
1. User hovers over or focuses a todo
2. Delete button becomes visible
3. User clicks delete
4. Todo is removed from the list with animation

### Journey 4: Filter Todos
1. User clicks "Active" filter tab
2. Only incomplete todos are shown
3. User clicks "Completed" — only completed todos shown
4. User clicks "All" — all todos shown

### Journey 5: Empty State
1. User has no todos (or all are filtered out)
2. Friendly illustration and message shown
3. Message varies by filter context

---

## 6. Acceptance Criteria (Summary)

- All 5 CRUD operations function end-to-end
- Filter works correctly for all three states
- API returns correct status codes per spec
- 422 returned on invalid input (empty title, oversized fields)
- App loads and is usable with keyboard only (accessibility)
- `docker-compose up` brings up a working application
