const { test, expect } = require('@playwright/test');
const testdata = require('../../../testdata/login.testdata.json');

test('raw login validation using placeholders and text', async ({ page }) => {
  const url = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index';
  await page.goto(url);

  await page.getByPlaceholder('Username').fill(testdata.validUser.username);
  await page.getByPlaceholder('Password').fill(testdata.validUser.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.waitForLoadState('networkidle');
  const dashboardVisible = await page.locator('text=Dashboard').first().isVisible().catch(() => false);
  expect(dashboardVisible).toBe(true);
});
