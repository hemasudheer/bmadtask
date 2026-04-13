import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TodoItem from "../components/TodoItem";
import type { Todo } from "../api/todos";
import * as todosApi from "../api/todos";

vi.mock("../api/todos");

const mockTodo: Todo = {
  id: "abc-123",
  title: "Test task",
  description: "A description",
  completed: false,
  created_at: "2026-03-10T00:00:00Z",
  updated_at: "2026-03-10T00:00:00Z",
};

const completedTodo: Todo = { ...mockTodo, completed: true };

function renderWithClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("TodoItem", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders the todo title and description", () => {
    renderWithClient(<TodoItem todo={mockTodo} />);
    expect(screen.getByTestId("todo-title")).toHaveTextContent("Test task");
    expect(screen.getByTestId("todo-description")).toHaveTextContent("A description");
  });

  it("checkbox is unchecked for incomplete todo", () => {
    renderWithClient(<TodoItem todo={mockTodo} />);
    expect(screen.getByTestId("todo-checkbox")).not.toBeChecked();
  });

  it("checkbox is checked for completed todo", () => {
    renderWithClient(<TodoItem todo={completedTodo} />);
    expect(screen.getByTestId("todo-checkbox")).toBeChecked();
  });

  it("completed todo has strikethrough styling", () => {
    renderWithClient(<TodoItem todo={completedTodo} />);
    const title = screen.getByTestId("todo-title");
    expect(title.className).toContain("line-through");
  });

  it("calls updateTodo when checkbox is clicked", async () => {
    const mockUpdate = vi.spyOn(todosApi, "updateTodo").mockResolvedValueOnce({
      ...mockTodo,
      completed: true,
    });
    const user = userEvent.setup();
    renderWithClient(<TodoItem todo={mockTodo} />);

    await user.click(screen.getByTestId("todo-checkbox"));

    await waitFor(() =>
      expect(mockUpdate).toHaveBeenCalledWith("abc-123", { completed: true })
    );
  });

  it("calls deleteTodo when delete button is clicked", async () => {
    const mockDelete = vi.spyOn(todosApi, "deleteTodo").mockResolvedValueOnce(undefined);
    const user = userEvent.setup();
    renderWithClient(<TodoItem todo={mockTodo} />);

    await user.click(screen.getByTestId("todo-delete-button"));

    await waitFor(() => expect(mockDelete).toHaveBeenCalledWith("abc-123"));
  });

  it("clicking title opens edit input", async () => {
    const user = userEvent.setup();
    renderWithClient(<TodoItem todo={mockTodo} />);

    await user.click(screen.getByTestId("todo-title"));

    expect(screen.getByTestId("todo-edit-input")).toBeInTheDocument();
  });

  it("pressing Escape cancels editing", async () => {
    const user = userEvent.setup();
    renderWithClient(<TodoItem todo={mockTodo} />);

    await user.click(screen.getByTestId("todo-title"));
    await user.keyboard("{Escape}");

    expect(screen.queryByTestId("todo-edit-input")).not.toBeInTheDocument();
    expect(screen.getByTestId("todo-title")).toHaveTextContent("Test task");
  });
});
