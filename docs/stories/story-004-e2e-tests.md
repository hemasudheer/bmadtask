# Story 004 — E2E Test Suite
**Epic:** EPIC-004 Quality Assurance
**Assignee:** Murat (TEA)
**Status:** Done

---

## User Story
As a QA engineer, I want automated end-to-end tests covering all critical user journeys, so regressions are caught before deployment.

## Acceptance Criteria

- [ ] ≥ 5 passing Playwright E2E tests
- [ ] Tests cover: create, complete, delete, empty state, filter
- [ ] Tests run against the running Docker Compose application
- [ ] Accessibility audit test passes (zero critical WCAG violations)
- [ ] Tests are stable (no flakiness on 3 consecutive runs)
- [ ] `npm run test:e2e` runs all tests from the frontend directory

## Test Scenarios

| # | Scenario | Steps | Expected |
|---|----------|-------|----------|
| E2E-01 | Empty state shown on first visit | Navigate to app | Empty state illustration and "No todos yet" message visible |
| E2E-02 | Create a todo | Fill title input, press Enter | Todo appears in list; input cleared |
| E2E-03 | Complete a todo | Create todo, click checkbox | Todo marked as complete (strikethrough); completed count updates |
| E2E-04 | Delete a todo | Create todo, click delete | Todo removed from list |
| E2E-05 | Filter by Active | Create 2 todos, complete 1, click "Active" | Only incomplete todo shown |
| E2E-06 | Filter by Completed | Create 2 todos, complete 1, click "Completed" | Only completed todo shown |
| E2E-07 | Edit a todo | Create todo, click title to edit, change text, save | Updated title shown in list |
| E2E-08 | Accessibility audit | Run axe-core on page | Zero critical violations |

## Technical Notes

- Use Playwright's `@axe-core/playwright` for accessibility testing
- Configure `baseURL` to point to `http://localhost` (Docker nginx) or `http://localhost:5173` (dev)
- Use `page.waitForResponse` to ensure mutations complete before assertions
- Use `data-testid` selectors for reliability
- Parallel test execution disabled to avoid race conditions on shared test DB

## Definition of Done

- All 8 scenarios in Playwright report: ✓ passed
- Zero flaky tests over 3 runs
- Accessibility test reports zero critical issues
- HTML report generated: `frontend/playwright-report/`
