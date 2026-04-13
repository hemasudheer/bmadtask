import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TodoList from "../components/TodoList";
import * as todosApi from "../api/todos";
import type { Todo } from "../api/todos";

vi.mock("../api/todos");

const todos: Todo[] = [
  {
    id: "1",
    title: "First task",
    description: null,
    completed: false,
    created_at: "2026-03-10T00:00:00Z",
    updated_at: "2026-03-10T00:00:00Z",
  },
  {
    id: "2",
    title: "Second task",
    description: null,
    completed: true,
    created_at: "2026-03-10T01:00:00Z",
    updated_at: "2026-03-10T01:00:00Z",
  },
];

function renderWithClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("TodoList", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("shows empty state when no todos returned", async () => {
    vi.spyOn(todosApi, "fetchTodos").mockResolvedValueOnce([]);
    renderWithClient(<TodoList />);
    await waitFor(() =>
      expect(screen.getByTestId("empty-state")).toBeInTheDocument()
    );
  });

  it("renders todo items when todos exist", async () => {
    vi.spyOn(todosApi, "fetchTodos").mockResolvedValueOnce(todos);
    renderWithClient(<TodoList />);
    await waitFor(() =>
      expect(screen.getAllByTestId("todo-item")).toHaveLength(2)
    );
    expect(screen.getByText("First task")).toBeInTheDocument();
    expect(screen.getByText("Second task")).toBeInTheDocument();
  });

  it("renders filter tabs", async () => {
    vi.spyOn(todosApi, "fetchTodos").mockResolvedValue([]);
    renderWithClient(<TodoList />);
    await waitFor(() => {
      expect(screen.getByTestId("filter-all")).toBeInTheDocument();
      expect(screen.getByTestId("filter-active")).toBeInTheDocument();
      expect(screen.getByTestId("filter-completed")).toBeInTheDocument();
    });
  });

  it("clicking 'Active' filter calls fetchTodos with completed=false", async () => {
    const mockFetch = vi.spyOn(todosApi, "fetchTodos").mockResolvedValue([]);
    const user = userEvent.setup();
    renderWithClient(<TodoList />);

    await waitFor(() =>
      expect(screen.getByTestId("filter-active")).toBeInTheDocument()
    );
    await user.click(screen.getByTestId("filter-active"));

    await waitFor(() =>
      expect(mockFetch).toHaveBeenCalledWith(false)
    );
  });

  it("clicking 'Completed' filter calls fetchTodos with completed=true", async () => {
    const mockFetch = vi.spyOn(todosApi, "fetchTodos").mockResolvedValue([]);
    const user = userEvent.setup();
    renderWithClient(<TodoList />);

    await waitFor(() =>
      expect(screen.getByTestId("filter-completed")).toBeInTheDocument()
    );
    await user.click(screen.getByTestId("filter-completed"));

    await waitFor(() =>
      expect(mockFetch).toHaveBeenCalledWith(true)
    );
  });

  it("shows error message when fetch fails", async () => {
    vi.spyOn(todosApi, "fetchTodos").mockRejectedValueOnce(new Error("Network error"));
    renderWithClient(<TodoList />);
    await waitFor(() =>
      expect(screen.getByTestId("error-message")).toBeInTheDocument()
    );
  });

  it("shows items left count", async () => {
    vi.spyOn(todosApi, "fetchTodos").mockResolvedValueOnce(todos);
    renderWithClient(<TodoList />);
    await waitFor(() =>
      expect(screen.getByText("1 item left")).toBeInTheDocument()
    );
  });
});
