import { test, expect } from '@playwright/test';

/**
 * @site Navigation Context
 * -----------------------------------------------
 * Application: Example SaaS (replace with real target)
 * Entry:       https://example.com/login
 * Happy path:  /login → /dashboard → /customers → /customers/:id
 *
 * Key HTML elements & preferred selectors:
 *   - [data-testid="email-input"]          Login email field
 *   - [data-testid="password-input"]       Login password
 *   - [data-testid="submit-login"]         Login button
 *   - nav[aria-label="Main"] a[href="/customers"]
 *   - table[data-testid="customer-table"]  Customer list
 *   - [data-testid="customer-row"]         Individual row
 *
 * Known dynamic / flaky regions:
 *   - Toast notifications (role="status")
 *   - Loading skeletons on table
 *   - Modal dialogs that appear on first visit
 *
 * Agent / MCP notes:
 *   Prefer data-testid over CSS/XPath.
 *   After login, wait for network idle or specific dashboard marker.
 * -----------------------------------------------
 */

test.describe('Example capability – <name>', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate using the documented entry point
    await page.goto('/login');
  });

  test('happy path with context-aware selectors', async ({ page }) => {
    await page.getByTestId('email-input').fill('demo@humanevolution.online');
    await page.getByTestId('password-input').fill('demo');
    await page.getByTestId('submit-login').click();

    // Wait for a stable post-login marker
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();

    // Continue the documented happy path…
    await page.getByRole('link', { name: /customers/i }).click();
    await expect(page.getByTestId('customer-table')).toBeVisible();
  });
});
