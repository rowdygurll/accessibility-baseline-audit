# Architecture

## Boundaries
- `client/` owns presentation, routing, accessibility semantics, and browser-side validation.
- `server/` owns HTTP endpoints, input validation, business rules, and persistence adapters.
- `docs/` owns decisions, setup instructions, audit evidence, and API contracts.
- `tests/` owns cross-boundary test plans and end-to-end checks.

The client must not access the database directly. The server must not depend on browser components. Shared contracts should be introduced only when more than one package needs them.

## First vertical slice: Report an issue
1. Accessible client form with programmatically associated labels, inline error text, focus management, and an `aria-live` status region.
2. `POST /api/issues` validates a bounded payload and returns a stable response.
3. Client displays success/error states without losing keyboard focus.
4. Playwright test covers keyboard completion and server validation.

## Accessibility baseline
Use semantic HTML first; maintain visible focus; ensure logical focus order; use sufficient contrast; provide labels and useful error messages; test with keyboard and assistive technology.
