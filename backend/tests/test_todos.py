import pytest
from httpx import AsyncClient


class TestHealthCheck:
    async def test_health_returns_ok(self, client: AsyncClient):
        response = await client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"


class TestListTodos:
    async def test_list_todos_empty(self, client: AsyncClient):
        response = await client.get("/api/todos")
        assert response.status_code == 200
        assert response.json() == []

    async def test_list_todos_returns_all(self, client: AsyncClient):
        await client.post("/api/todos", json={"title": "First"})
        await client.post("/api/todos", json={"title": "Second"})
        response = await client.get("/api/todos")
        assert response.status_code == 200
        data = response.json()
        assert len(data) == 2

    async def test_filter_by_completed_true(self, client: AsyncClient):
        r1 = await client.post("/api/todos", json={"title": "Done"})
        todo_id = r1.json()["id"]
        await client.patch(f"/api/todos/{todo_id}", json={"completed": True})
        await client.post("/api/todos", json={"title": "Pending"})

        response = await client.get("/api/todos?completed=true")
        assert response.status_code == 200
        data = response.json()
        assert len(data) == 1
        assert data[0]["title"] == "Done"

    async def test_filter_by_completed_false(self, client: AsyncClient):
        r1 = await client.post("/api/todos", json={"title": "Done"})
        todo_id = r1.json()["id"]
        await client.patch(f"/api/todos/{todo_id}", json={"completed": True})
        await client.post("/api/todos", json={"title": "Pending"})

        response = await client.get("/api/todos?completed=false")
        assert response.status_code == 200
        data = response.json()
        assert len(data) == 1
        assert data[0]["title"] == "Pending"


class TestCreateTodo:
    async def test_create_todo_success(self, client: AsyncClient):
        response = await client.post(
            "/api/todos",
            json={"title": "Buy groceries", "description": "Milk and eggs"},
        )
        assert response.status_code == 201
        data = response.json()
        assert data["title"] == "Buy groceries"
        assert data["description"] == "Milk and eggs"
        assert data["completed"] is False
        assert "id" in data
        assert "created_at" in data
        assert "updated_at" in data

    async def test_create_todo_title_only(self, client: AsyncClient):
        response = await client.post("/api/todos", json={"title": "Simple task"})
        assert response.status_code == 201
        assert response.json()["description"] is None

    async def test_create_todo_empty_title_fails(self, client: AsyncClient):
        response = await client.post("/api/todos", json={"title": ""})
        assert response.status_code == 422

    async def test_create_todo_missing_title_fails(self, client: AsyncClient):
        response = await client.post("/api/todos", json={"description": "No title"})
        assert response.status_code == 422

    async def test_create_todo_title_too_long_fails(self, client: AsyncClient):
        response = await client.post("/api/todos", json={"title": "x" * 201})
        assert response.status_code == 422


class TestGetTodo:
    async def test_get_existing_todo(self, client: AsyncClient):
        create_resp = await client.post("/api/todos", json={"title": "Find me"})
        todo_id = create_resp.json()["id"]

        response = await client.get(f"/api/todos/{todo_id}")
        assert response.status_code == 200
        assert response.json()["title"] == "Find me"

    async def test_get_nonexistent_todo(self, client: AsyncClient):
        response = await client.get(
            "/api/todos/00000000-0000-0000-0000-000000000000"
        )
        assert response.status_code == 404
        assert response.json()["detail"] == "Todo not found"


class TestUpdateTodo:
    async def test_update_title(self, client: AsyncClient):
        create_resp = await client.post("/api/todos", json={"title": "Old title"})
        todo_id = create_resp.json()["id"]

        response = await client.patch(
            f"/api/todos/{todo_id}", json={"title": "New title"}
        )
        assert response.status_code == 200
        assert response.json()["title"] == "New title"
        assert response.json()["completed"] is False

    async def test_toggle_completed(self, client: AsyncClient):
        create_resp = await client.post("/api/todos", json={"title": "Complete me"})
        todo_id = create_resp.json()["id"]

        response = await client.patch(
            f"/api/todos/{todo_id}", json={"completed": True}
        )
        assert response.status_code == 200
        assert response.json()["completed"] is True

    async def test_update_nonexistent_todo(self, client: AsyncClient):
        response = await client.patch(
            "/api/todos/00000000-0000-0000-0000-000000000000",
            json={"title": "Ghost"},
        )
        assert response.status_code == 404

    async def test_update_empty_title_fails(self, client: AsyncClient):
        create_resp = await client.post("/api/todos", json={"title": "Original"})
        todo_id = create_resp.json()["id"]

        response = await client.patch(f"/api/todos/{todo_id}", json={"title": ""})
        assert response.status_code == 422


class TestDeleteTodo:
    async def test_delete_existing_todo(self, client: AsyncClient):
        create_resp = await client.post("/api/todos", json={"title": "Delete me"})
        todo_id = create_resp.json()["id"]

        response = await client.delete(f"/api/todos/{todo_id}")
        assert response.status_code == 204

        get_resp = await client.get(f"/api/todos/{todo_id}")
        assert get_resp.status_code == 404

    async def test_delete_nonexistent_todo(self, client: AsyncClient):
        response = await client.delete(
            "/api/todos/00000000-0000-0000-0000-000000000000"
        )
        assert response.status_code == 404
