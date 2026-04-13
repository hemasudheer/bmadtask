import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Todo App
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Built with BMAD Spec-Driven Development
        </p>
      </header>

      <section aria-label="Add a new todo">
        <AddTodo />
      </section>

      <section aria-label="Todo list">
        <TodoList />
      </section>
    </main>
  );
}
