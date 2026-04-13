import { test, expect, type Page, type BrowserContext, type APIRequestContext, request as playwrightRequest } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe.configure({ mode: "serial" });

const BASE = process.env.BASE_URL ?? "http://localhost";
const API = `${BASE}/api`;

// ── Shared browser state ──────────────────────────────────────────────────────
let context: BrowserContext;
let page: Page;
let apiRequest: APIRequestContext;

test.beforeAll(async ({ browser }) => {
  context = await browser.newContext({ baseURL: BASE });
  page = await context.newPage();
  apiRequest = await playwrightRequest.newContext({ baseURL: BASE });
});

test.afterAll(async () => {
  await apiRequest.dispose();
  await context.close();
});

// ── Helpers ───────────────────────────────────────────────────────────────────
async function clearTodos() {
  const res = await apiRequest.get(`${API}/todos`);
  const todos = await res.json() as { id: string }[];
  await Promise.all(todos.map((t) => apiRequest.delete(`${API}/todos/${t.id}`)));
}

async function createTodo(title: string, description?: string) {
  await page.getByTestId("todo-title-input").fill(title);
  if (description) {
    await page.getByTestId("todo-description-input").fill(description);
  }
  await page.getByTestId("add-todo-button").click();
  await page.waitForResponse(
    (r) => r.url().includes("/api/todos") && r.request().method() === "POST"
  );
}

// ── Tests ─────────────────────────────────────────────────────────────────────
test.describe("Todo App E2E", () => {
  test.beforeEach(async () => {
    await clearTodos();
    await page.goto("/");
  });

  // E2E-01: Empty state on first visit
  test("shows empty state when there are no todos", async () => {
    await expect(page.getByTestId("empty-state")).toBeVisible();
    await expect(page.getByText("No todos yet")).toBeVisible();
  });

  // E2E-02: Create a todo
  test("creates a new todo and displays it in the list", async () => {
    await createTodo("Buy groceries", "Milk and eggs");

    await expect(page.getByTestId("empty-state")).not.toBeVisible();
    await expect(page.getByText("Buy groceries")).toBeVisible();
    await expect(page.getByText("Milk and eggs")).toBeVisible();
    await expect(page.getByTestId("todo-title-input")).toHaveValue("");
  });

  // E2E-03: Complete a todo
  test("marks a todo as complete", async () => {
    await createTodo("Complete me");

    const item = page.getByTestId("todo-item").filter({ hasText: "Complete me" });
    const checkbox = item.getByTestId("todo-checkbox");
    await checkbox.click();
    await page.waitForResponse(
      (r) => r.url().includes("/api/todos") && r.request().method() === "PATCH"
    );

    await expect(checkbox).toBeChecked();
    await expect(item.getByTestId("todo-title")).toHaveClass(/line-through/);
  });

  // E2E-04: Delete a todo
  test("deletes a todo from the list", async () => {
    await createTodo("Delete me");

    const item = page.getByTestId("todo-item").filter({ hasText: "Delete me" });
    await item.hover();
    await item.getByTestId("todo-delete-button").click();
    await page.waitForResponse(
      (r) => r.url().includes("/api/todos") && r.request().method() === "DELETE"
    );

    await expect(item).not.toBeVisible();
    await expect(page.getByTestId("empty-state")).toBeVisible();
  });

  // E2E-05: Filter by Active
  test("filters todos to show only active items", async () => {
    await createTodo("Active task");
    await createTodo("Done task");

    await page.getByTestId("todo-item")
      .filter({ hasText: "Done task" })
      .getByTestId("todo-checkbox")
      .click();
    await page.waitForResponse(
      (r) => r.url().includes("/api/todos") && r.request().method() === "PATCH"
    );

    await page.getByTestId("filter-active").click();
    await page.waitForResponse(
      (r) => r.url().includes("/api/todos") && r.request().method() === "GET"
    );

    await expect(page.getByTestId("todo-item")).toHaveCount(1);
    await expect(page.getByText("Active task")).toBeVisible();
    await expect(page.getByText("Done task")).not.toBeVisible();
  });

  // E2E-06: Filter by Completed
  test("filters todos to show only completed items", async () => {
    await createTodo("Pending task");
    await createTodo("Finished task");

    await page.getByTestId("todo-item")
      .filter({ hasText: "Finished task" })
      .getByTestId("todo-checkbox")
      .click();
    await page.waitForResponse(
      (r) => r.url().includes("/api/todos") && r.request().method() === "PATCH"
    );

    await page.getByTestId("filter-completed").click();
    await page.waitForResponse(
      (r) => r.url().includes("/api/todos") && r.request().method() === "GET"
    );

    await expect(page.getByTestId("todo-item")).toHaveCount(1);
    await expect(page.getByText("Finished task")).toBeVisible();
    await expect(page.getByText("Pending task")).not.toBeVisible();
  });

  // E2E-07: Edit a todo inline
  test("edits a todo title inline", async () => {
    await createTodo("Original title");

    await page.getByTestId("todo-item")
      .filter({ hasText: "Original title" })
      .getByTestId("todo-title")
      .click();

    const editInput = page.getByTestId("todo-edit-input");
    await editInput.fill("Updated title");
    await editInput.press("Enter");

    await page.waitForResponse(
      (r) => r.url().includes("/api/todos") && r.request().method() === "PATCH"
    );

    await expect(page.getByTestId("todo-item").getByTestId("todo-title")).toHaveText(
      "Updated title"
    );
  });

  // E2E-08: Accessibility audit
  test("has no critical accessibility violations", async () => {
    await createTodo("Accessible task");
    await expect(page.getByText("Accessible task")).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const criticalViolations = results.violations.filter(
      (v) => v.impact === "critical"
    );
    expect(criticalViolations).toHaveLength(0);
  });
});
