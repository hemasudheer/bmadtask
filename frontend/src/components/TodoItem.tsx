import { type KeyboardEvent, useState } from "react";
import type { Todo } from "../api/todos";
import { useDeleteTodo, useUpdateTodo } from "../hooks/useTodos";

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const { mutate: update } = useUpdateTodo();
  const { mutate: remove } = useDeleteTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);

  function handleToggle() {
    update({ id: todo.id, input: { completed: !todo.completed } });
  }

  function handleDelete() {
    remove(todo.id);
  }

  function startEdit() {
    setEditValue(todo.title);
    setIsEditing(true);
  }

  function saveEdit() {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== todo.title) {
      update({ id: todo.id, input: { title: trimmed } });
    }
    setIsEditing(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") {
      setEditValue(todo.title);
      setIsEditing(false);
    }
  }

  return (
    <li
      className="group flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-4
                 shadow-sm transition-shadow hover:shadow-md"
      data-testid="todo-item"
      data-todo-id={todo.id}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`}
        data-testid="todo-checkbox"
        className="mt-1 h-5 w-5 flex-shrink-0 cursor-pointer rounded border-gray-300
                   text-indigo-600 focus:ring-indigo-400"
      />

      <div className="flex flex-1 flex-col gap-1 overflow-hidden">
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleKeyDown}
            aria-label="Edit todo title"
            data-testid="todo-edit-input"
            maxLength={200}
            autoFocus
            className="w-full rounded border border-indigo-400 px-2 py-1 text-base
                       focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        ) : (
          <button
            type="button"
            onClick={startEdit}
            aria-label={`Edit todo: ${todo.title}`}
            data-testid="todo-title"
            className={`text-left text-base font-medium ${
              todo.completed
                ? "text-gray-400 line-through"
                : "text-gray-800 hover:text-indigo-700"
            } focus:outline-none focus:underline`}
          >
            {todo.title}
          </button>
        )}
        {todo.description && (
          <p className="text-sm text-gray-500 truncate" data-testid="todo-description">
            {todo.description}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={handleDelete}
        aria-label={`Delete todo: ${todo.title}`}
        data-testid="todo-delete-button"
        className="flex-shrink-0 rounded p-1 text-gray-300 opacity-0 transition-opacity
                   hover:text-red-500 group-hover:opacity-100
                   focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-400"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </li>
  );
}
