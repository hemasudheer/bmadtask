import { useState } from "react";
import { useTodos, type FilterType } from "../hooks/useTodos";
import EmptyState from "./EmptyState";
import TodoItem from "./TodoItem";

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export default function TodoList() {
  const [filter, setFilter] = useState<FilterType>("all");
  const { data: todos, isLoading, isError } = useTodos(filter);

  return (
    <div className="mt-6">
      <div
        className="mb-4 flex gap-1 rounded-lg bg-gray-100 p-1"
        role="tablist"
        aria-label="Filter todos"
      >
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            role="tab"
            aria-selected={filter === value}
            data-testid={`filter-${value}`}
            onClick={() => setFilter(value)}
            className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors
              focus:outline-none focus:ring-2 focus:ring-indigo-400
              ${
                filter === value
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {isLoading && (
        <p className="py-8 text-center text-gray-400" aria-live="polite">
          Loading…
        </p>
      )}

      {isError && (
        <p className="py-8 text-center text-red-500" role="alert" data-testid="error-message">
          Failed to load todos. Please try again.
        </p>
      )}

      {!isLoading && !isError && (
        <>
          {todos && todos.length > 0 ? (
            <ul className="flex flex-col gap-2" aria-label="Todo list">
              {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </ul>
          ) : (
            <EmptyState filter={filter} />
          )}

          {todos && todos.length > 0 && (
            <p className="mt-3 text-xs text-gray-400 text-right">
              {todos.filter((t) => !t.completed).length} item
              {todos.filter((t) => !t.completed).length !== 1 ? "s" : ""} left
            </p>
          )}
        </>
      )}
    </div>
  );
}
