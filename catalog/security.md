# Capability Seed – Security Testing

**One-liner:** Use Playwright to exercise common web security checks – auth flows, security headers, cookie flags, basic XSS/injection surface – against a local, intentionally vulnerable app.

**Target (mandatory):** [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) running locally in Docker (`docker run --rm -p 3000:3000 bkimminich/juice-shop`, base URL `http://localhost:3000`). **Never** point these tests at third-party or production sites.

**Why it matters:** Security regressions (a dropped header, a cookie without `HttpOnly`, an input that reflects script) slip through functional suites. Cheap Playwright checks in CI catch the obvious ones early.

**Must include in generated repo:**
- Docker-based setup (compose file or CI service) that starts Juice Shop before the tests
- Header + cookie assertions via `request` / `response.headers()`
- Auth tests (login, session handling, access to a protected route without a session)
- A reflected-input check that documents expected vs. actual behaviour of the vulnerable app
- Navigation context blocks in every spec
- Clear README section: "How to add security smoke checks to your existing suite" + a warning to test only systems you own or are authorised to test
