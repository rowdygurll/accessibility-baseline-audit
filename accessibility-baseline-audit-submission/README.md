# Accessibility Baseline & Repository Architecture Audit

A monorepo starter for documenting a Lighthouse baseline and building a small, accessible web application.

## Audit target
- Website: https://www.india.gov.in/
- Tool: Google Lighthouse
- Lighthouse version: 13.6.0
- Captured at (UTC): 2026-12-25T04:48:30.220Z
- Scores: Performance 94, Accessibility 95, Best Practices 96, SEO 92

See [the audit report](docs/accessibility-audit.md), [architecture](docs/architecture.md), and the raw Lighthouse export at `docs/screenshots/lighthouse-export.html`.

## Repository layout
- `package.json` — npm workspace scripts
- `playwright.config.ts` — browser test configuration
- `client/` — browser application
- `server/` — HTTP API
- `docs/` — audit evidence and architecture decisions
- `tests/` — test strategy and starter checks

## Local setup
Requirements: Node.js 20+ and npm.

```bash
# From repository root
npm install
npm run dev:client

# In another terminal
npm run dev:server

# Build both workspaces
npm run build

# Install Chromium once, then run the client E2E tests
npx playwright install chromium
npm run test:e2e
```

## First vertical slice
Implement an accessible “Report an issue” flow:
1. Client form with visible labels, keyboard support, validation messages and status announcement.
2. Server endpoint `POST /api/issues` with schema validation.
3. Integration test for valid and invalid submissions.
4. Document the API contract and manual keyboard/screen-reader checks.

## Evidence status
The raw Lighthouse JSON is embedded in the exported HTML and has been parsed for the report. Keyboard testing was user-performed: visible focus and tabbing to the page end were reported as successful. Reverse `Shift+Tab` behavior has not yet been confirmed. Do not treat untested checks as passes.
