import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AddTodo from "../components/AddTodo";
import * as todosApi from "../api/todos";

vi.mock("../api/todos");

function renderWithClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("AddTodo", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders title and description inputs and an add button", () => {
    renderWithClient(<AddTodo />);
    expect(screen.getByTestId("todo-title-input")).toBeInTheDocument();
    expect(screen.getByTestId("todo-description-input")).toBeInTheDocument();
    expect(screen.getByTestId("add-todo-button")).toBeInTheDocument();
  });

  it("add button is disabled when title is empty", () => {
    renderWithClient(<AddTodo />);
    expect(screen.getByTestId("add-todo-button")).toBeDisabled();
  });

  it("add button is enabled when title has content", async () => {
    const user = userEvent.setup();
    renderWithClient(<AddTodo />);
    await user.type(screen.getByTestId("todo-title-input"), "Buy milk");
    expect(screen.getByTestId("add-todo-button")).not.toBeDisabled();
  });

  it("calls createTodo with correct data on submit", async () => {
    const mockCreate = vi.spyOn(todosApi, "createTodo").mockResolvedValueOnce({
      id: "1",
      title: "Buy milk",
      description: null,
      completed: false,
      created_at: "",
      updated_at: "",
    });
    const user = userEvent.setup();
    renderWithClient(<AddTodo />);

    await user.type(screen.getByTestId("todo-title-input"), "Buy milk");
    await user.click(screen.getByTestId("add-todo-button"));

    await waitFor(() =>
      expect(mockCreate).toHaveBeenCalledWith({ title: "Buy milk", description: undefined })
    );
  });

  it("clears input fields after successful creation", async () => {
    vi.spyOn(todosApi, "createTodo").mockResolvedValueOnce({
      id: "1",
      title: "Buy milk",
      description: null,
      completed: false,
      created_at: "",
      updated_at: "",
    });
    const user = userEvent.setup();
    renderWithClient(<AddTodo />);

    const input = screen.getByTestId("todo-title-input") as HTMLInputElement;
    await user.type(input, "Buy milk");
    await user.click(screen.getByTestId("add-todo-button"));

    await waitFor(() => expect(input.value).toBe(""));
  });

  it("submits on Enter key press", async () => {
    const mockCreate = vi.spyOn(todosApi, "createTodo").mockResolvedValueOnce({
      id: "2",
      title: "Task",
      description: null,
      completed: false,
      created_at: "",
      updated_at: "",
    });
    const user = userEvent.setup();
    renderWithClient(<AddTodo />);

    await user.type(screen.getByTestId("todo-title-input"), "Task{Enter}");

    await waitFor(() => expect(mockCreate).toHaveBeenCalledWith({ title: "Task", description: undefined }));
  });
});
