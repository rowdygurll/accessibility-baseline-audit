# Automated test strategy

Playwright end-to-end checks are defined in `e2e/issue-form.spec.ts`:
- form labels and visible focus
- skip-link keyboard behavior
- keyboard submission and status announcement

Run from repository root after installing dependencies:

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

These tests target the local starter client. They do not test India.gov.in. They have not been executed in this environment, so no passing test result is claimed.
