import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import EmptyState from "../components/EmptyState";

describe("EmptyState", () => {
  it("shows 'No todos yet' for all filter", () => {
    render(<EmptyState filter="all" />);
    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
    expect(screen.getByText("No todos yet")).toBeInTheDocument();
    expect(
      screen.getByText("Add your first task above to get started.")
    ).toBeInTheDocument();
  });

  it("shows 'All caught up!' for active filter", () => {
    render(<EmptyState filter="active" />);
    expect(screen.getByText("All caught up!")).toBeInTheDocument();
    expect(screen.getByText("No active todos — great work.")).toBeInTheDocument();
  });

  it("shows 'Nothing completed yet' for completed filter", () => {
    render(<EmptyState filter="completed" />);
    expect(screen.getByText("Nothing completed yet")).toBeInTheDocument();
    expect(
      screen.getByText("Complete a task and it will appear here.")
    ).toBeInTheDocument();
  });
});
