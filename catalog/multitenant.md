# Capability Seed – Multi-tenant Isolation

**One-liner:** Prove that one tenant can never see or change another tenant's data, through both the UI and the API.

**Why it matters:** Cross-tenant data leakage is one of the most severe SaaS bugs and rarely has dedicated tests.

**Must include in generated repo:**
- A small local demo app (or mock API) with at least two tenants – no third-party systems
- Separate `storageState` per tenant (Playwright auth setup project)
- Tests that try to read/update another tenant's resources by ID (UI and `request`) and expect denial
- Navigation context blocks listing tenant-scoped routes and IDs
- Clear README section: "How to add tenant-isolation tests to your existing repo"
