# Project Brief — Todo Application
**BMAD Persona:** John (PM)
**Date:** 2026-03-10
**Version:** 1.0

---

## Executive Summary

Build a production-ready, full-stack Todo application that demonstrates the BMAD Spec-Driven Development methodology. The application serves as a reference implementation showcasing how AI-native engineering workflows — with human-in-the-loop oversight — produce well-tested, containerized software from structured specifications.

---

## Problem Statement

Teams adopting AI-assisted development often skip the specification phase, jumping directly to code generation. This leads to inconsistent implementations, poor test coverage, and integration issues. The BMAD methodology solves this by requiring structured specs before any code is written.

---

## Goals & Success Criteria

| Goal | Metric |
|------|--------|
| Functional Todo CRUD app | All 5 operations (create, read, update, complete, delete) working |
| Spec-driven process | All code traceable to BMAD artifacts |
| Test coverage | ≥ 70% meaningful coverage (backend + frontend) |
| E2E coverage | ≥ 5 passing Playwright tests |
| Containerized | `docker-compose up` starts fully functional app |
| Accessible | Zero critical WCAG AA violations |
| Documented | README + AI integration log |

---

## Personas & BMAD Roles

| BMAD Agent | Role | Responsibility |
|-----------|------|---------------|
| John | PM | PRD, user stories, acceptance criteria |
| Winston | Architect | System design, API contracts, ADRs |
| Amelia | Developer | Frontend & backend implementation |
| Bob | Scrum Master | Sprint status, story tracking, hand-offs |
| Murat | TEA (Test Engineer) | Test strategy, QA reports, coverage |

---

## Scope

### In Scope
- Todo CRUD operations (create, read, update title/description, toggle completion, delete)
- Filter todos by status (all / active / completed)
- Persistent storage (PostgreSQL)
- RESTful API (FastAPI)
- React SPA frontend
- Full test suite (unit, integration, E2E)
- Docker Compose deployment
- Health check endpoints
- Accessibility audit

### Out of Scope
- User authentication / multi-user support
- Real-time updates (WebSockets)
- Mobile native apps
- Notifications or reminders

---

## User Stories (High-Level)

1. **As a user**, I want to create a new todo with a title and optional description, so I can track tasks.
2. **As a user**, I want to see all my todos in a list, so I can review pending work.
3. **As a user**, I want to mark a todo as complete, so I can track progress.
4. **As a user**, I want to edit a todo's title or description, so I can correct mistakes.
5. **As a user**, I want to delete a todo, so I can remove irrelevant tasks.
6. **As a user**, I want to filter todos by status, so I can focus on active or completed items.
7. **As a user**, I want to see a friendly empty state when there are no todos.

---

## Technical Constraints

- Backend: Python / FastAPI (async)
- Frontend: React 18 + TypeScript
- Database: PostgreSQL 16
- Container runtime: Docker / Docker Compose v2
- Node ≥ 20, Python ≥ 3.11

---

## Timeline (Sprint)

| Story | Description | Priority |
|-------|-------------|----------|
| 001 | Project setup & infrastructure | P0 |
| 002 | Backend API (CRUD) | P0 |
| 003 | Frontend UI | P0 |
| 004 | E2E test suite | P1 |
| 005 | Docker deployment | P1 |
