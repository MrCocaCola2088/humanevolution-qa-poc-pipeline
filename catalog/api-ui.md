# Capability Seed – API + UI Contract

**One-liner:** Combine Playwright's `request` fixture and network interception to verify that the API contract and the UI that renders it stay in sync.

**Why it matters:** UI tests break late when the backend shape changes; API tests miss rendering bugs. Testing both sides of the contract in one suite pinpoints which side broke.

**Must include in generated repo:**
- API tests with the `request` fixture plus JSON schema validation (e.g. Ajv / Zod)
- `page.route` interception to stub or assert requests/responses the UI makes
- A test that mutates a response (missing field, error status) and checks the UI handles it
- Navigation context blocks that list both UI routes and the API endpoints each page calls
- Clear README section: "How to add API ↔ UI contract checks to your existing repo"
