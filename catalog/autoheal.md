# Capability Seed – Auto-healing Locators

**One-liner:** Demonstrate Playwright tests that detect broken selectors and suggest or apply repairs using secondary strategies (text, role, nearby structure).

**Why it matters:** Flaky or broken locators are the #1 maintenance cost of UI automation. Showing a practical auto-heal pattern makes the POC immediately useful.

**Must include in generated repo:**
- A custom locator helper that tries primary → secondary → tertiary strategies
- Logging of which strategy succeeded
- Example tests that intentionally use fragile selectors so the heal path is exercised
- Navigation context blocks in every spec
- Clear README section: "How to wire auto-heal into your existing POM"
