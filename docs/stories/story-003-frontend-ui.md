# Story 003 — React Frontend UI
**Epic:** EPIC-003 Frontend UI
**Assignee:** Amelia (Dev) + Murat (TEA)
**Status:** Done

---

## User Story
As a user, I want a clean, accessible web interface to manage my todos, so I can create, view, complete, edit, and delete tasks without leaving the browser.

## Acceptance Criteria

- [ ] App renders without errors
- [ ] `AddTodo` form: typing a title and pressing Enter (or clicking button) creates a todo
- [ ] `AddTodo` form: cannot submit with empty title (button disabled + validation message)
- [ ] `TodoList` renders a list of all todos from the API
- [ ] `TodoItem` shows title, completion checkbox, and delete button
- [ ] Checking checkbox toggles `completed` state and persists to API
- [ ] Clicking delete button removes todo from list and API
- [ ] Inline edit: clicking title opens edit mode; saving persists change
- [ ] Filter tabs (All / Active / Completed) filter the list correctly
- [ ] `EmptyState` component shown when no todos match the active filter
- [ ] All interactive elements are keyboard accessible
- [ ] No console errors during normal operation

## Test Scenarios (Vitest + RTL)

| Scenario | Component | Expected |
|----------|-----------|----------|
| Renders empty state when no todos | TodoList | EmptyState visible |
| Renders todo items from API | TodoList | Item titles match |
| Submit disabled when title empty | AddTodo | Button has `disabled` attribute |
| Calls create mutation on submit | AddTodo | API mock called with correct data |
| Checkbox click calls toggle mutation | TodoItem | PATCH called with `{completed: true}` |
| Delete button click calls delete mutation | TodoItem | DELETE called with todo ID |
| Completed todo shows strikethrough | TodoItem | CSS class applied |
| EmptyState shows correct message per filter | EmptyState | Message text matches filter |

## Technical Notes

- React Query for all data fetching and mutations — no manual fetch in components
- `api/todos.ts` is the single point for all HTTP calls
- All components receive data via props (avoid direct API calls in components)
- TailwindCSS for styling; shadcn/ui for accessible UI primitives
- `data-testid` attributes on interactive elements for RTL queries

## Definition of Done

- All 8 Vitest scenarios pass
- No TypeScript errors
- Accessible: all interactive elements have labels
- Vitest coverage ≥ 70% for `src/` directory
