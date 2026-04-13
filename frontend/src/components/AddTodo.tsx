import { type FormEvent, useState } from "react";
import { useCreateTodo } from "../hooks/useTodos";

export default function AddTodo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { mutate: create, isPending } = useCreateTodo();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    create(
      { title: trimmed, description: description.trim() || undefined },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
        },
      }
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Add todo form"
      className="flex flex-col gap-2"
    >
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="Todo title"
          data-testid="todo-title-input"
          maxLength={200}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-base shadow-sm
                     focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300
                     disabled:opacity-50"
          disabled={isPending}
        />
        <button
          type="submit"
          disabled={!title.trim() || isPending}
          data-testid="add-todo-button"
          aria-label="Add todo"
          className="rounded-lg bg-indigo-600 px-5 py-3 text-white font-semibold shadow-sm
                     hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400
                     disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
        >
          {isPending ? "Adding…" : "Add"}
        </button>
      </div>
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Optional description…"
        aria-label="Todo description"
        data-testid="todo-description-input"
        maxLength={1000}
        className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600
                   focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-300
                   disabled:opacity-50"
        disabled={isPending}
      />
    </form>
  );
}
