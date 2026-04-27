import { test, expect } from '@playwright/test';
import LoginActions from '../capabilities/LoginActions';
import testdata from '../testdata/login.testdata.json';

test('basic login validation - OrangeHRM demo', async ({ page }) => {
  const login = new LoginActions(page);
  await login.login(testdata.validUser);

  // Basic verification: ensure we're on a dashboard page or that a dashboard element appears.
  // If the DOM does not provide a stable post-login element, this may need adjustment.
  await page.waitForLoadState('networkidle');
  // Attempt to assert presence of "Dashboard" text visible on page after login.
  const dashboardVisible = await page.locator('text=Dashboard').first().isVisible().catch(() => false);
  expect(dashboardVisible).toBe(true);
});
