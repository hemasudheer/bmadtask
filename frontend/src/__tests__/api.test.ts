import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  fetchTodos,
  fetchTodo,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../api/todos";

const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

function mockResponse(body: unknown, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
    statusText: "OK",
  } as Response);
}

const todo = {
  id: "1",
  title: "Test",
  description: null,
  completed: false,
  created_at: "",
  updated_at: "",
};

describe("todos API client", () => {
  beforeEach(() => vi.resetAllMocks());

  it("fetchTodos calls correct URL", async () => {
    mockFetch.mockReturnValueOnce(mockResponse([todo]));
    const result = await fetchTodos();
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining("/todos"));
    expect(result).toEqual([todo]);
  });

  it("fetchTodos with completed=true adds query param", async () => {
    mockFetch.mockReturnValueOnce(mockResponse([todo]));
    await fetchTodos(true);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("completed=true")
    );
  });

  it("fetchTodo calls correct URL with id", async () => {
    mockFetch.mockReturnValueOnce(mockResponse(todo));
    const result = await fetchTodo("1");
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining("/todos/1"));
    expect(result).toEqual(todo);
  });

  it("createTodo sends POST with body", async () => {
    mockFetch.mockReturnValueOnce(mockResponse(todo, 201));
    const result = await createTodo({ title: "Test" });
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("/todos"),
      expect.objectContaining({ method: "POST" })
    );
    expect(result).toEqual(todo);
  });

  it("updateTodo sends PATCH with body", async () => {
    mockFetch.mockReturnValueOnce(mockResponse({ ...todo, completed: true }));
    const result = await updateTodo("1", { completed: true });
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("/todos/1"),
      expect.objectContaining({ method: "PATCH" })
    );
    expect(result.completed).toBe(true);
  });

  it("deleteTodo sends DELETE and returns undefined", async () => {
    mockFetch.mockReturnValueOnce(mockResponse(undefined, 204));
    const result = await deleteTodo("1");
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("/todos/1"),
      expect.objectContaining({ method: "DELETE" })
    );
    expect(result).toBeUndefined();
  });

  it("throws on non-ok response", async () => {
    mockFetch.mockReturnValueOnce(mockResponse({ detail: "Not found" }, 404));
    await expect(fetchTodo("999")).rejects.toThrow("Not found");
  });
});
