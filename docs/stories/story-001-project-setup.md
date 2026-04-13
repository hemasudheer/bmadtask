# Story 001 — Project Setup & Infrastructure
**Epic:** EPIC-001 Foundation & Infrastructure
**Assignee:** Amelia (Dev)
**Status:** Done

---

## User Story
As a developer, I want a properly scaffolded monorepo with working test infrastructure, so the team can begin feature development immediately.

## Acceptance Criteria

- [ ] `todo-app/` directory contains `backend/`, `frontend/`, `docs/` subdirectories
- [ ] Backend: Python virtual environment, `requirements.txt` with all dependencies
- [ ] Backend: `pytest` command runs (even with 0 tests) without errors
- [ ] Frontend: `npm install` installs all dependencies
- [ ] Frontend: `npm run dev` starts Vite dev server on port 5173
- [ ] Frontend: `npm test` runs Vitest
- [ ] Frontend: `npm run test:e2e` runs Playwright
- [ ] `.env.example` files present for both backend and frontend
- [ ] `README.md` with setup instructions exists at project root

## Test Scenarios

| Scenario | Type | Expected |
|----------|------|----------|
| `pytest` runs without error | Smoke | Exit code 0 |
| `npm run build` produces `dist/` | Smoke | Build succeeds |
| `npm test` runs with no failures | Unit | All tests pass |

## Technical Notes

- Backend: Python 3.11+, FastAPI, SQLAlchemy 2.0 async, asyncpg, Pydantic v2
- Frontend: React 18, TypeScript, Vite, TailwindCSS, TanStack React Query v5
- Test tools: pytest, pytest-asyncio, httpx; Vitest, @testing-library/react, Playwright

## Definition of Done

- All acceptance criteria checked
- No linting errors
- Dependencies pinned in requirements.txt and package.json
