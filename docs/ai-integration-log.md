# AI Integration Log — Todo Application
**Date:** 2026-03-10

This document logs how AI assistance was used throughout the development of the Todo application, per BMAD methodology requirements.

---

## Agent Usage

### Task: BMAD Artifact Generation
- **AI Used:** Yes (Cursor Agent — claude-4.6-sonnet)
- **What was completed:** Generated all BMAD docs — project-brief.md, prd.md, architecture.md, api-contracts.md, sprint-status.yaml, and 5 story files with acceptance criteria
- **Prompts that worked best:** Providing the full PRD as context plus the BMAD methodology framework; specifying exact persona roles (John/PM, Winston/Architect, Bob/Scrum Master) produced well-structured, role-appropriate artifacts
- **Human review:** Acceptance criteria reviewed for completeness; ADRs verified against actual implementation choices

### Task: Backend Scaffolding (FastAPI)
- **AI Used:** Yes
- **What was completed:** Generated `main.py`, `database.py`, `models.py`, `schemas.py`, `crud.py`, `routers/todos.py`
- **Prompts that worked best:** "Generate FastAPI async CRUD for a Todo entity following the api-contracts.md spec" — providing the contract doc produced correctly typed Pydantic schemas
- **Human review:** Verified async session handling; confirmed CORS config was not overly permissive

### Task: Backend Tests (pytest)
- **AI Used:** Yes
- **What was completed:** Generated `conftest.py` with async test DB fixture and `test_todos.py` with 12 integration tests
- **What AI missed:** Initial generation used sync SQLite fixture; had to correct to async with `aiosqlite`
- **Human expertise critical:** Setting up the correct `pytest-asyncio` mode and fixture scoping

### Task: Frontend Scaffolding (React + Vite)
- **AI Used:** Yes
- **What was completed:** Generated all components, hooks, API client, Vitest config, Playwright config
- **Prompts that worked best:** "Generate TypeScript React components following these acceptance criteria" with story-003 as context
- **Human review:** Verified accessibility attributes (aria-labels, role attributes) were correct

### Task: Dockerfiles & Docker Compose
- **AI Used:** Yes
- **What was completed:** Multi-stage Dockerfiles, docker-compose.yml, nginx.conf
- **Prompts that worked best:** "Create a multi-stage Dockerfile with non-root user and health check for a FastAPI app"
- **Human review:** Verified non-root UID, health check intervals, volume configuration

---

## MCP Server Usage

| MCP Server | Used For | Value Added |
|-----------|----------|-------------|
| Cursor built-in tools | File creation, shell commands | Core implementation |
| Playwright MCP (planned) | E2E test debugging | Would enable visual test recording |
| Chrome DevTools MCP (planned) | Performance analysis | Would enable Lighthouse integration |

---

## Test Generation

### What AI generated well:
- Standard CRUD integration tests with correct status code assertions
- Component rendering tests with React Testing Library
- Playwright E2E test structure with `page.goto`, `fill`, `click`, `expect`

### What AI missed or needed correction:
- Async fixture setup for pytest — initial versions used synchronous DB setup
- RTL query selection — AI sometimes used `getByText` where `getByRole` is more accessible and reliable
- Missing `waitFor` in Playwright tests for async operations

---

## Debugging with AI

| Issue | AI Solution | Outcome |
|-------|-------------|---------|
| SQLAlchemy async session not closing | AI suggested `async_session.close()` in finally block | Resolved |
| CORS error in Docker | AI identified missing `ALLOWED_ORIGINS` env var | Resolved |
| Vite proxy not forwarding cookies | AI added `changeOrigin: true` to vite proxy config | Resolved |

---

## Limitations Encountered

1. **AI cannot run the application** — had to manually verify Docker Compose startup
2. **AI hallucinated package versions** — `asyncpg` and `pytest-asyncio` versions needed manual pinning after checking PyPI
3. **AI missed edge cases** — empty title validation, UUID format validation in path params needed human QA review
4. **Context window limits** — for large files, had to provide specific sections rather than whole files
5. **AI-generated CSS** — TailwindCSS class combinations sometimes inconsistent; needed manual design review

---

## Key Learnings

1. **Spec-first works** — Having BMAD artifacts before coding meant AI generated code that matched the spec, not generic boilerplate
2. **Persona context matters** — Telling AI it's acting as "Winston (Architect)" produced more architectural reasoning in responses
3. **Iterative refinement** — First AI output rarely perfect; 2–3 iterations per file is normal
4. **Human review is essential** — Security-critical areas (CORS, input validation) required human expert review
