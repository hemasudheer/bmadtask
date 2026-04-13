# API Contracts — Todo Application
**BMAD Persona:** Winston (Architect)
**Date:** 2026-03-10
**Version:** 1.0

---

## Base URL

- Development: `http://localhost:8000`
- Docker (via nginx proxy): `http://localhost/api`

---

## Data Schemas

### TodoCreate (Request)
```json
{
  "title": "string (required, 1-200 chars)",
  "description": "string (optional, max 1000 chars) | null"
}
```

### TodoUpdate (Request — all fields optional)
```json
{
  "title": "string (1-200 chars) | null",
  "description": "string (max 1000 chars) | null",
  "completed": "boolean | null"
}
```

### TodoResponse
```json
{
  "id": "uuid",
  "title": "string",
  "description": "string | null",
  "completed": "boolean",
  "created_at": "ISO 8601 datetime",
  "updated_at": "ISO 8601 datetime"
}
```

### ErrorResponse
```json
{
  "detail": "string | array of ValidationError"
}
```

---

## Endpoints

### GET /health
Returns application and database health status.

**Response 200**
```json
{
  "status": "ok",
  "db": "connected"
}
```

---

### GET /api/todos
Returns all todos, ordered by `created_at` descending.

**Query Parameters**
| Param | Type | Description |
|-------|------|-------------|
| `completed` | boolean (optional) | Filter by completion status |

**Response 200**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-03-10T12:00:00Z",
    "updated_at": "2026-03-10T12:00:00Z"
  }
]
```

---

### POST /api/todos
Creates a new todo.

**Request Body**
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Response 201**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-03-10T12:00:00Z",
  "updated_at": "2026-03-10T12:00:00Z"
}
```

**Response 422** — validation failure
```json
{
  "detail": [
    {
      "loc": ["body", "title"],
      "msg": "String should have at least 1 character",
      "type": "string_too_short"
    }
  ]
}
```

---

### GET /api/todos/{id}
Returns a single todo by UUID.

**Path Parameters**
| Param | Type | Description |
|-------|------|-------------|
| `id` | UUID | Todo identifier |

**Response 200** — TodoResponse schema

**Response 404**
```json
{ "detail": "Todo not found" }
```

---

### PATCH /api/todos/{id}
Partially updates a todo. Only provided fields are changed.

**Request Body** (all fields optional)
```json
{
  "title": "Updated title",
  "completed": true
}
```

**Response 200** — Updated TodoResponse

**Response 404**
```json
{ "detail": "Todo not found" }
```

**Response 422** — validation failure (e.g. title empty string)

---

### DELETE /api/todos/{id}
Deletes a todo permanently.

**Response 204** — No content

**Response 404**
```json
{ "detail": "Todo not found" }
```

---

## Status Code Summary

| Code | Meaning | Used When |
|------|---------|-----------|
| 200 | OK | Successful GET, PATCH |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 404 | Not Found | Resource doesn't exist |
| 422 | Unprocessable Entity | Validation failure |
| 500 | Internal Server Error | Unhandled exceptions |
