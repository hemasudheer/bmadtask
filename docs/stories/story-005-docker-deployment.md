# Story 005 — Docker Containerization & Deployment
**Epic:** EPIC-005 Deployment
**Assignee:** Amelia (Dev) + Murat (TEA)
**Status:** Done

---

## User Story
As a DevOps engineer, I want all application components containerized and orchestrated via Docker Compose, so the application can be deployed consistently in any environment.

## Acceptance Criteria

- [ ] `backend/Dockerfile` uses multi-stage build with non-root user
- [ ] `frontend/Dockerfile` uses multi-stage build (Node build → Nginx serve) with non-root user
- [ ] `docker-compose.yml` brings up `db`, `backend`, `frontend` services
- [ ] `docker-compose up --build` starts working application at `http://localhost`
- [ ] Backend container has a Docker health check (`/health` endpoint)
- [ ] Database container has a Docker health check (`pg_isready`)
- [ ] Frontend container proxies `/api/*` requests to backend
- [ ] Application data persists across `docker-compose down` / `up` cycles (volume)
- [ ] Environment configuration via `.env` file (not hardcoded)
- [ ] `docker-compose logs` shows structured log output from all services

## Environment Variables

### Backend
| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | (required) | PostgreSQL connection string |
| `ALLOWED_ORIGINS` | `http://localhost` | CORS allowed origins |

### Frontend (build-time)
| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `/api` | API base URL |

### Database
| Variable | Description |
|----------|-------------|
| `POSTGRES_DB` | Database name |
| `POSTGRES_USER` | Database user |
| `POSTGRES_PASSWORD` | Database password |

## Technical Notes

- Backend Dockerfile: `python:3.11-slim` base, `pip install --no-cache-dir`, UID 1001
- Frontend Dockerfile: `node:20-alpine` builder, `nginx:alpine` server, UID 101
- Nginx config: serve static files + `proxy_pass http://backend:8000/api/` for `/api/*`
- DB migrations: run via SQLAlchemy `create_all` on startup (suitable for this scale)
- Health check polling: `--interval=10s --timeout=5s --retries=5`

## Definition of Done

- `docker-compose up --build` completes without errors
- `curl http://localhost/health` returns `{"status":"ok","db":"connected"}`
- `curl http://localhost/api/todos` returns `[]` or existing todos
- Browser at `http://localhost` shows working Todo UI
- `docker-compose down -v && docker-compose up --build` also works (idempotent)
