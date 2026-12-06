# Capability Seed – Mobile / Responsive

**One-liner:** Run the same journeys across Playwright device projects and assert layout, navigation and touch behaviour per viewport.

**Why it matters:** Mobile breakpoints hide menus, reflow content and change interaction (tap vs hover). Most suites only run desktop.

**Must include in generated repo:**
- Device projects (e.g. Pixel, iPhone, tablet) in `playwright.config.ts`
- Viewport-aware page objects (hamburger menu vs desktop nav)
- Assertions on visibility / overflow / tap targets per breakpoint
- Navigation context blocks noting which elements differ per viewport
- Clear README section: "How to add device coverage to your existing suite"
