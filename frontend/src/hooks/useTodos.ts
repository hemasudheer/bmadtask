import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  updateTodo,
  type CreateTodoInput,
  type UpdateTodoInput,
} from "../api/todos";

export type FilterType = "all" | "active" | "completed";

const TODOS_KEY = ["todos"] as const;

export function useTodos(filter: FilterType) {
  const completed =
    filter === "all" ? undefined : filter === "completed" ? true : false;

  return useQuery({
    queryKey: [...TODOS_KEY, filter],
    queryFn: () => fetchTodos(completed),
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateTodoInput) => createTodo(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TODOS_KEY }),
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTodoInput }) =>
      updateTodo(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TODOS_KEY }),
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TODOS_KEY }),
  });
}
