# API contract (starter)

## `GET /api/health`
Returns HTTP 200 with `{ "status": "ok" }`.

## `POST /api/issues`
Request JSON:

```json
{ "subject": "Navigation feedback", "details": "The menu link is hard to find." }
```

- `subject`: non-empty string
- `details`: non-empty string
- Success: HTTP 201 with `{ "message": "Issue accepted." }`
- Invalid payload: HTTP 400 with `{ "error": "Subject and details are required." }`

This is an in-memory starter endpoint; persistence, authentication, rate limiting, and production validation are out of scope.
