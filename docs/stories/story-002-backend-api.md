# Story 002 — Backend CRUD API
**Epic:** EPIC-002 Backend API
**Assignee:** Amelia (Dev) + Murat (TEA)
**Status:** Done

---

## User Story
As a frontend developer, I want a fully documented REST API for managing todos, so I can build the UI against a stable contract.

## Acceptance Criteria

- [ ] `GET /api/todos` returns list of all todos (200)
- [ ] `GET /api/todos?completed=true` returns only completed todos (200)
- [ ] `POST /api/todos` creates todo and returns it (201)
- [ ] `POST /api/todos` with empty title returns 422
- [ ] `GET /api/todos/{id}` returns specific todo (200)
- [ ] `GET /api/todos/{id}` with non-existent ID returns 404
- [ ] `PATCH /api/todos/{id}` partially updates todo (200)
- [ ] `DELETE /api/todos/{id}` removes todo (204)
- [ ] `DELETE /api/todos/{id}` with non-existent ID returns 404
- [ ] `GET /health` returns `{"status": "ok", "db": "connected"}` (200)
- [ ] All responses match the API contracts schema
- [ ] pytest coverage ≥ 70%

## Test Scenarios

| Scenario | Type | Expected Result |
|----------|------|-----------------|
| Create todo with valid data | Integration | 201, resource in DB |
| Create todo with empty title | Integration | 422 validation error |
| Create todo with title > 200 chars | Integration | 422 validation error |
| List todos — empty DB | Integration | 200, empty array |
| List todos — populated DB | Integration | 200, array of todos |
| Filter by completed=true | Integration | Only completed todos returned |
| Get existing todo | Integration | 200, correct data |
| Get non-existent todo | Integration | 404 |
| Update title only | Integration | 200, title changed, other fields unchanged |
| Toggle completed to true | Integration | 200, completed=true |
| Delete existing todo | Integration | 204, todo gone from DB |
| Delete non-existent todo | Integration | 404 |

## Technical Notes

- Use `AsyncClient` from httpx for tests
- Use in-memory SQLite for test DB (avoids PostgreSQL dependency in CI)
- Each test uses a clean database via `pytest` fixtures
- CRUD functions in `crud.py` — pure async functions taking a session argument
- Router in `routers/todos.py` — thin handlers that delegate to CRUD

## Definition of Done

- All 12 test scenarios pass
- pytest-cov reports ≥ 70% for `app/` directory
- OpenAPI docs accessible at `/docs`
