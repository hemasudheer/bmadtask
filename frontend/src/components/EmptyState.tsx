import type { FilterType } from "../hooks/useTodos";

interface EmptyStateProps {
  filter: FilterType;
}

const messages: Record<FilterType, { heading: string; sub: string }> = {
  all: {
    heading: "No todos yet",
    sub: "Add your first task above to get started.",
  },
  active: {
    heading: "All caught up!",
    sub: "No active todos — great work.",
  },
  completed: {
    heading: "Nothing completed yet",
    sub: "Complete a task and it will appear here.",
  },
};

export default function EmptyState({ filter }: EmptyStateProps) {
  const { heading, sub } = messages[filter];
  return (
    <div
      className="flex flex-col items-center justify-center py-16 text-center"
      data-testid="empty-state"
    >
      <svg
        aria-hidden="true"
        className="mb-4 h-16 w-16 text-gray-300"
        fill="none"
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="8"
          y="8"
          width="48"
          height="48"
          rx="8"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M20 28h24M20 36h16"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <h2 className="text-xl font-semibold text-gray-500">{heading}</h2>
      <p className="mt-1 text-sm text-gray-400">{sub}</p>
    </div>
  );
}
